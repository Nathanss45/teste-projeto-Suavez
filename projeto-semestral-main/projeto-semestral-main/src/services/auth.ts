import { sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "./firebase";
import api from "./api";
import { IRegisterData } from "../models/register.mode";


// LOGIN - Firebase Auth
export const login = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return userCredential.user;
  } catch (error: any) {
    // Traduzir erros do Firebase para mensagens amigáveis
    let errorMessage = 'Erro ao fazer login. Tente novamente.';
    
    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'Usuário não encontrado. Verifique o email.';
        break;
      case 'auth/wrong-password':
        errorMessage = 'Senha incorreta. Tente novamente.';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Email inválido.';
        break;
      case 'auth/user-disabled':
        errorMessage = 'Conta desabilitada. Entre em contato com o suporte.';
        break;
      case 'auth/too-many-requests':
        errorMessage = 'Muitas tentativas falhadas. Aguarde alguns minutos.';
        break;
      case 'auth/network-request-failed':
        errorMessage = 'Erro de conexão. Verifique sua internet.';
        break;
      case 'auth/invalid-credential':
        errorMessage = 'Email ou senha incorretos.';
        break;
      default:
        errorMessage = error.message || 'Erro ao fazer login.';
    }
    
    const customError = new Error(errorMessage);
    (customError as any).code = error.code;
    throw customError;
  }
};

// REGISTRO - Back-end
export const register = async (data: IRegisterData) => {
  try {
    const response = await api.post("/auth/sign-up", data);
    return response.data;
  } catch (error: any) {
    throw new Error(error.response?.data?.message || "Erro ao fazer cadastro");
  }
};

// LOGOUT - Firebase
export const logout = async () => {
  await signOut(auth);
};

export const resetPassword = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true, message: 'Email de recuperação enviado!' };
  } catch (error: any) {
    // Traduzir erros do Firebase
    let errorMessage = 'Erro ao enviar email.';
    
    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'Email não cadastrado.';
        break;
      case 'auth/invalid-email':
        errorMessage = 'Email inválido.';
        break;
      case 'auth/too-many-requests':
        errorMessage = 'Muitas tentativas. Aguarde alguns minutos.';
        break;
      default:
        errorMessage = error.message || 'Erro ao enviar email.';
    }
    
    throw new Error(errorMessage);
  }
};
