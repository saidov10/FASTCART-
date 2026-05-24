import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ShoppingBag, Heart, LogOut } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { useAuth } from '../../App';
import { useTranslation } from 'react-i18next';

interface UserDropdownProps {
  isMobile?: boolean;
}

export default function UserDropdown({ isMobile = false }: UserDropdownProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { t } = useTranslation();

 const handleLogout = () => {
  logout();
  navigate('/login');
};

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {isMobile ? (
          
          <button className="flex items-center gap-3 w-full p-2.5 rounded-lg bg-gray-50 dark:bg-neutral-900 text-black dark:text-white hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors">
            <User size={20} />
            <span className="text-sm font-medium">{t('nav.myAccount')}</span>
          </button>
        ) : (
          
          <button className="text-black dark:text-white hover:text-gray-600 dark:hover:text-gray-300 p-1 transition-colors focus:outline-none data-[state=open]:bg-[#db4444] data-[state=open]:text-white rounded-full data-[state=open]:p-1">
            <User size={22} strokeWidth={1.8} />
          </button>
        )}
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align={isMobile ? "start" : "end"} 
        className="w-56 bg-black/80 dark:bg-zinc-950/90 text-white backdrop-blur-md border-neutral-800 rounded-md p-2 flex flex-col gap-1 z-[100]"
      >
        <DropdownMenuItem 
          onClick={() => navigate('/account')}
          className="flex items-center gap-3 px-3 py-2 text-sm font-normal rounded cursor-pointer hover:bg-white/10 dark:hover:bg-neutral-800 transition-colors focus:bg-white/10 focus:text-white"
        >
          <User size={18} />
          <span>{t('nav.manageAccount')}</span>
        </DropdownMenuItem>

        <DropdownMenuItem  
          onClick={() => navigate('/cart')}
          className="flex items-center gap-3 px-3 py-2 text-sm font-normal rounded cursor-pointer hover:bg-white/10 dark:hover:bg-neutral-800 transition-colors focus:bg-white/10 focus:text-white"
        >
          <ShoppingBag size={18} />
          <span>{t('nav.myOrder')}</span>
        </DropdownMenuItem>

        <DropdownMenuItem 
          onClick={() => navigate('/wishlist')}
          className="flex items-center gap-3 px-3 py-2 text-sm font-normal rounded cursor-pointer hover:bg-white/10 dark:hover:bg-neutral-800 transition-colors focus:bg-white/10 focus:text-white"
        >
          <Heart size={18} />
          <span>{t('nav.myWishlist')}</span>
        </DropdownMenuItem>

        <DropdownMenuItem 
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2 text-sm font-normal rounded cursor-pointer hover:bg-white/10 dark:hover:bg-neutral-800 transition-colors focus:bg-white/10 focus:text-white text-red-400 focus:text-red-400"
        >
          <LogOut size={18} />
          <span>{t('nav.logout')}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}