import React, { useState, useEffect } from 'react';
import { UserQueueInfo } from './NearbyHospitals';

const AVG_CONSULTATION_MINUTES = 7;

interface TrackingProps {
    userQueueInfo: UserQueueInfo | null;
    onLeaveQueue: () => void;
}

const QueueTicket = ({ ticketNumber, prefix, isUser, isCurrent, isPast }: { ticketNumber: number, prefix: string, isUser?: boolean, isCurrent?: boolean, isPast?: boolean }) => {
    let classes = "border-2 rounded-lg p-4 text-center font-bold transition-all duration-500 w-28 h-24 flex flex-col justify-center items-center shadow-sm";
    
    if (isUser) {
        classes += " bg-green-500 text-white border-green-600 scale-110 shadow-lg z-10";
    } else if (isCurrent) {
        classes += " bg-indigo-500 text-white border-indigo-600";
    } else if (isPast) {
        classes += " bg-gray-200 text-gray-400 border-gray-300 opacity-70";
    } else {
        classes += " bg-white text-gray-700 border-gray-300";
    }

    return (
        <div className={classes}>
            {isUser && <span className="text-xs font-bold mb-1">VOCÊ!</span>}
            <span className={`text-xl ${isPast ? 'line-through' : ''}`}>{prefix}-{ticketNumber}</span>
        </div>
    );
};

const TriageStatusView = ({ triage }: { triage: UserQueueInfo['hospital']['triage'] }) => {
    const statuses = [
        { name: 'Emergência', count: triage.emergency, textColor: 'text-red-800', bgColor: 'bg-red-100' },
        { name: 'Urgente', count: triage.urgent, textColor: 'text-orange-800', bgColor: 'bg-orange-100' },
        { name: 'Pouco Urgente', count: triage.low_urgency, textColor: 'text-yellow-800', bgColor: 'bg-yellow-100' },
        { name: 'Normal', count: triage.normal, textColor: 'text-green-800', bgColor: 'bg-green-100' },
    ];

    return (
        <div className="mt-10 border-t pt-8">
            <h3 className="text-lg font-medium text-center text-gray-700 mb-6">Senhas em Triagem</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {statuses.map(status => (
                    <div key={status.name} className={`p-4 rounded-lg ${status.bgColor}`}>
                        <p className={`text-sm font-semibold ${status.textColor}`}>{status.name}</p>
                        <p className={`text-4xl font-bold ${status.textColor}`}>{status.count}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const QueueTrackingView = ({ queueInfo, onLeaveQueue }: { queueInfo: UserQueueInfo, onLeaveQueue: () => void }) => {
    const { hospital, specialty, ticketNumber, userTicketValue, insurance } = queueInfo;
    
    const initialCurrentTicket = userTicketValue - hospital.queue;
    const [currentTicket, setCurrentTicket] = useState(initialCurrentTicket);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTicket(prev => {
                if (prev < userTicketValue + 5) { // continue simulating for a bit after user's turn
                    return prev + 1;
                }
                clearInterval(interval);
                return prev;
            });
        }, 5000); // Update every 5 seconds

        return () => clearInterval(interval);
    }, [userTicketValue]);

    const position = Math.max(0, userTicketValue - currentTicket);
    const estimatedTime = position * AVG_CONSULTATION_MINUTES;
    const currentTicketPrefix = specialty.substring(0, 4).toUpperCase();
    
    const isUserTurn = currentTicket >= userTicketValue;

    const getTicketQueueVisual = () => {
        const visualQueue = [];
        const start = Math.max(1, currentTicket - 1);
        const end = currentTicket + 3;

        for (let i = start; i <= end; i++) {
            visualQueue.push(i);
        }
        return visualQueue;
    }

    const ticketQueue = getTicketQueueVisual();

    return (
        <div className="bg-white rounded-lg shadow-xl p-8 animate-fade-in max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800">{hospital.name}</h2>
                <div className="flex justify-center items-center space-x-2 mt-1">
                    <p className="text-xl text-indigo-600 font-semibold">{specialty}</p>
                    <span className="text-xl text-gray-400 font-light">|</span>
                    <p className="text-lg text-gray-600">{insurance}</p>
                </div>
            </div>

             {/* Key Metrics */}
            <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
                <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-lg font-medium text-gray-600">Sua Posição na Fila</p>
                    {isUserTurn ? (
                         <p className="text-5xl font-extrabold text-green-600 my-1">Sua vez!</p>
                    ): (
                        <p className="text-5xl font-extrabold text-gray-800 my-1">{position}</p>
                    )}
                   
                    <p className="text-sm text-gray-500">{!isUserTurn && (position !== 1 ? 'pessoas na frente' : 'pessoa na frente')}</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                    <p className="text-lg font-medium text-gray-600">Espera Estimada</p>
                     {isUserTurn ? (
                        <p className="text-5xl font-extrabold text-green-600 my-1">Agora</p>
                     ) : (
                        <p className="text-5xl font-extrabold text-gray-800 my-1">~{estimatedTime}</p>
                     )}
                    <p className="text-sm text-gray-500">{!isUserTurn && 'minutos'}</p>
                </div>
            </div>

            {/* Visual Queue Tracking Field */}
            <div className="mt-8">
                <h3 className="text-lg font-medium text-center text-gray-700 mb-6">Acompanhamento da Fila</h3>
                <div className="flex justify-center items-center space-x-4 relative">
                    {ticketQueue.map((ticketVal) => (
                        <QueueTicket
                            key={ticketVal}
                            ticketNumber={ticketVal}
                            prefix={currentTicketPrefix}
                            isUser={ticketVal === userTicketValue}
                            isCurrent={ticketVal === currentTicket}
                            isPast={ticketVal < currentTicket}
                        />
                    ))}
                </div>
                 {!ticketQueue.includes(userTicketValue) && currentTicket < userTicketValue && (
                    <div className="flex flex-col items-center mt-4 text-gray-600">
                        <svg className="w-6 h-6 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path></svg>
                        <p className="font-bold">Sua senha se aproxima...</p>
                        <p className="text-2xl font-bold mt-2">
                             <QueueTicket ticketNumber={userTicketValue} prefix={currentTicketPrefix} isUser={true} />
                        </p>
                    </div>
                )}
            </div>
            
            <TriageStatusView triage={hospital.triage} />

            <div className="mt-12 border-t pt-6">
                 <button
                    onClick={onLeaveQueue}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
                >
                    Sair da Fila
                </button>
            </div>
        </div>
    );
};


const Tracking = ({ userQueueInfo, onLeaveQueue }: TrackingProps) => {
    
    const renderContent = () => {
        if (!userQueueInfo) {
             return (
                <div className="text-center bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg max-w-2xl mx-auto" role="alert">
                    <strong className="font-bold">Aviso: </strong>
                    <span className="block sm:inline">Você não está em nenhuma fila no momento.</span>
                </div>
            );
        }
        return <QueueTrackingView queueInfo={userQueueInfo} onLeaveQueue={onLeaveQueue} />
    }
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800">Acompanhamento da Fila</h1>
             <p className="mt-2 mb-8 text-gray-600">
                {userQueueInfo 
                    ? `Acompanhe seu status para ${userQueueInfo.specialty} no ${userQueueInfo.hospital.name}.`
                    : 'Acompanhe seu status na fila em tempo real.'}
            </p>
            {renderContent()}
        </div>
    );
};

export default Tracking;