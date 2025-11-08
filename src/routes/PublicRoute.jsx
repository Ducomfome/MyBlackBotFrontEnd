/*
 * Arquivo: /src/routes/PublicRoute.jsx
 *
 * Este é o "Guarda" oposto, para páginas como Login.
 * Se o usuário já está logado, ele é redirecionado para o Dashboard.
 */

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PublicRoute = () => {
  const { isLoggedIn } = useAuth();

  // Se estiver logado, redireciona para o Dashboard ('/').
  // Se NÃO, deixa ele ver a página (ex: Login).
  return isLoggedIn ? <Navigate to="/" replace /> : <Outlet />;
};

export default PublicRoute;