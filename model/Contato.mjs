export class Contato {
  constructor({ id = null, nome, telefone}) {
    this.id = id ?? crypto.randomUUID();
    this.nome = nome;
    this.telefone = telefone;
    this.criadoEm = new Date().toISOString();
  }

  static validar(dados) {
    const erros = [];

    if (!dados.nome?.trim()) erros.push('Nome é obrigatório');
    if (!dados.telefone?.trim()) erros.push('Telefone é obrigatório');
    
    return erros;
  }
}