import React, { useState } from 'react';
import toast from 'react-hot-toast';
import Sidebar from './Sidebar';
import NearbyHospitals, { Hospital, UserQueueInfo } from '../pages/NearbyHospitals';
import Tracking from '../pages/Tracking';
import Inicio from '../pages/Inicio';
import { logout } from '../services/auth';

export type Page = 'inicio' | 'nearby-hospitals' | 'tracking';

interface DashboardProps {
  onLogout: () => void;
}

const Dashboard = ({ onLogout }: DashboardProps) => {
  const [activePage, setActivePage] = useState<Page>('inicio');
  const [userQueueInfo, setUserQueueInfo] = useState<UserQueueInfo | null>(null);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Até logo! 👋');
      setTimeout(() => onLogout(), 500);
    } catch (error: any) {
      console.error('Erro ao fazer logout:', error);
      toast.error('Erro ao fazer logout');
    }
  };

  const handleJoinQueue = (hospital: Hospital, specialty: string, insurance: string) => {
    const userTicketValue = hospital.queue + 1;
    const ticketPrefix = specialty.substring(0, 4).toUpperCase();
    
    setUserQueueInfo({
        hospital: hospital,
        specialty: specialty,
        ticketNumber: `${ticketPrefix}-${userTicketValue}`,
        userTicketValue: userTicketValue,
        insurance: insurance,
    });
    setActivePage('tracking');
    alert(`Você entrou na fila de ${specialty} (${insurance}) do ${hospital.name}.`);
  };

  const handleLeaveQueue = () => {
    setUserQueueInfo(null);
    setActivePage('nearby-hospitals');
  };


  const renderPage = () => {
    switch (activePage) {
      case 'inicio':
        return <Inicio />;
      case 'nearby-hospitals':
        return <NearbyHospitals userQueueInfo={userQueueInfo} onJoinQueue={handleJoinQueue} />;
      case 'tracking':
        return <Tracking userQueueInfo={userQueueInfo} onLeaveQueue={handleLeaveQueue} />;
      default:
        return <Inicio />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar 
        activePage={activePage} 
        setActivePage={setActivePage} 
        onLogout={handleLogout} 
        userQueueInfo={userQueueInfo}
      />
      <main className="flex-1 p-8 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
};

export default Dashboard;