const formFicha = document.getElementById('formFicha');
const listaFichas = document.getElementById('listaFichas');

let garagem = JSON.parse(localStorage.getItem('garagemFichas')) || [];

function salvarGaragem() {
  localStorage.setItem('garagemFichas', JSON.stringify(garagem));
}

function renderizarFichas() {
  listaFichas.innerHTML = '';

  if (garagem.length === 0) {
    listaFichas.innerHTML = '<p>Nenhum veículo ou projeto cadastrado na garagem ainda.</p>';
    return;
  }

  garagem.forEach((item, index) => {
    const card = document.createElement('div');
    card.classList.add('ficha-card');

    card.innerHTML = `
      <h3>${item.modelo} <small>(${item.categoria})</small></h3>
      <p><strong>Motor / Espec.:</strong> ${item.especificacao}</p>
      <p><strong>Manutenção:</strong> ${item.manutencao}</p>
      <small>Atualizado em: ${item.data}</small><br>
      <button class="btn-remover" onclick="removerFicha(${index})">Remover</button>
    `;

    listaFichas.appendChild(card);
  });
}

formFicha.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const modelo = document.getElementById('modelo').value.trim();
  const categoria = document.getElementById('categoria').value;
  const especificacao = document.getElementById('especificacao').value.trim();
  const manutencao = document.getElementById('manutencao').value.trim();

  if (!modelo || !especificacao || !manutencao) return;

  garagem.unshift({
    modelo,
    categoria,
    especificacao,
    manutencao,
    data: new Date().toLocaleDateString('pt-BR')
  });

  salvarGaragem();
  renderizarFichas();
  formFicha.reset();
});

window.removerFicha = function(index) {
  garagem.splice(index, 1);
  salvarGaragem();
  renderizarFichas();
};

async function buscarFipeBrasilAPI(codigoFipe) {
  const url = `https://brasilapi.com.br{codigoFipe}`;
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`Erro FIPE (${codigoFipe})`);

  const listaAnos = await resposta.json();
  return listaAnos
    .filter((item) => item.anoModelo !== 32000) // ignora "Zero KM" se preferir só anos usados
    .map((item) => ({
      ano: item.anoModelo,
      valor: Number(item.valor.replace("R$", "").replace(/\./g, "").replace(",", ".").trim()),
      referencia: item.mesReferencia
    }))
    .sort((a, b) => a.ano - b.ano); // ordena do ano mais antigo para o mais novo
};

renderizarFichas();

