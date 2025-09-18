import assert from "assert";
import { Biblioteca } from "../../src/biblioteca.js";

console.log("Rodando Teste End-to-End...");

const biblioteca = new Biblioteca();

// fluxo completo: cadastrar -> emprestar -> devolver
const usuario = biblioteca.cadastrarUsuario("Ana");
const livro = biblioteca.cadastrarLivro("Memórias Póstumas");

biblioteca.emprestarLivro(usuario, livro);
assert.strictEqual(usuario.livrosEmprestados.includes(livro), true);
assert.strictEqual(livro.disponivel, false);

biblioteca.devolverLivro(usuario, livro);
assert.strictEqual(usuario.livrosEmprestados.length, 0);
assert.strictEqual(livro.disponivel, true);

console.log("✅ Teste End-to-End passou com sucesso!");
