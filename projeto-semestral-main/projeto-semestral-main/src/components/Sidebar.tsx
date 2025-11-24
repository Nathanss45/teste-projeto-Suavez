import React from 'react';
import { ClinicIcon, LogoutIcon, MapPinIcon, ClipboardListIcon, PhoneIcon, HomeIcon } from './common';
import { UserQueueInfo } from '../pages/NearbyHospitals';

type Page = 'inicio' | 'nearby-hospitals' | 'tracking';

interface SidebarProps {
  activePage: Page;
  setActivePage: (page: Page) => void;
  onLogout: () => void;
  userQueueInfo: UserQueueInfo | null;
}

const NavLink = ({ icon, label, isActive, onClick }: { icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void; }) => {
  const activeClasses = 'bg-indigo-700 text-white';
  const inactiveClasses = 'text-indigo-100 hover:bg-indigo-600 hover:text-white';

  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={`group flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
    >
      {icon}
      <span className="ml-3">{label}</span>
    </a>
  );
};

const Sidebar = ({ activePage, setActivePage, onLogout, userQueueInfo }: SidebarProps) => {
  return (
    <div className="flex flex-col w-64 bg-indigo-800 text-white">
      <div className="flex items-center justify-center h-20 border-b border-indigo-700">
        <ClinicIcon className="w-8 h-8 mr-2" />
        <h1 className="text-2xl font-bold">SuaVez!</h1>
      </div>
      <div className="flex-1 p-4 space-y-2 overflow-y-auto">
        <nav>
           <NavLink
            icon={<HomeIcon className="h-6 w-6" />}
            label="Início"
            isActive={activePage === 'inicio'}
            onClick={() => setActivePage('inicio')}
          />
           <NavLink
            icon={<MapPinIcon className="h-6 w-6" />}
            label="Hospitais Próximos"
            isActive={activePage === 'nearby-hospitals'}
            onClick={() => setActivePage('nearby-hospitals')}
          />
          {userQueueInfo && (
             <NavLink
                icon={<ClipboardListIcon className="h-6 w-6" />}
                label="Acompanhamento"
                isActive={activePage === 'tracking'}
                onClick={() => setActivePage('tracking')}
            />
          )}
        </nav>
      </div>

      <div className="p-4 border-t border-indigo-700">
        <div className="text-center">
            <p className="text-xs font-semibold text-red-300 mb-2">EMERGÊNCIA</p>
            <a
                href="tel:192"
                className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
            >
                <PhoneIcon className="h-5 w-5 mr-2" />
                Ligar 192 (SAMU)
            </a>
        </div>
      </div>

      <div className="p-4 border-t border-indigo-700">
          <button
            onClick={onLogout}
            className="group w-full flex items-center px-4 py-3 text-sm font-medium rounded-md text-indigo-100 hover:bg-indigo-600 hover:text-white transition-colors duration-200"
          >
            <LogoutIcon className="h-6 w-6" />
            <span className="ml-3">Sair</span>
          </button>
      </div>
    </div>
  );
};

export default Sidebar;