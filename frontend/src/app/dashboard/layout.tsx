import Sidebar from '../../components/dashboard/Sidebar';
import Topbar from '../../components/dashboard/Topbar';
import SmartAssistantWidget from '../../components/SmartAssistantWidget';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen min-h-0 flex overflow-hidden bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen min-h-0 overflow-hidden">
        <Topbar />
        <main className="flex-1 min-h-0 overflow-y-auto p-6 md:p-10 bg-transparent">
          {children}
        </main>
        <SmartAssistantWidget />
      </div>
    </div>
  );
}
