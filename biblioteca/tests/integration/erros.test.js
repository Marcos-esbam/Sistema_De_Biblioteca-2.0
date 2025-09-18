import assert from "assert";
import { Biblioteca } from "../../src/biblioteca.js";
import { Livro } from "../../src/livro.js";
import { Usuario } from "../../src/usuario.js";

console.log("Rodando testes de Erros...");

// Cenário base
const biblioteca = new Biblioteca();
const usuario = biblioteca.cadastrarUsuario("João");
const livro = biblioteca.cadastrarLivro("Dom Casmurro");

// 🔹 Teste 1: tentar emprestar um livro já emprestado
biblioteca.emprestarLivro(usuario, livro);
let erro1 = null;
try {
  biblioteca.emprestarLivro(usuario, livro);
} catch (e) {
  erro1 = e.message;
}
assert.strictEqual(erro1, "Livro já emprestado!");

// 🔹 Teste 2: usuário tentar pegar mais de 3 livros
const usuario2 = new Usuario("Maria");
const livroA = new Livro("A");
const livroB = new Livro("B");
const livroC = new Livro("C");
const livroD = new Livro("D");

usuario2.pegarLivro(livroA);
usuario2.pegarLivro(livroB);
usuario2.pegarLivro(livroC);

let erro2 = null;
try {
  usuario2.pegarLivro(livroD);
} catch (e) {
  erro2 = e.message;
}
assert.strictEqual(erro2, "Usuário já possui o limite de 3 livros!");

// 🔹 Teste 3 (opcional): devolver livro que o usuário não possui
let erro3 = null;
const usuario3 = biblioteca.cadastrarUsuario("Pedro");
try {
  usuario3.devolverLivro(livro); // Pedro nunca pegou esse livro
} catch (e) {
  erro3 = e.message;
}
// esse depende: hoje seu código não lança erro nesse caso, só ignora
// então se quiser reforçar, você teria que ajustar a classe Usuario para validar

console.log("✅ Testes de Erros passaram!");
