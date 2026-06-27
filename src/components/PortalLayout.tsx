import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { User } from '@/lib/types';
import { mockDb } from '@/lib/mock-db';
import { 
  LayoutDashboard, 
  PackagePlus, 
  History, 
  Truck, 
  Wallet, 
  Users, 
  Box, 
  LogOut,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function PortalLayout({ 
  children, 
  user, 
  title 
}: { 
  children: React.ReactNode, 
  user: User,
  title: string
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    mockDb.setCurrentUser(null);
    navigate('/');
    window.location.reload();
  };

  const menuItems = {
    user: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/user/dashboard' },
      { name: 'Request Shipment', icon: PackagePlus, path: '/user/request' },
      { name: 'Shipment History', icon: History, path: '/user/history' },
    ],
    dispatcher: [
      { name: 'Dashboard', icon: LayoutDashboard, path: '/dispatcher/dashboard' },
      { name: 'Available Jobs', icon: Box, path: '/dispatcher/jobs' },
      { name: 'My Wallet', icon: Wallet, path: '/dispatcher/wallet' },
    ],
    admin: [
      { name: 'Overview', icon: LayoutDashboard, path: '/admin/dashboard' },
      { name: 'Manage Users', icon: Users, path: '/admin/users' },
      { name: 'All Shipments', icon: Truck, path: '/admin/shipments' },
      { name: 'Configuration', icon: Settings, path: '/admin/settings' },
    ],
  };

  const currentMenu = menuItems[user.role];

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-background border-b sticky top-0 z-40">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <Truck className="text-primary h-6 w-6" />
          <span>SwiftLogistics</span>
        </div>
        <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-0 z-50 md:relative md:z-0 bg-background border-r w-64 transform transition-transform duration-200 ease-in-out md:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="p-6 hidden md:flex items-center gap-2 font-bold text-2xl tracking-tighter">
            <Truck className="text-primary h-8 w-8" />
            <span>SwiftLogistics</span>
          </div>
          
          <nav className="flex-1 px-4 space-y-2 mt-4">
            {currentMenu.map((item) => (
              <Link 
                key={item.path} 
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium",
                  location.pathname === item.path 
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="p-4 border-t mt-auto">
            <div className="flex items-center gap-3 px-4 py-4 mb-4">
              <img src={user.avatar} alt={user.name} className="h-10 w-10 rounded-full border shadow-sm" />
              <div className="overflow-hidden">
                <p className="font-bold truncate">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate uppercase">{user.role}</p>
              </div>
            </div>
            <Button variant="destructive" className="w-full justify-start gap-3 h-12 rounded-xl" onClick={handleLogout}>
              <LogOut className="h-5 w-5" /> Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="container mx-auto p-4 md:p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-black tracking-tight">{title}</h1>
          </header>
          {children}
        </div>
      </main>
      
      {/* Backdrop for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
