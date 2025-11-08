/*
 * Arquivo: /src/context/AuthContext.jsx
 *
 * Este é o cérebro da autenticação. Ele usa a Context API do React
 * para "prover" as informações do usuário logado para toda a aplicação.
 */

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../services/firebase'; // Nossa config do Firebase

// 1. Criamos o Contexto
const AuthContext = createContext(null);

// 2. Criamos o "Provedor" (o componente que vai envolver nossa App)
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // O objeto do usuário do Firebase
  const [idToken, setIdToken] = useState(null); // O Token JWT para nosso Backend
  const [isLoading, setIsLoading] = useState(true); // Começa true, pois estamos verificando o login

  // 3. O "Ouvinte" do Firebase
  useEffect(() => {
    // Esta função é mágica: ela roda quando o app carrega E
    // toda vez que o usuário loga ou desloga.
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // --- Usuário está LOGADO ---
        const token = await firebaseUser.getIdToken();
        setUser(firebaseUser);
        setIdToken(token);
      } else {
        // --- Usuário está DESLOGADO ---
        setUser(null);
        setIdToken(null);
      }
      
      // 4. Já verificamos, podemos parar de "carregar"
      setIsLoading(false);
    });

    // Função de limpeza: Roda quando o componente "morre"
    return () => unsubscribe();
  }, []); // O array vazio [] garante que isso rode SÓ UMA VEZ (no mount)

  // 5. Função de Logout
  const logout = () => {
    // O signOut() do Firebase vai automaticamente
    // acionar o "onAuthStateChanged" lá de cima,
    // que vai setar o usuário para 'null'.
    signOut(auth);
  };

  // 6. O "valor" que vamos compartilhar com a App
  // Usamos 'useMemo' para otimizar e não recalcular a cada render
  const contextValue = useMemo(
    () => ({
      user,         // O objeto { uid, email, displayName, ... }
      idToken,      // O token para enviar à nossa API
      isLoggedIn: !!user, // Um booleano prático: true se 'user' não for null
      isLoading,    // true enquanto o Firebase verifica o login
      logout,       // A função para deslogar
    }),
    [user, idToken, isLoading]
  );

  // 7. Tela de Carregamento
  // Se o Firebase ainda está verificando, mostramos um loading
  // em vez de renderizar a App. Isso evita "piscar" a tela de login.
  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100vh',
        backgroundColor: 'var(--color-bg-base)',
        color: 'var(--color-text-secondary)',
        fontSize: '1.2rem'
      }}>
        Carregando MyBlackBot...
      </div>
    );
  }

  // 8. Se não está carregando, renderiza a App
  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// 9. O "Hook" customizado
// É o que nossos componentes vão usar para pegar as informações.
// Ex: const { user, isLoggedIn } = useAuth();
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};