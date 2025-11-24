import React from 'react';
import { MapPinIcon, ClipboardListIcon, ClockIcon, PhoneIcon } from '../components/common';
import ChatWidget from '../components/ChatWidget';
import AuthWrapper from '../components/AuthWrapper';

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
        <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full mb-4">
            {icon}
        </div>
        <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
    </div>
);


const Inicio = () => {
    return (
        <AuthWrapper>
            <div>
                <div className="bg-white p-8 rounded-lg shadow-md mb-8">
                    <h1 className="text-4xl font-extrabold text-gray-800">Bem-vindo ao SuaVez!</h1>
                    <p className="mt-2 text-gray-600 text-lg">
                        Sua ferramenta inteligente para navegar pelas filas de atendimento em hospitais e clínicas.
                    </p>
                    <p className="mt-4 text-gray-600">
                        O objetivo do SuaVez! é proporcionar transparência e tranquilidade durante a espera por atendimento médico. Encontre a unidade de saúde mais próxima, verifique a lotação em tempo real e acompanhe sua posição na fila, tudo na palma da sua mão.
                    </p>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">Principais Funcionalidades</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FeatureCard 
                        icon={<MapPinIcon className="w-6 h-6" />}
                        title="Hospitais Próximos"
                        description="Use sua localização para encontrar as unidades de saúde mais próximas de você instantaneamente."
                    />
                     <FeatureCard 
                        icon={<ClipboardListIcon className="w-6 h-6" />}
                        title="Status da Fila e Triagem"
                        description="Veja a quantidade de senhas na fila e o detalhamento da triagem de cada hospital antes de sair de casa."
                    />
                     <FeatureCard 
                        icon={<ClockIcon className="w-6 h-6" />}
                        title="Entrar na Fila Virtualmente"
                        description="Selecione um hospital e uma especialidade para entrar na fila de atendimento de forma remota."
                    />
                     <FeatureCard 
                        icon={<ClockIcon className="w-6 h-6" />}
                        title="Acompanhamento em Tempo Real"
                        description="Monitore sua posição na fila e o tempo de espera estimado com atualizações em tempo real."
                    />
                     <FeatureCard 
                        icon={<PhoneIcon className="w-6 h-6" />}
                        title="Chamada de Emergência"
                        description="Acesse rapidamente o número de emergência do SAMU (192) diretamente pelo aplicativo."
                    />
                </div>
                <ChatWidget />
            </div>
        </AuthWrapper>
    );
};

export default Inicio;
