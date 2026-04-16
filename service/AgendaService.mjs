import { Contato } from '../model/Contato.mjs';

const KEY = 'contatos';

/*
    ● getContatos(): Lê do localStorage e converte de JSON para Array. 
    ● saveContato(contato): Adiciona ao array e salva o JSON no localStorage. 
    ● deleteContato(id): Filtra o array e atualiza o storage
*/

export class AgendaService {
    getContatos() {
        const dados = localStorage.getItem(KEY);
        return dados ? JSON.parse(dados) : [];
    }

    saveContato(contato) {
        const erros = Contato.validar(contato);
        if (erros.length) throw new Error(erros.join(' | '));

        const lista = this.getContatos();
        const novo_contato = new Contato(contato);
        lista.push(novo_contato);
        localStorage.setItem(KEY, JSON.stringify(lista));

        return novo_contato;
    }

    deleteContato(id) {
        const lista = this.getContatos().filter(u => u.id !== id);
        localStorage.setItem(KEY, JSON.stringify(lista));
    }
}