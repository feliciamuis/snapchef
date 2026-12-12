import * as ort from 'onnxruntime-web';
import {
  MODEL_INGREDIENTS_25,
  formatIngredientLabel,
  normalizeIngredientKey,
} from './ingredients';

const YOLO_MODEL_PATH = '/models/best.onnx';
const REFINER_MODEL_PATH = '/models/snapchefcroprefiner.onnx';
const REFINER_EXTERNAL_DATA_REF = 'snapchef_crop_refiner_v3.onnx.data';
const REFINER_EXTERNAL_DATA_URL = '/models/snapchefcroprefiner.data';

const YOLO_INPUT_SIZE = 960;
const REFINER_INPUT_SIZE = 128;
const REFINER_PAD_RATIO = 0.12;
const REFINER_MIN_PROB_BY_GROUP = {
  rimpang: 0.40,
  daun: 0.60,
  rempah_kecil: 0.60,
};

const IMAGENET_MEAN = [0.485, 0.456, 0.406];
const IMAGENET_STD = [0.229, 0.224, 0.225];

// Class-specific confidence thresholds (Produksi v3 + YOLO 960)
const RIMPANG_CONF_THRESHOLD = 0.45;
const DEFAULT_CONF_THRESHOLD = 0.20;
const DEFAULT_IOU_THRESHOLD = 0.45;

const RIMPANG_CLASSES = new Set(['jahe', 'kunyit', 'lengkuas', 'kencur']);

/**
 * Urutan 25 class ID berasal langsung dari MODEL_INGREDIENTS_25 (0..24),
 * sinkron dengan metadata `names` pada best.onnx.
 */
export const ONNX_CLASS_NAMES = MODEL_INGREDIENTS_25.map((item) => item.onnxName);

/**
 * Urutan tepat 10 fine_classes output Stage-2 Crop Refiner.
 */
export const STAGE2_FINE_CLASSES = [
  'jahe',
  'kunyit',
  'lengkuas',
  'kencur',
  'serai',
  'daun_jeruk',
  'daun_salam',
  'kemiri',
  'ketumbar',
  'lada',
];

const STAGE2_FINE_SET = new Set(STAGE2_FINE_CLASSES);

const SUPERGROUP_MAP = {
  jahe: 'rimpang',
  kunyit: 'rimpang',
  lengkuas: 'rimpang',
  kencur: 'rimpang',
  serai: 'daun',
  daun_jeruk: 'daun',
  daun_salam: 'daun',
  kemiri: 'rempah_kecil',
  ketumbar: 'rempah_kecil',
  lada: 'rempah_kecil',
};

const CLASS_META_BY_ONNX_NAME = new Map(
  MODEL_INGREDIENTS_25.map((item) => [item.onnxName, item])
);

let yoloSessionPromise = null;
let refinerSessionPromise = null;

function getConfidenceThresholdForClass(onnxName, customDefault) {
  if (RIMPANG_CLASSES.has(onnxName)) {
    return RIMPANG_CONF_THRESHOLD;
  }
  return typeof customDefault === 'number' ? customDefault : DEFAULT_CONF_THRESHOLD;
}

/**
 * Singleton loader untuk Stage-1 YOLO ONNX InferenceSession (960x960).
 */
export async function getOnnxSession() {
  if (!yoloSessionPromise) {
    ort.env.wasm.numThreads = 1;

    yoloSessionPromise = ort.InferenceSession.create(YOLO_MODEL_PATH, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
    })
      .then((yoloSession) => {
        console.log('[SnapChef Debug] YOLO 960 model loaded:', Boolean(yoloSession));
        return yoloSession;
      })
      .catch((err) => {
        console.error('[SnapChef Debug] YOLO 960 model load failed:', err);
        yoloSessionPromise = null;
        throw err;
      });
  }
  return yoloSessionPromise;
}

/**
 * Singleton loader untuk Stage-2 Crop Refiner ONNX InferenceSession.
 * Menggunakan fallback aman: jika gagal dimuat, mengembalikan null tanpa crash.
 */
