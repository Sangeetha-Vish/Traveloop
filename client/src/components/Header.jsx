import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const location = useLocation();
  const { user } = useAuth();

  const navItems = [
    { name: 'HOME', path: '/landing' },
    { name: 'PLANNER', path: '/plan-trip' },
    { name: 'MY TRIPS', path: '/dashboard' },
    { name: 'PROFILE', path: '/profile' },
    {name: 'CHECKLIST',path: '/checklist'},
    {name: 'TRIPNOTES',path: '/trip-notes'},
    { name: 'COMMUNITY', path: '/shared-itinerary' },
    { name: 'BUDGET', path: '/budget' },
  ];

  return (
    <header className="bg-[#FDFCF6] border-b border-editorial-gray sticky top-0 z-[60]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-xl font-black tracking-tighter text-editorial-ink uppercase">TRAVELOOP</span>
          </div>
          <nav className="flex space-x-12">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path || (item.path === '/' && location.pathname === '');
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm font-bold tracking-widest text-editorial-ink relative py-2 transition-all hover:opacity-70 ${
                    isActive ? 'after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-editorial-ink' : ''
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
          <div className="flex-shrink-0">
            {user && (
              <span className="text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                {user.first_name}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
