import React, { useState, useEffect } from 'react';

// Mock data for nearby hospitals
const MOCK_HOSPITALS = [
  {
    id: 1,
    name: 'Hospital Central de São Paulo',
    distance: 2.5,
    queue: 45,
    triage: { emergency: 5, urgent: 12, low_urgency: 20, normal: 8 },
    specialties: ['Cardiologia', 'Clínica Geral', 'Ortopedia', 'Pediatria'],
  },
  {
    id: 2,
    name: 'Clínica São Lucas',
    distance: 4.1,
    queue: 23,
    triage: { emergency: 2, urgent: 5, low_urgency: 10, normal: 6 },
    specialties: ['Dermatologia', 'Ginecologia', 'Clínica Geral'],
  },
  {
    id: 3,
    name: 'Pronto Socorro Municipal',
    distance: 6.8,
    queue: 78,
    triage: { emergency: 15, urgent: 25, low_urgency: 30, normal: 8 },
    specialties: ['Clínica Geral', 'Ortopedia', 'Emergência'],
  },
   {
    id: 4,
    name: 'Hospital da Criança',
    distance: 8.2,
    queue: 31,
    triage: { emergency: 1, urgent: 10, low_urgency: 15, normal: 5 },
    specialties: ['Pediatria', 'Clínica Geral'],
  },
  {
    id: 5,
    name: 'Hospital Sírio-Libanês',
    distance: 3.2,
    queue: 55,
    triage: { emergency: 8, urgent: 15, low_urgency: 22, normal: 10 },
    specialties: ['Oncologia', 'Cardiologia', 'Neurologia', 'Clínica Geral'],
  },
  {
    id: 6,
    name: 'Hospital Israelita Albert Einstein',
    distance: 9.5,
    queue: 62,
    triage: { emergency: 10, urgent: 20, low_urgency: 25, normal: 7 },
    specialties: ['Transplantes', 'Cardiologia', 'Ortopedia', 'Pediatria'],
  },
  {
    id: 7,
    name: 'Hospital das Clínicas da FMUSP',
    distance: 5.1,
    queue: 110,
    triage: { emergency: 25, urgent: 40, low_urgency: 35, normal: 10 },
    specialties: ['Todas as especialidades', 'Clínica Geral', 'Emergência'],
  },
  {
    id: 8,
    name: 'HCor (Hospital do Coração)',
    distance: 4.5,
    queue: 48,
    triage: { emergency: 9, urgent: 18, low_urgency: 15, normal: 6 },
    specialties: ['Cardiologia', 'Cirurgia Cardíaca', 'Clínica Geral'],
  },
  {
    id: 9,
    name: 'Hospital Alemão Oswaldo Cruz',
    distance: 3.8,
    queue: 51,
    triage: { emergency: 7, urgent: 14, low_urgency: 20, normal: 10 },
    specialties: ['Oncologia', 'Ortopedia', 'Clínica Geral', 'Gastroenterologia'],
  },
  {
    id: 10,
    name: 'Beneficência Portuguesa de São Paulo (BP)',
    distance: 2.1,
    queue: 95,
    triage: { emergency: 18, urgent: 30, low_urgency: 40, normal: 7 },
    specialties: ['Cardiologia', 'Neurologia', 'Oncologia', 'Pediatria'],
  },
  {
    id: 11,
    name: 'Hospital Samaritano',
    distance: 6.2,
    queue: 40,
    triage: { emergency: 5, urgent: 10, low_urgency: 18, normal: 7 },
    specialties: ['Ginecologia', 'Urologia', 'Clínica Geral', 'Geriatria'],
  },
  {
    id: 12,
    name: 'Hospital Santa Catarina',
    distance: 2.9,
    queue: 65,
    triage: { emergency: 12, urgent: 22, low_urgency: 25, normal: 6 },
    specialties: ['Maternidade', 'Cardiologia', 'Ortopedia', 'Clínica Geral'],
  }
];

export type Hospital = typeof MOCK_HOSPITALS[0];
export type UserQueueInfo = {
    hospital: Hospital;
    specialty: string;
    ticketNumber: string;
    userTicketValue: number;
    insurance: string;
}