export async function getCropRefinerSession() {
  if (!refinerSessionPromise) {
    ort.env.wasm.numThreads = 1;
    console.log(
      '[SnapChef Debug] Loading Stage-2 Refiner:',
      REFINER_MODEL_PATH,
      '+',
      REFINER_EXTERNAL_DATA_URL
    );

    refinerSessionPromise = ort.InferenceSession.create(REFINER_MODEL_PATH, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'all',
      externalData: [
        {
          path: 'snapchefcroprefiner.data',
          data: REFINER_EXTERNAL_DATA_URL,
        },
        {
          path: REFINER_EXTERNAL_DATA_REF,
          data: REFINER_EXTERNAL_DATA_URL,
        },
      ],
    })
      .then((stage2Session) => {
        console.log('[SnapChef Debug] Stage-2 ready:', Boolean(stage2Session));
        return stage2Session;
      })
      .catch((err) => {
        console.error('[SnapChef Debug] Stage-2 load failed:', err);
        console.log('[SnapChef Debug] Stage-2 ready:', false);
        refinerSessionPromise = null;
        return null;
      });
  }
  return refinerSessionPromise;
}

/**
 * Muat gambar menggunakan new Image() + URL.createObjectURL(file)
 * dan await img.decode() sebelum digambar ke canvas 960x960.
 */
async function loadDrawableImage(source) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    let objectUrl = null;

    const cleanup = () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
        objectUrl = null;
      }
    };

    img.onload = async () => {
      try {
        if (typeof img.decode === 'function') {
          await img.decode();
        }
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;
        if (!width || !height) {
          throw new Error('Dimensi gambar tidak valid atau kosong.');
        }
        resolve({ drawable: img, width, height, release: cleanup });
      } catch (err) {
        cleanup();
        reject(err);
      }
    };

    img.onerror = () => {
      cleanup();
      reject(new Error('Gagal memuat gambar untuk pemindaian AI.'));
    };

    if (source instanceof Blob) {
      objectUrl = URL.createObjectURL(source);
      img.src = objectUrl;
    } else if (typeof source === 'string') {
      if (!source.startsWith('blob:') && !source.startsWith('data:')) {
        img.crossOrigin = 'anonymous';
      }
      img.src = source;
    } else {
      reject(new Error('Format sumber gambar tidak dikenali.'));
    }
  });
}

/**
 * Preprocessing gambar ke tensor Float32Array [1, 3, 960, 960] (RGB 0..1)
 * dengan letterbox menjaga rasio aspek asli (padding abu-abu YOLO 114/255).
 */
function preprocessImageForYolo(drawable, origW, origH) {
  const scale = Math.min(YOLO_INPUT_SIZE / origW, YOLO_INPUT_SIZE / origH);
  const resizedW = Math.round(origW * scale);
  const resizedH = Math.round(origH * scale);
  const padX = Math.floor((YOLO_INPUT_SIZE - resizedW) / 2);
  const padY = Math.floor((YOLO_INPUT_SIZE - resizedH) / 2);

  const actualScaleX = resizedW / origW;
  const actualScaleY = resizedH / origH;

  const canvas = document.createElement('canvas');
  canvas.width = YOLO_INPUT_SIZE;
  canvas.height = YOLO_INPUT_SIZE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true, alpha: false });

  ctx.fillStyle = 'rgb(114, 114, 114)';
  ctx.fillRect(0, 0, YOLO_INPUT_SIZE, YOLO_INPUT_SIZE);
  ctx.drawImage(drawable, 0, 0, origW, origH, padX, padY, resizedW, resizedH);

  const imageData = ctx.getImageData(0, 0, YOLO_INPUT_SIZE, YOLO_INPUT_SIZE).data;
  const totalPixels = YOLO_INPUT_SIZE * YOLO_INPUT_SIZE;
  const floatData = new Float32Array(3 * totalPixels);

  for (let i = 0; i < totalPixels; i += 1) {
    const rgbaIdx = i * 4;
    floatData[i] = imageData[rgbaIdx] / 255;
    floatData[totalPixels + i] = imageData[rgbaIdx + 1] / 255;
    floatData[2 * totalPixels + i] = imageData[rgbaIdx + 2] / 255;
  }

  return {
    tensor: new ort.Tensor('float32', floatData, [1, 3, YOLO_INPUT_SIZE, YOLO_INPUT_SIZE]),
    meta: { origW, origH, scaleX: actualScaleX, scaleY: actualScaleY, padX, padY },
  };
}

/**
 * Potong bounding box dari gambar asli dengan padding 12% di tiap sisi,
 * resize ke 128x128, lalu konversi ke tensor NCHW [1, 3, 128, 128] normalisasi ImageNet.
 */
