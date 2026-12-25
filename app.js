// Seleção dos elementos do DOM
const formFicha = document.getElementById('formFicha');
const listaFichas = document.getElementById('listaFichas');

// Carrega as fichas salvas no localStorage ou inicia um array vazio
let fichas = JSON.parse(localStorage.getItem('fichasTecnicas')) || [];

// Função para salvar no localStorage
function salvarNoStorage() {
  localStorage.setItem('fichasTecnicas', JSON.stringify(fichas));
}

// Função para renderizar as fichas na tela
function renderizarFichas() {
  if (!listaFichas) return;
  
  listaFichas.innerHTML = '';

  if (fichas.length === 0) {
    listaFichas.innerHTML = '<p class="vazio">Nenhuma ficha técnica cadastrada ainda.</p>';
    return;
  }

  fichas.forEach((ficha, index) => {
    const card = document.createElement('div');
    card.classList.add('card-ficha');

    card.innerHTML = `
      <div class="card-header">
        <h3>${ficha.titulo}</h3>
        <span class="badge">${ficha.categoria}</span>
      </div>
      <p class="descricao">${ficha.descricao}</p>
      <div class="card-footer">
        <small>Data: ${ficha.data}</small>
        <button class="btn-remover" onclick="removerFicha(${index})">Excluir</button>
      </div>
    `;

    listaFichas.appendChild(card);
  });
}

// Evento de envio do formulário
if (formFicha) {
  formFicha.addEventListener('submit', (evento) => {
    evento.preventDefault(); // Evita que a página recarregue

    // Captura os valores dos inputs (ajuste os IDs conforme o seu index.html)
    const titulo = document.getElementById('titulo').value.trim();
    const categoria = document.getElementById('categoria').value.trim();
    const descricao = document.getElementById('descricao').value.trim();

    if (!titulo || !descricao) return;

    const novaFicha = {
      titulo,
      categoria: categoria || 'Geral',
      descricao,
      data: new Date().toLocaleDateString('pt-BR')
    };

    fichas.unshift(novaFicha); // Adiciona no topo da lista
    salvarNoStorage();
    renderizarFichas();
    formFicha.reset(); // Limpa os campos do formulário
  });
}

// Função global para remover uma ficha
window.removerFicha = function(index) {
  fichas.splice(index, 1);
  salvarNoStorage();
  renderizarFichas();
};

// Inicializa a renderização ao abrir a página
renderizarFichas();

