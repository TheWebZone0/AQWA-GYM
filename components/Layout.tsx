import React from 'react';
import { useGym } from '../context/GymContext';
import { Menu, Moon, Sun, Languages, Users, LayoutDashboard, UserCheck, Shield, Dumbbell } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const SidebarItem = ({ to, icon: Icon, label, active }: { to: string, icon: any, label: string, active: boolean }) => (
  <Link to={to} className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-xl transition-all duration-200 ${
    active 
      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' 
      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
  }`}>
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

export const Layout = ({ children }: { children?: React.ReactNode }) => {
  const { language, toggleLanguage, isDarkMode, toggleDarkMode, t } = useGym();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = React.useState(true);

  // Close sidebar on mobile route change
  React.useEffect(() => {
    if (window.innerWidth < 768) setSidebarOpen(false);
  }, [location]);

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 ${language === 'ar' ? 'right-0' : 'left-0'} z-50 w-64 bg-white dark:bg-slate-900 border-r dark:border-slate-800 transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : (language === 'ar' ? 'translate-x-full' : '-translate-x-full')} lg:relative lg:translate-x-0`}>
        <div className="h-full flex flex-col">
          <div className="h-20 flex items-center justify-center border-b dark:border-slate-800">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              ELITE GYM
            </h1>
          </div>
          
          <nav className="flex-1 py-6 space-y-1 overflow-y-auto">
            <SidebarItem to="/" icon={LayoutDashboard} label={t('dashboard')} active={location.pathname === '/'} />
            <div className="px-4 py-2 mt-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('actions')}</div>
            <SidebarItem to="/members" icon={Users} label={t('allMembers')} active={location.pathname === '/members'} />
            <SidebarItem to="/men" icon={Dumbbell} label={t('menSection')} active={location.pathname === '/men'} />
            <SidebarItem to="/women" icon={UserCheck} label={t('womenSection')} active={location.pathname === '/women'} />
          </nav>

          <div className="p-4 border-t dark:border-slate-800">
             <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-100 dark:bg-slate-800">
                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center text-primary-600 dark:text-primary-300">
                  <Shield size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold dark:text-white">Admin</p>
                  <p className="text-xs text-slate-500">Manager</p>
                </div>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-20 bg-white dark:bg-slate-900 border-b dark:border-slate-800 flex items-center justify-between px-6 lg:px-8">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-white">
            <Menu size={24} />
          </button>
          
          <div className="flex items-center gap-4 ml-auto">
            <button 
              onClick={toggleLanguage}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors flex items-center gap-2"
            >
              <Languages size={20} />
              <span className="text-sm font-medium">{language === 'en' ? 'AR' : 'EN'}</span>
            </button>
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
      
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};