function preprocessCropForRefiner(drawable, origW, origH, det) {
  const boxW = (det.x2 - det.x1) * origW;
  const boxH = (det.y2 - det.y1) * origH;

  const padW = boxW * REFINER_PAD_RATIO;
  const padH = boxH * REFINER_PAD_RATIO;

  const sx = Math.max(0, Math.floor(det.x1 * origW - padW));
  const sy = Math.max(0, Math.floor(det.y1 * origH - padH));
  const ex = Math.min(origW, Math.ceil(det.x2 * origW + padW));
  const ey = Math.min(origH, Math.ceil(det.y2 * origH + padH));

  const sw = Math.max(1, ex - sx);
  const sh = Math.max(1, ey - sy);

  const canvas = document.createElement('canvas');
  canvas.width = REFINER_INPUT_SIZE;
  canvas.height = REFINER_INPUT_SIZE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true, alpha: false });

  ctx.fillStyle = 'rgb(114, 114, 114)';
  ctx.fillRect(0, 0, REFINER_INPUT_SIZE, REFINER_INPUT_SIZE);
  ctx.drawImage(drawable, sx, sy, sw, sh, 0, 0, REFINER_INPUT_SIZE, REFINER_INPUT_SIZE);

  const imageData = ctx.getImageData(0, 0, REFINER_INPUT_SIZE, REFINER_INPUT_SIZE).data;
  const totalPixels = REFINER_INPUT_SIZE * REFINER_INPUT_SIZE;
  const floatData = new Float32Array(3 * totalPixels);

  for (let i = 0; i < totalPixels; i += 1) {
    const rgbaIdx = i * 4;
    const r = imageData[rgbaIdx] / 255;
    const g = imageData[rgbaIdx + 1] / 255;
    const b = imageData[rgbaIdx + 2] / 255;

    floatData[i] = (r - IMAGENET_MEAN[0]) / IMAGENET_STD[0];
    floatData[totalPixels + i] = (g - IMAGENET_MEAN[1]) / IMAGENET_STD[1];
    floatData[2 * totalPixels + i] = (b - IMAGENET_MEAN[2]) / IMAGENET_STD[2];
  }

  return new ort.Tensor('float32', floatData, [1, 3, REFINER_INPUT_SIZE, REFINER_INPUT_SIZE]);
}

function softmax(logits) {
  let maxVal = -Infinity;
  for (let i = 0; i < logits.length; i += 1) {
    if (logits[i] > maxVal) maxVal = logits[i];
  }
  const exps = new Float32Array(logits.length);
  let sum = 0;
  for (let i = 0; i < logits.length; i += 1) {
    const e = Math.exp(logits[i] - maxVal);
    exps[i] = e;
    sum += e;
  }
  for (let i = 0; i < exps.length; i += 1) {
    exps[i] = sum > 0 ? exps[i] / sum : 0;
  }
  return exps;
}

function computeIoU(a, b) {
  const x1 = Math.max(a.x1, b.x1);
  const y1 = Math.max(a.y1, b.y1);
  const x2 = Math.min(a.x2, b.x2);
  const y2 = Math.min(a.y2, b.y2);

  const interW = Math.max(0, x2 - x1);
  const interH = Math.max(0, y2 - y1);
  const interArea = interW * interH;
  if (interArea <= 0) return 0;

  const areaA = Math.max(0, a.x2 - a.x1) * Math.max(0, a.y2 - a.y1);
  const areaB = Math.max(0, b.x2 - b.x1) * Math.max(0, b.y2 - b.y1);
  const union = areaA + areaB - interArea;
  return union > 0 ? interArea / union : 0;
}

function applyNMS(candidates, iouThreshold = DEFAULT_IOU_THRESHOLD, maxDetections = 25) {
  const sorted = [...candidates].sort((a, b) => b.score - a.score);
  const kept = [];

  for (const cand of sorted) {
    let suppressed = false;
    for (const prev of kept) {
      if (computeIoU(cand, prev) > iouThreshold) {
        suppressed = true;
        break;
      }
    }
    if (!suppressed) {
      kept.push(cand);
      if (kept.length >= maxDetections) break;
    }
  }
  return kept;
}

/**
 * Postprocessing output tensor [1, 29, 18900] -> daftar kandidat deteksi terfilter
 * class-specific confidence threshold + NMS.
 */
