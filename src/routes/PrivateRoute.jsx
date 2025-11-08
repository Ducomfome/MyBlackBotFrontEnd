/*
 * Arquivo: /src/routes/PrivateRoute.jsx
 *
 * Este componente é o "Guarda" das nossas rotas.
 * Ele usa o hook 'useAuth' para verificar se o usuário está logado.
 */

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = () => {
  // Pegamos 'isLoggedIn' do nosso contexto
  const { isLoggedIn } = useAuth();

  // 'Outlet' é um componente do react-router-dom que "representa"
  // a rota filha que queremos renderizar (ex: <DashboardPage />).
  
  // Se estiver logado, renderiza a rota filha (Outlet).
  // Se NÃO, redireciona para a página de login.
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;