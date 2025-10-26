import { Bell, Menu } from 'lucide-react';
import { useMenuStore } from '../store/menuStore';

interface HeaderProps {
  user?: {
    name: string;
    farmerId: string;
    avatar?: string;
  };
}

const Header = ({ user }: HeaderProps) => {
  const { toggleMenu } = useMenuStore();

  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-white border-b border-gray-200 flex items-center justify-between md:justify-end px-4 md:px-6 z-10 shadow-sm">
      <button
        onClick={toggleMenu}
        className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors md:hidden"
      >
        <Menu className="w-6 h-6 text-gray-600" />
      </button>

      <div className="flex items-center gap-3 md:gap-4">
        <button className="relative p-1.5 md:p-2 hover:bg-gray-100 rounded-full transition-colors">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {user && (
          <div className="flex items-center gap-2 md:gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800">{user.name}</p>
              <p className="text-xs text-gray-500">Farmer ID: {user.farmerId}</p>
            </div>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-green-600 rounded-full flex items-center justify-center text-white text-sm md:text-base font-semibold">
              {user.name.charAt(0)}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
