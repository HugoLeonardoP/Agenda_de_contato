import {
    renderTabela,
    salvarContato,
    excluirContato
} from './controller/AgendaController.mjs';

Object.assign(window, {
    renderTabela,
    salvarContato,
    excluirContato
});

document.addEventListener('DOMContentLoaded', renderTabela);