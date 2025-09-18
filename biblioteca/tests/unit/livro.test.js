import assert from "assert";
import { Livro } from "../../src/livro.js";

console.log("Rodando testes de Livro...");

const livro = new Livro("1984");
assert.strictEqual(livro.disponivel, true);

livro.emprestar();
assert.strictEqual(livro.disponivel, false);

livro.devolver();
assert.strictEqual(livro.disponivel, true);

console.log("✅ Testes de Livro passaram!");