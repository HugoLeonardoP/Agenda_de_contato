import { AgendaService } from "../service/AgendaService.mjs";

const svc = new AgendaService();

export function renderTabela(){
    const tbody = document.getElementById('tbl-contatos');
    const lista = svc.getContatos();

  tbody.innerHTML = lista.length === 0
    ? `<tr><td colspan="4" class="text-center text-muted">Nenhum contato cadastrado.</td></tr>`
    : lista.map(u => `
      <tr>
        <td>${u.nome}</td>
        <td>${u.telefone}</td>
        <td>
          <button class="btn btn-sm btn-outline-danger" onclick="excluirContato('${u.id}')">Excluir</button>
        </td>
      </tr>
    `).join('');
}

export function salvarContato(form){
    const dados = Object.fromEntries(new FormData(form));

    try{
        const id = form.dataset.editId;
        svc.saveContato(dados);
        form.reset();
        delete form.dataset.editId;
        renderTabela();
        mostrarAlerta('Contato salvo com sucesso!', 'success');

    } catch(e) {
        mostrarAlerta(e.message, 'danger');
    }
}

export function excluirContato(id){
    if(!confirm('Confirma a exclusão?')) return;
    svc.deleteContato(id);
    renderTabela();
}

function mostrarAlerta(msg, tipo){
    const div = document.getElementById('alerta');
    div.className = `alert alert-${tipo}`;
    div.textContent = msg;
    div.classList.remove('d-none');
    setTimeout(() => div.classList.add('d-none'), 3000);
}