function postprocessYoloOutput(outputTensor, meta, defaultConfThreshold, iouThreshold) {
  const data = outputTensor.data;
  const dims = outputTensor.dims; // [1, 29, 18900] untuk input 960x960
  const numChannels = dims[1];
  const numBoxes = dims[2];
  const numClasses = numChannels - 4;
  const { origW, origH, scaleX, scaleY, padX, padY } = meta;

  const rawDetections = [];
  const candidates = [];

  for (let i = 0; i < numBoxes; i += 1) {
    let bestClassId = -1;
    let bestScore = 0;

    for (let c = 0; c < numClasses; c += 1) {
      const score = data[(4 + c) * numBoxes + i];
      if (score > bestScore) {
        bestScore = score;
        bestClassId = c;
      }
    }

    if (bestClassId === -1 || bestScore <= 0.01) continue;

    const classMeta = MODEL_INGREDIENTS_25[bestClassId];
    const onnxName = classMeta?.onnxName || `class_${bestClassId}`;

    rawDetections.push({
      classId: bestClassId,
      name: onnxName,
      label: classMeta?.label || formatIngredientLabel(onnxName),
      score: Number(bestScore.toFixed(4)),
    });

    const classThreshold = getConfidenceThresholdForClass(onnxName, defaultConfThreshold);
    if (bestScore < classThreshold) continue;

    const cx = data[0 * numBoxes + i];
    const cy = data[1 * numBoxes + i];
    const w = data[2 * numBoxes + i];
    const h = data[3 * numBoxes + i];

    const x1Px = (cx - w / 2 - padX) / scaleX;
    const y1Px = (cy - h / 2 - padY) / scaleY;
    const x2Px = (cx + w / 2 - padX) / scaleX;
    const y2Px = (cy + h / 2 - padY) / scaleY;

    const x1 = Math.max(0, Math.min(1, x1Px / origW));
    const y1 = Math.max(0, Math.min(1, y1Px / origH));
    const x2 = Math.max(0, Math.min(1, x2Px / origW));
    const y2 = Math.max(0, Math.min(1, y2Px / origH));

    if (x2 - x1 < 0.01 || y2 - y1 < 0.01) continue;

    candidates.push({
      classId: bestClassId,
      onnxName,
      score: bestScore,
      x1,
      y1,
      x2,
      y2,
    });
  }

  rawDetections.sort((a, b) => b.score - a.score);
  const bestPerClass = new Map();
  for (const item of rawDetections) {
    if (!bestPerClass.has(item.name)) {
      bestPerClass.set(item.name, item);
    }
  }
  const topPerClass = Array.from(bestPerClass.values()).slice(0, 10);
  console.log('Raw YOLO top per class:', topPerClass);
  console.log(
    '[SnapChef Debug] Candidates:',
    topPerClass.map((d) => `${d.label}:${d.score.toFixed(2)}`)
  );

  return applyNMS(candidates, iouThreshold);
}

/**
 * Jalankan Stage-2 Crop Refiner untuk deteksi yang termasuk dalam 10 fine_classes.
 */
async function refineDetectionsWithStage2(
  keptDetections,
  drawable,
  origW,
  origH,
  preloadedRefinerSession = null
) {
  const needsRefinement = keptDetections.some((det) => STAGE2_FINE_SET.has(det.onnxName));
  if (!needsRefinement) {
    return keptDetections;
  }

  const refinerSession = preloadedRefinerSession || (await getCropRefinerSession());
  if (!refinerSession) {
    return keptDetections;
  }

  const inputName = refinerSession.inputNames[0] || 'input';
  const outputName = refinerSession.outputNames[0] || 'logits';
  const refined = [];

  for (const det of keptDetections) {
    if (!STAGE2_FINE_SET.has(det.onnxName)) {
      refined.push(det);
      continue;
    }

    try {
      const cropTensor = preprocessCropForRefiner(drawable, origW, origH, det);
      const outputMap = await refinerSession.run({ [inputName]: cropTensor });
      const logitsTensor = outputMap[outputName];
      const probs = softmax(logitsTensor.data);

      let bestIdx = 0;
      let bestProb = probs[0] || 0;
      for (let i = 1; i < probs.length; i += 1) {
        if (probs[i] > bestProb) {
          bestProb = probs[i];
          bestIdx = i;
        }
      }

      const bestFineLabel = STAGE2_FINE_CLASSES[bestIdx];
      const bestFineProb = bestProb;
      const yoloLabel = det.onnxName;
      const yoloGroup = SUPERGROUP_MAP[yoloLabel];
      const stage2Group = SUPERGROUP_MAP[bestFineLabel];
      const minGroupProb = REFINER_MIN_PROB_BY_GROUP[yoloGroup] ?? 0.60;

      console.log(
        '[SnapChef Debug] Stage-2 result:',
        yoloLabel,
        '->',
        bestFineLabel,
        bestFineProb.toFixed(3)
      );

      if (
        bestFineLabel &&
        yoloGroup &&
        yoloGroup === stage2Group &&
        bestFineProb >= minGroupProb
      ) {
        const nextMeta = CLASS_META_BY_ONNX_NAME.get(bestFineLabel);
        const combinedScore = 0.5 * det.score + 0.5 * bestFineProb;

        refined.push({
          ...det,
          classId: nextMeta ? nextMeta.classId : det.classId,
          onnxName: bestFineLabel,
          score: combinedScore,
          refinedByStage2: true,
        });
      } else {
        refined.push(det);
      }
    } catch (err) {
      console.warn('[SnapChef Stage-2] Gagal memproses crop, memakai label YOLO:', err?.message || err);
      refined.push(det);
    }
  }

  return refined;
}

