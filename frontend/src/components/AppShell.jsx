import FloatingNavbar from './FloatingNavbar';
import EditorialFooter from './EditorialFooter';

export default function AppShell({ children, mainClassName = 'flex-1' }) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-surface text-on-surface">
      <FloatingNavbar />
      <main className={mainClassName}>{children}</main>
      <EditorialFooter />
    </div>
  );
}
