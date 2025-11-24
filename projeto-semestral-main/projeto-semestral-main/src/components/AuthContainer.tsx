import React, { useState } from 'react';
import { Card, CardHeader, ClinicIcon } from './common';
import { Login, Register } from './Auth';

type View = 'login' | 'register';

interface AuthContainerProps {
  onLoginSuccess: () => void;
}

const TabButton = ({
  children,
  isActive,
  onClick,
}: {
  children: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}) => {
  const activeClasses = 'border-indigo-500 text-indigo-600';
  const inactiveClasses =
    'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300';
  return (
    <button
      onClick={onClick}
      className={`w-1/2 py-4 px-1 text-center border-b-2 font-medium text-sm focus:outline-none transition-colors duration-200 ${
        isActive ? activeClasses : inactiveClasses
      }`}
      aria-current={isActive ? 'page' : undefined}
    >
      {children}
    </button>
  );
};

export const AuthContainer = ({ onLoginSuccess }: AuthContainerProps) => {
  const [view, setView] = useState<View>('login');

  const handleRegisterSuccess = () => {
    setView('login');
  };

  return (
    <Card>
      <CardHeader
        icon={<ClinicIcon className="w-12 h-12 text-indigo-600" />}
        title="SuaVez!"
        description={
          view === 'login'
            ? 'Acesse sua conta para gerenciar as filas'
            : 'Crie sua conta de administrador'
        }
      />
      
      <div>
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex" aria-label="Tabs">
            <TabButton isActive={view === 'login'} onClick={() => setView('login')}>
              Entrar
            </TabButton>
            <TabButton isActive={view === 'register'} onClick={() => setView('register')}>
              Cadastrar
            </TabButton>
          </nav>
        </div>
      </div>

      <div className="pt-6">
        {view === 'login' ? (
          <Login onLoginSuccess={onLoginSuccess} />
        ) : (
          <Register onRegisterSuccess={handleRegisterSuccess} />
        )}
      </div>
    </Card>
  );
};
