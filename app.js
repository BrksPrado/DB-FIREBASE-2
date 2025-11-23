// Importação do Firebase
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, orderBy } from "firebase/firestore";

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBlqxOD3Fhi3v9-hrHeMaRKiuSnCcNV16Q",
  authDomain: "db-cloud-unifio.firebaseapp.com",
  projectId: "db-cloud-unifio",
  storageBucket: "db-cloud-unifio.firebasestorage.app",
  messagingSenderId: "221515938294",
  appId: "1:221515938294:web:ffb3d3225119dd07552fd7",
  measurementId: "G-1BTY60MW4Z"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// CREATE
async function adicionarAluno() {
  const docRef = await addDoc(collection(db, "alunos"), {
    nome: "Gustavo Prado",
    curso: "Engenharia de Software",
    nota: 5.5,
    aprovado: false
  });
  console.log("Aluno cadastrado: ", docRef.id);
  return docRef.id;
}

// READ
async function listarAlunos() {
  const alunosRef = collection(db, "alunos");
  const q = query(alunosRef, orderBy("nome"));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    console.log("Nenhum aluno encontrado.");
    return;
  }

  querySnapshot.forEach((docSnap) => {
    const data = docSnap.data();
    console.log("-----------------------------------------------------------");
    console.log(`ID: ${docSnap.id}`);
    console.log(`Nome: ${data.nome}`);
    console.log(`Curso: ${data.curso}`);
    console.log(`Nota: ${data.nota}`);
    console.log(`Aprovado: ${data.aprovado}`);
  });
}

// UPDATE
async function atualizarAluno(id) {
  const alunoRef = doc(db, "alunos", id);
  await updateDoc(alunoRef, { 
    nota: 10.0,
    aprovado: true,
    curso: "Engenharia de Software",
    nome: "Gustavo Prado de Oliveira"
  });
  console.log("Aluno atualizado: ", id);
}

// DELETE
async function excluirAluno(id) {
  await deleteDoc(doc(db, "alunos", id));
  console.log("Aluno excluído: ", id);
}

(async () => {
  console.log("-----------------------------------------------------------");
  console.log("===================== CADASTRANDO ALUNO ===================");
  console.log("-----------------------------------------------------------");
  const idAluno = await adicionarAluno();                   // inserir e guardar o ID
  await listarAlunos();                                     // listar alunos existentes + adicionados

  console.log("-----------------------------------------------------------");
  console.log("=================== ATUALIZANDO ALUNO ====================");
  console.log("-----------------------------------------------------------");
  await atualizarAluno(idAluno);                           // atualizar usando o ID retornado
  await listarAlunos();                                    // listar alunos atualizados

  console.log("-----------------------------------------------------------");
  console.log("=================== EXCLUINDO ALUNO ======================");
  console.log("-----------------------------------------------------------");
  await excluirAluno(idAluno);                             // excluir usando o mesmo ID
  await listarAlunos();                                    // listar todos os alunos

  process.exit(0);
})();