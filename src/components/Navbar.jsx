import { useLocation } from 'react-router-dom';
import { Bell, Search, User } from 'lucide-react';

/**
 * Navbar Component
 */
const Navbar = () => {
  const location = useLocation();
  
  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Dashboard Analizi';
      case '/map': return 'Dünya Haritası Görünümü';
      case '/compare': return 'Ülke Karşılaştırma Modülü';
      case '/data': return 'Veri Yönetimi (CRUD)';
      default: return 'Küresel Kalkınma İzleyici';
    }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shadow-sm">
      <div className="flex items-center lg:ml-0 ml-12">
        <h1 className="text-xl font-semibold text-slate-800 hidden sm:block">
          {getPageTitle()}
        </h1>
      </div>
      
      <div className="flex items-center space-x-4">
        {/* Search */}
        <div className="relative hidden md:block">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <Search size={18} className="text-slate-400" />
          </span>
          <input 
            type="text" 
            placeholder="Gösterge ara..." 
            className="pl-10 pr-4 py-2 border border-slate-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>
        
        {/* Notifications */}
        <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-full relative transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        {/* User Profile */}
        <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">
            <User size={16} />
          </div>
          <span className="text-sm font-medium text-slate-700 hidden md:block">Admin</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
