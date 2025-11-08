// Importa o inicializador do app
import { initializeApp } from "firebase/app";
// Importa o serviço de AUTENTICAÇÃO
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// (As chaves que VOCÊ pegou. Estão corretas)
const firebaseConfig = {
  apiKey: "AIzaSyC4vAb31_yEOJdv4Q3LeXRnngZPCU-kxQY",
  authDomain: "myblackbot-d5698.firebaseapp.com",
  projectId: "myblackbot-d5698",
  storageBucket: "myblackbot-d5698.firebasestorage.app",
  messagingSenderId: "318434855819",
  appId: "1:318434855819:web:d05c295f8a4de5322cfd8e",
  measurementId: "G-T8KGW8DWNY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// EXPORTA o serviço de Autenticação (É ISSO QUE IMPORTA)
// Nossos outros arquivos (AuthContext, LoginPage) vão importar este 'auth'.
export const auth = getAuth(app);