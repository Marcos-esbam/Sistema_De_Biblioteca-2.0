import assert from "assert";
import { Biblioteca } from "../../src/biblioteca.js";

console.log("Rodando testes de Integração...");

const biblioteca = new Biblioteca();
const usuario = biblioteca.cadastrarUsuario("João");
const livro = biblioteca.cadastrarLivro("Dom Casmurro");

biblioteca.emprestarLivro(usuario, livro);
assert.strictEqual(usuario.livrosEmprestados.length, 1);
assert.strictEqual(livro.disponivel, false);

biblioteca.devolverLivro(usuario, livro);
assert.strictEqual(usuario.livrosEmprestados.length, 0);
assert.strictEqual(livro.disponivel, true);

console.log("✅ Testes de Integração da Biblioteca passaram!");
