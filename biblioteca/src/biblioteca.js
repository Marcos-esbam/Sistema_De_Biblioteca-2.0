import { Livro } from "./livro.js";
import { Usuario } from "./usuario.js";

// Na classe Biblioteca é gerenciado os livros e usuários
export class Biblioteca {
  constructor() {
    this.usuarios = []; // Lista de usuários cadastrados
    this.livros = [];   // Lista de livros cadastrados
  }

  // A cada cadastra um novo livro e adiciona na lista da biblioteca
  cadastrarLivro(titulo) {
    const livro = new Livro(titulo);
    this.livros.push(livro);
    return livro;
  }

  // Faz os cadastra um novo usuário
  cadastrarUsuario(nome) {
    // Verifica se já existe um usuário com exatamente o mesmo nome
    if (this.usuarios.find(u => u.nome === nome)) {
      throw new Error("Usuário já cadastrado!");
    }
    // Se não existir, cria e adiciona na lista de usuarios
    const usuario = new Usuario(nome);
    this.usuarios.push(usuario);
    return usuario;
  }

  // Faz a busca um usuário pelo nome, se nao achar retorna null
  buscarUsuario(nome) {
    return this.usuarios.find(u => u.nome === nome) || null;
  }

  // Aqui faz o retorna a lista completa de usuários cadastrados
  listarUsuarios() {
    return this.usuarios;
  }

  // Aqui faz o empresta um livro para um usuário
  emprestarLivro(usuario, livro) {
    usuario.pegarLivro(livro);
  }

  // Agora ele está recebendo a devolução de um livro por um usuário
  devolverLivro(usuario, livro) {
    usuario.devolverLivro(livro);
  }
}