/**
 * Jalankan pipeline inferensi 2 tahap (Stage-1 YOLO 960 + Stage-2 Crop Refiner) di browser.
 */
export async function detectIngredientsFromImage(
  imageSource,
  { confThreshold = DEFAULT_CONF_THRESHOLD, iouThreshold = DEFAULT_IOU_THRESHOLD, fileName } = {}
) {
  const resolvedName =
    fileName ||
    (imageSource && typeof imageSource === 'object' && 'name' in imageSource && imageSource.name) ||
    (typeof imageSource === 'string' ? imageSource : 'uploaded-image');

  console.log('[SnapChef Debug] Processing image:', resolvedName);

  const [yoloSession, stage2Session, decoded] = await Promise.all([
    getOnnxSession(),
    getCropRefinerSession(),
    loadDrawableImage(imageSource),
  ]);

  try {
    const { tensor, meta } = preprocessImageForYolo(
      decoded.drawable,
      decoded.width,
      decoded.height
    );

    const inputName = yoloSession.inputNames[0] || 'images';
    const outputName = yoloSession.outputNames[0] || 'output0';

    const results = await yoloSession.run({ [inputName]: tensor });
    const outputTensor = results[outputName];

    const stage1Kept = postprocessYoloOutput(outputTensor, meta, confThreshold, iouThreshold);
    const finalKept = await refineDetectionsWithStage2(
      stage1Kept,
      decoded.drawable,
      meta.origW,
      meta.origH,
      stage2Session
    );

    const detections = finalKept.map((det, idx) => {
      const classMeta =
        CLASS_META_BY_ONNX_NAME.get(det.onnxName) || MODEL_INGREDIENTS_25[det.classId];
      const rawName = classMeta?.onnxName || det.onnxName || `bahan_${det.classId}`;
      const key = classMeta?.key || normalizeIngredientKey(rawName);
      const label = classMeta?.label || formatIngredientLabel(rawName);

      return {
        id: `${key}-${idx}`,
        classId: classMeta ? classMeta.classId : det.classId,
        key,
        label,
        confidence: Math.round(det.score * 100),
        refinedByStage2: Boolean(det.refinedByStage2),
        bbox: {
          x: det.x1,
          y: det.y1,
          width: det.x2 - det.x1,
          height: det.y2 - det.y1,
        },
        box: {
          left: `${(det.x1 * 100).toFixed(2)}%`,
          top: `${(det.y1 * 100).toFixed(2)}%`,
          width: `${((det.x2 - det.x1) * 100).toFixed(2)}%`,
          height: `${((det.y2 - det.y1) * 100).toFixed(2)}%`,
        },
      };
    });

    const uniqueIngredients = Array.from(new Set(detections.map((d) => d.key)));

    console.log(
      '[SnapChef Debug] Detect:',
      resolvedName,
      meta.origW,
      meta.origH,
      detections.length
    );

    return {
      detections,
      uniqueIngredients,
      imageDimensions: { width: meta.origW, height: meta.origH },
    };
  } finally {
    decoded.release();
  }
}
