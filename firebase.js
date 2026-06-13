/**
 * ============================================================
 * ACHEI - Firebase Configuration (v8 namespaced SDK)
 * ============================================================
 * Usa a SDK namespaced do Firebase (v8.10.1) carregada via
 * script tags no HTML, sem necessidade de import/export.
 * ============================================================
 */

// ============================================================
// CONFIGURAÇÃO FIREBASE
// ============================================================

const firebaseConfig = {
  apiKey: "AIzaSyD5MoZGUE2mtQ0siHURSbom5JdbDCOQZv4",
  authDomain: "achei-54b4c.firebaseapp.com",
  projectId: "achei-54b4c",
  storageBucket: "achei-54b4c.firebasestorage.app",
  messagingSenderId: "767597085828",
  appId: "1:767597085828:web:ea56a790111a5d5d83eed1",
  measurementId: "G-QYQ8DRW88C"
};

// ============================================================
// INICIALIZAÇÃO
// ============================================================

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ============================================================
// SALVAR PROFISSIONAL
// ============================================================

async function salvarProfissional(data) {

  const camposObrigatorios = [
    'nome',
    'whatsapp',
    'cidade',
    'profissao'
  ];

  for (const campo of camposObrigatorios) {
    if (!data[campo] || data[campo].trim() === '') {
      throw new Error(`O campo ${campo} é obrigatório.`);
    }
  }

  const profissional = {
    nome: data.nome.trim(),
    whatsapp: data.whatsapp.trim(),
    cidade: data.cidade.trim(),
    profissao: data.profissao.trim(),
    dataCadastro: firebase.firestore.FieldValue.serverTimestamp(),
    origem: 'landing_page'
  };

  return await db.collection("profissionais_fundadores").add(profissional);
}

// ============================================================
// VERIFICAR WHATSAPP
// ============================================================

async function verificarWhatsappExistente(whatsapp) {

  const snapshot = await db
    .collection("profissionais_fundadores")
    .where("whatsapp", "==", whatsapp.trim())
    .get();

  return !snapshot.empty;
}

// ============================================================
// CONTAR PROFISSIONAIS
// ============================================================

async function contarProfissionais() {

  const snapshot = await db
    .collection("profissionais_fundadores")
    .get();

  return snapshot.size;
}

// ============================================================
// EXPOSIÇÃO GLOBAL - Disponibiliza funções para o app.js
// ============================================================

window.salvarProfissional = salvarProfissional;
window.verificarWhatsappExistente = verificarWhatsappExistente;
window.contarProfissionais = contarProfissionais;

console.log('%c🔥 Firebase conectado com sucesso!', 'color: #FF6B35; font-weight: bold;');
console.log('%c� SDK namespaced v8.10.1', 'color: #0A0A23; font-size: 12px;');