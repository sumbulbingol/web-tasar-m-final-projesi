import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Globe, 
  BarChart2, 
  Database,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

/**
 * Sidebar Component for Admin Dashboard Navigation
 */
const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={20} /> },
    { name: 'Dünya Haritası', path: '/map', icon: <Globe size={20} /> },
    { name: 'Ülke Karşılaştırma', path: '/compare', icon: <BarChart2 size={20} /> },
    { name: 'Veri Yönetimi (CRUD)', path: '/data', icon: <Database size={20} /> },
  ];

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button 
        className="lg:hidden fixed z-50 top-4 left-4 p-2 bg-primary text-white rounded-md"
        onClick={toggleSidebar}
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Container */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-slate-900 text-white transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo / Header */}
          <div className="h-16 flex items-center justify-center border-b border-slate-800 px-4">
            {isOpen ? (
              <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 truncate">
                Refah İzleyici
              </span>
            ) : (
              <Globe className="text-blue-400" size={28} />
            )}
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 py-6 px-3 space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center px-3 py-3 rounded-lg transition-colors duration-200 ${
                    isActive 
                      ? 'bg-blue-600 text-white' 
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                  title={!isOpen ? item.name : ""}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  {isOpen && <span className="ml-3 font-medium">{item.name}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Footer / User info */}
          <div className="p-4 border-t border-slate-800">
            {isOpen ? (
              <div className="text-sm text-slate-400">
                <p>World Bank API Data</p>
                <p className="text-xs mt-1">© 2026 Admin Pro</p>
              </div>
            ) : (
              <div className="flex justify-center text-slate-400">
                <Database size={20} />
              </div>
            )}
          </div>
        </div>
      </aside>
      
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 z-30 bg-black bg-opacity-50"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
