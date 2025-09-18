import assert from "assert";
import { Usuario } from "../../src/usuario.js";
import { Livro } from "../../src/livro.js";

console.log("Rodando testes de Usuário...");

const usuario = new Usuario("Maria");
const livro1 = new Livro("A");
const livro2 = new Livro("B");
const livro3 = new Livro("C");
const livro4 = new Livro("D");

// pode pegar até 3 livros
usuario.pegarLivro(livro1);
usuario.pegarLivro(livro2);
usuario.pegarLivro(livro3);

assert.strictEqual(usuario.livrosEmprestados.length, 3);

// tentar pegar o 4º deve dar erro
let erro = null;
try {
  usuario.pegarLivro(livro4);
} catch (e) {
  erro = e.message;
}
assert.strictEqual(erro, "Usuário já possui o limite de 3 livros!");

usuario.devolverLivro(livro1);
assert.strictEqual(usuario.livrosEmprestados.length, 2);

console.log("✅ Testes de Usuário passaram!");
