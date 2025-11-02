import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc, onSnapshot } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBi0szI7s0CQUMcrCncEknwDqzHYpnbZPo",
  authDomain: "projeto-teste-01-848f1.firebaseapp.com",
  projectId: "projeto-teste-01-848f1",
  storageBucket: "projeto-teste-01-848f1.firebasestorage.app",
  messagingSenderId: "985109116085",
  appId: "1:985109116085:web:a883236a13ab6a2a32fafc"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Elementos da página
const mensagensDiv = document.getElementById('mensagens');
const texto = document.getElementById('texto');
const enviar = document.getElementById('enviar');

// Enviar mensagem
enviar.onclick = async () => {
  if (texto.value.trim() !== "") {
    await addDoc(collection(db, "mensagens"), {
      texto: texto.value,
      data: new Date()
    });
    texto.value = "";
  }
};

// Mostrar mensagens em tempo real
onSnapshot(collection(db, "mensagens"), (snapshot) => {
  mensagensDiv.innerHTML = "";
  snapshot.docs.forEach(doc => {
    const msg = document.createElement("p");
    msg.textContent = doc.data().texto;
    mensagensDiv.appendChild(msg);
  });
});
