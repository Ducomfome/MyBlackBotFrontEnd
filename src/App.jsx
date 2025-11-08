/*
 * Arquivo: /src/App.jsx
 * Agora ele importa o AuthProvider e envolve as rotas.
*/
import AppRoutes from './routes/AppRoutes';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;