const TriageList = ({ triage }: { triage: Hospital['triage'] }) => {
    const statuses = [
        { name: 'Emergência', count: triage.emergency, color: 'text-red-600', dotColor: 'bg-red-500' },
        { name: 'Urgente', count: triage.urgent, color: 'text-orange-600', dotColor: 'bg-orange-400' },
        { name: 'Pouco Urgente', count: triage.low_urgency, color: 'text-yellow-600', dotColor: 'bg-yellow-400' },
        { name: 'Normal', count: triage.normal, color: 'text-green-600', dotColor: 'bg-green-400' },
    ];

    return (
        <div>
            <p className="text-sm font-medium text-gray-600 mb-2">Triagem em Andamento</p>
            <ul className="space-y-1">
                {statuses.map(status => (
                    <li key={status.name} className="flex justify-between items-center text-sm">
                        <div className="flex items-center">
                            <span className={`w-2.5 h-2.5 rounded-full mr-2 ${status.dotColor}`}></span>
                            <span className="text-gray-700">{status.name}</span>
                        </div>
                        <span className={`font-bold ${status.color}`}>{status.count}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};


const HospitalCard = ({ hospital, isJoined, isDimmed }: { hospital: Hospital, isJoined: boolean, isDimmed: boolean }) => {
    const cardClasses = `bg-white rounded-lg shadow-md p-6 border transition-all duration-300 relative ${
        isJoined
            ? 'border-green-500 ring-2 ring-green-500'
            : 'border-gray-200 hover:shadow-lg hover:border-indigo-400'
    } ${isDimmed ? 'opacity-60' : 'cursor-pointer'}`;

    return (
        <div className={cardClasses}>
             {isJoined && (
                <div className="absolute top-3 right-3 bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full ring-1 ring-green-200">
                    Sua Fila
                </div>
            )}
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-800 pr-16">{hospital.name}</h3>
                <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2.5 py-0.5 rounded-full flex-shrink-0">{hospital.distance.toFixed(1)} km</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 border-t pt-4 mt-4">
                <div className="flex flex-col items-center justify-center border-r pr-4">
                    <p className="text-sm font-medium text-gray-600 text-center">Senhas na Fila</p>
                    <p className="text-5xl font-extrabold text-indigo-600">{hospital.queue}</p>
                </div>
                <div>
                    <TriageList triage={hospital.triage} />
                </div>
            </div>
        </div>
    );
};

const HospitalDetailView = ({ hospital, onJoinQueue, onBack, isJoined, isQueueJoinedElsewhere, selectedSpecialty, onSpecialtyChange, selectedInsurance, onInsuranceChange }: { hospital: Hospital, onJoinQueue: () => void, onBack: () => void, isJoined: boolean, isQueueJoinedElsewhere: boolean, selectedSpecialty: string, onSpecialtyChange: (value: string) => void, selectedInsurance: string, onInsuranceChange: (value: string) => void }) => {
    const insuranceOptions = [
        { value: '', label: '-- Selecione um convênio --', disabled: true },
        { value: 'Amil', label: 'Amil' },
        { value: 'Bradesco Saúde', label: 'Bradesco Saúde' },
        { value: 'SulAmérica', label: 'SulAmérica' },
        { value: 'Unimed', label: 'Unimed' },
        { value: 'Outro', label: 'Outro' },
        { value: 'Nenhum', label: 'Nenhum' },
    ];
    
    return (
        <div className="bg-white rounded-lg shadow-xl p-8">
            <button
                onClick={onBack}
                className="mb-6 inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
                &larr; Voltar para a lista
            </button>
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-gray-800">{hospital.name}</h3>
                <span className="bg-blue-100 text-blue-800 text-lg font-semibold px-3 py-1 rounded-full">{hospital.distance.toFixed(1)} km</span>
            </div>
             <div className="grid grid-cols-2 gap-4 pt-4 mt-4">
                <div className="flex flex-col items-center justify-center border-r pr-4">
                    <p className="text-sm font-medium text-gray-600 text-center">Senhas na Fila</p>
                    <p className="text-6xl font-extrabold text-indigo-600">{hospital.queue}</p>
                </div>
                <div>
                    <TriageList triage={hospital.triage} />
                </div>
            </div>
            <div className="mt-8 border-t pt-6">
                <div className="space-y-4">
                    <div>
                        <label htmlFor="specialty-select" className="block text-sm font-medium text-gray-700 mb-2">
                            Selecione a especialidade desejada:
                        </label>
                        <select
                            id="specialty-select"
                            name="specialty"
                            value={selectedSpecialty}
                            onChange={(e) => onSpecialtyChange(e.target.value)}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            disabled={isJoined || isQueueJoinedElsewhere}
                        >
                            <option value="" disabled>-- Escolha uma especialidade --</option>
                            {hospital.specialties.map(spec => (
                                <option key={spec} value={spec}>{spec}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="insurance-select" className="block text-sm font-medium text-gray-700 mb-2">
                            Selecione seu convênio:
                        </label>
                        <select
                            id="insurance-select"
                            name="insurance"
                            value={selectedInsurance}
                            onChange={(e) => onInsuranceChange(e.target.value)}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                            disabled={isJoined || isQueueJoinedElsewhere}
                        >
                            {insuranceOptions.map(option => (
                                <option key={option.value} value={option.value} disabled={option.disabled}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                <button
                    onClick={onJoinQueue}
                    disabled={isJoined || isQueueJoinedElsewhere || !selectedSpecialty || !selectedInsurance}
                    className="w-full mt-6 flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
                >
                    {isJoined && 'Você já está nesta fila'}
                    {isQueueJoinedElsewhere && 'Você já está em outra fila'}
                    {!isJoined && !isQueueJoinedElsewhere && 'Entrar na Fila'}
                </button>
            </div>
        </div>
    );
};

interface NearbyHospitalsProps {
    userQueueInfo: UserQueueInfo | null;
    onJoinQueue: (hospital: Hospital, specialty: string, insurance: string) => void;
}

const NearbyHospitals = ({ userQueueInfo, onJoinQueue }: NearbyHospitalsProps) => {
    const [location, setLocation] = useState<GeolocationCoordinates | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
    const [selectedSpecialty, setSelectedSpecialty] = useState<string>('');
    const [selectedInsurance, setSelectedInsurance] = useState<string>('');
    
    useEffect(() => {
        if (!navigator.geolocation) {
            setError('Geolocalização não é suportada pelo seu navegador.');
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                setLocation(position.coords);
                setLoading(false);
            },
            (err) => {
                switch (err.code) {
                    case err.PERMISSION_DENIED:
                        setError('Você negou o pedido de geolocalização. Por favor, habilite nas configurações do seu navegador.');
                        break;
                    case err.POSITION_UNAVAILABLE:
                        setError('Informação de localização não está disponível.');
                        break;
                    case err.TIMEOUT:
                        setError('O pedido para obter a localização do usuário expirou.');
                        break;
                    default:
                         setError('Ocorreu um erro desconhecido ao obter a localização.');
                        break;
                }
                setLoading(false);
            }
        );
    }, []);

    const handleSelectHospital = (hospital: Hospital | null) => {
        setSelectedHospital(hospital);
        setSelectedSpecialty('');
        setSelectedInsurance('');
    };
    
    const handleJoinQueue = () => {
        if (selectedHospital && selectedSpecialty && selectedInsurance) {
            onJoinQueue(selectedHospital, selectedSpecialty, selectedInsurance);
            setSelectedHospital(null);
            setSelectedSpecialty('');
            setSelectedInsurance('');
        }
    };

    const renderContent = () => {
        if (loading) {
            return <div className="text-center text-gray-500 py-10">Obtendo sua localização...</div>;
        }
        if (error) {
            return (
                 <div className="text-center bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
                    <strong className="font-bold">Erro: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            );
        }

        if (selectedHospital) {
            return <HospitalDetailView 
                hospital={selectedHospital}
                onJoinQueue={handleJoinQueue}
                onBack={() => handleSelectHospital(null)}
                isJoined={userQueueInfo?.hospital.id === selectedHospital.id}
                isQueueJoinedElsewhere={userQueueInfo !== null && userQueueInfo?.hospital.id !== selectedHospital.id}
                selectedSpecialty={selectedSpecialty}
                onSpecialtyChange={setSelectedSpecialty}
                selectedInsurance={selectedInsurance}
                onInsuranceChange={setSelectedInsurance}
            />
        }

        if (location) {
            return (
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {MOCK_HOSPITALS.map(hospital => {
                        const isJoined = userQueueInfo?.hospital.id === hospital.id;
                        const isDimmed = userQueueInfo !== null && !isJoined;
                        return (
                           <div key={hospital.id} onClick={() => !isDimmed && handleSelectHospital(hospital)}>
                               <HospitalCard 
                                   hospital={hospital} 
                                   isJoined={isJoined}
                                   isDimmed={isDimmed} 
                                />
                           </div>
                        );
                    })}
                </div>
            );
        }
        return null;
    };
    
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800">Hospitais Próximos</h1>
            <p className="mt-2 mb-8 text-gray-600">
                Encontre unidades de saúde perto de você e verifique o status das filas.
            </p>
            {renderContent()}
        </div>
    );
};

export default NearbyHospitals;