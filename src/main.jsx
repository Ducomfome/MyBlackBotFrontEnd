/*
 * Arquivo: /src/main.jsx
 *
 * Código original, restaurado.
*/
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// 1. Importa o App (componente principal)
import App from './App.jsx';

// 2. Importa nossos estilos globais
import './assets/styles/global.scss';

// 3. Renderiza a aplicação
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 4. Envolve o App no Roteador */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);