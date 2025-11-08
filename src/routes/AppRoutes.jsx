/*
 * Arquivo: /src/routes/AppRoutes.jsx
 *
 * VERSÃO DE TESTE: Estamos ignorando o PrivateRoute e o AuthContext
 * para ver se a página de login renderiza sozinha.
 */

import { Routes, Route } from 'react-router-dom';

// Importa a página de login
import LoginPage from '../features/auth/pages/LoginPage';

function AppRoutes() {
  return (
    <Routes>
      {/* Por enquanto, estamos forçando a rota /login a
        renderizar, sem nenhum "guarda" (PublicRoute)
      */}
      <Route path="/login" element={<LoginPage />} />

      {/* E estamos forçando a rota / (raiz) a também
        renderizar o LoginPage, só para teste.
      */}
      <Route path="/" element={<LoginPage />} />
    </Routes>
  );
}

export default AppRoutes;