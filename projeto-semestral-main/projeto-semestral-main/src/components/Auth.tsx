import React, { useState } from 'react';
import { Button, Input } from './common';
import { login, register, resetPassword } from '../services/auth';
import toast from 'react-hot-toast';

interface LoginProps {
    onLoginSuccess: () => void;
}

export const Login = ({ onLoginSuccess }: LoginProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const user = await login(email, password);
      toast.success('Bem-vindo(a) de volta! 👋');
      localStorage.setItem('isLoggedIn', 'true');
      setTimeout(() => onLoginSuccess(), 500);
    } catch (error: any) {
      console.error('Erro no login:', error);
      toast.error(error.message || 'Erro ao fazer login. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  if (showForgotPassword) {
    return <ForgotPassword onBack={() => setShowForgotPassword(false)} />;
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <Input
        id="email"
        label="Email ou Documento"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isLoading}
      />
      <Input
        id="password"
        label="Senha"
        type="password"
        name="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={isLoading}
      />
      <div className="flex items-center justify-end">
        <div className="text-sm">
          <button
            type="button"
            onClick={() => setShowForgotPassword(true)}
            className="font-medium text-indigo-600 hover:text-indigo-500 disabled:opacity-50"
            disabled={isLoading}
          >
            Esqueceu sua senha?
          </button>
        </div>
      </div>
      <Button type="submit" disabled={isLoading}>
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Entrando...
          </span>
        ) : (
          'Entrar'
        )}
      </Button>
    </form>
  );
};

interface RegisterProps {
  onRegisterSuccess: () => void;
}

export const Register = ({ onRegisterSuccess }: RegisterProps) => {
  const [name, setName] = useState('');
  const [document, setDocument] = useState('');
  const [insurance, setInsurance] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const insuranceOptions = [
    { value: '', label: '-- Selecione uma opção --', disabled: true },
    { value: 'amil', label: 'Amil' },
    { value: 'bradesco', label: 'Bradesco Saúde' },
    { value: 'sulamerica', label: 'SulAmérica' },
    { value: 'unimed', label: 'Unimed' },
    { value: 'outro', label: 'Outro' },
    { value: 'nenhum', label: 'Nenhum' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast.error('As senhas não coincidem!');
      return;
    }

    if (password.length < 6) {
      toast.error('A senha deve ter no mínimo 6 caracteres');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const result = await register({
        name,
        cpf: document,
        medical_insurance: insurance,
        email,
        password
      });
      console.log('Cadastro bem-sucedido:', result);
      
      // Mostra mensagem do back-end ou mensagem padrão
      toast.success(result.message || 'Cadastro realizado com sucesso! 🎉');
      
      // Limpar formulário
      setName('');
      setDocument('');
      setInsurance('');
      setEmail('');
      setPassword('');
      setConfirmPassword('');
      
      // Aguarda 1.5s e redireciona para login
      setTimeout(() => {
        onRegisterSuccess();
      }, 1500);
    } catch (error: any) {
      console.error('Erro no cadastro:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Erro ao fazer cadastro. Tente novamente.';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <Input
        id="name"
        label="Nome Completo"
        type="text"
        name="name"
        autoComplete="name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={isLoading}
      />
      <Input
        id="document"
        label="Documento (CPF)"
        type="text"
        name="document"
        required
        value={document}
        onChange={(e) => setDocument(e.target.value)}
        disabled={isLoading}
      />
      <div>
        <label htmlFor="insurance" className="block text-sm font-medium text-gray-700">
          Convênio Médico
        </label>
        <div className="mt-1">
          <select
            id="insurance"
            name="insurance"
            value={insurance}
            onChange={(e) => setInsurance(e.target.value)}
            required
            disabled={isLoading}
            className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {insuranceOptions.map(option => (
              <option key={option.value} value={option.value} disabled={option.disabled}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Input
        id="email-register"
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isLoading}
      />
      <Input
        id="password-register"
        label="Senha"
        type="password"
        name="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        disabled={isLoading}
      />
      <Input
        id="confirm-password"
        label="Confirmar Senha"
        type="password"
        name="confirm-password"
        required
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        disabled={isLoading}
      />
      <div className="pt-2">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Cadastrando...
            </span>
          ) : (
            'Cadastrar'
          )}
        </Button>
      </div>
    </form>
  );
};

export const ForgotPassword = ({ onBack }: { onBack: () => void }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await resetPassword(email);
      toast.success('Email de recuperação enviado! Verifique sua caixa de entrada. 📧');
      setTimeout(() => onBack(), 1500); // Volta após mostrar o toast
    } catch (error: any) {
      console.error('Erro ao enviar email:', error);
      toast.error(error.message || 'Erro ao enviar email. Verifique o endereço.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div>
        <h3 className="text-lg font-medium text-gray-900">Recuperar Senha</h3>
        <p className="mt-2 text-sm text-gray-600">
          Digite seu email e enviaremos um link para redefinir sua senha.
        </p>
      </div>
      
      <Input
        id="email-forgot"
        label="Email"
        type="email"
        name="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isLoading}
      />
      
      <div className="flex gap-3">
        <Button type="button" onClick={onBack} disabled={isLoading}>
          Voltar
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Enviando...
            </span>
          ) : (
            'Enviar Email'
          )}
        </Button>
      </div>
    </form>
  );
};