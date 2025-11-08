/*
 * Arquivo: /src/features/auth/pages/LoginPage.jsx
 *
 * VERSÃO CORRIGIDA E COMPLETA
*/
import React, { useCallback, useEffect, useState } from 'react'; // Imports juntos
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { auth } from '../../../services/firebase';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';

// 1. Importa o componente de Partículas
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; // Importa o motor "slim"

import './LoginPage.scss';

// 2. Configuração das partículas (sem mudanças)
const particlesOptions = {
  background: {
    color: { value: "var(--color-bg-base)" },
  },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" },
    },
    modes: {
      repulse: { distance: 100, duration: 0.4 },
    },
  },
  particles: {
    color: { value: "var(--color-primary)" },
    links: {
      color: "var(--color-primary)",
      distance: 150,
      enable: true,
      opacity: 0.2,
      width: 1,
    },
    collisions: { enable: true },
    move: {
      direction: "none",
      enable: true,
      outModes: { default: "bounce" },
      random: false,
      speed: 1,
      straight: false,
    },
    number: {
      density: { enable: true },
      value: 80,
    },
    opacity: { value: 0.2 },
    shape: { type: "circle" },
    size: { value: { min: 1, max: 3 } },
  },
  detectRetina: true,
};


const LoginPage = () => {
  const navigate = useNavigate();
  const [init, setInit] = useState(false);

  // 3. Inicializa o motor de partículas
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    }).catch((e) => {
      // ADICIONAMOS UM CATCH PARA VER O ERRO
      console.error("Erro ao iniciar partículas:", e);
      setInit(true); // Mesmo se falhar, tentamos renderizar a página
    });
  }, []);

  // 4. ✅ AQUI ESTÁ O CÓDIGO QUE FALTAVA
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log("Usuário logado:", user.displayName);

      // TODO: Enviar o token para o Backend

      // Redireciona para o Dashboard
      navigate('/');

    } catch (error) {
      console.error("Erro no login com Google:", error);
    }
  };

  // 5. O "Porteiro" (Linha 101 original)
  if (!init) {
    return null; // Continua aqui, vai esperar o init ficar true
  }

  return (
    // 6. O 'login-container' agora é só um wrapper
    <div className="login-container">
      
      {/* 7. O COMPONENTE DE PARTÍCULAS (fica no fundo) */}
      <Particles
        id="tsparticles"
        options={particlesOptions}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0 // Coloca atrás de tudo
        }}
      />

      {/* 8. A caixa de login (precisa de z-index para ficar na FRENTE) */}
      <div className="login-box" style={{ zIndex: 1 }}>
        <h1>MyBlackBot</h1>
        <p>Gerencie seus grupos pagos no Telegram.</p>
        
        <button className="google-login-button" onClick={handleGoogleLogin}>
          <FcGoogle size={24} />
          <span>Entrar com Google</span>
        </button>
      </div>
    </div>
  );
};

export default LoginPage;