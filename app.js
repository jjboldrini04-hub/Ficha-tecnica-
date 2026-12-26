// ==========================================
// 1. UTILITÁRIOS & API FIPE
// ==========================================
const brl = (v) =>
  v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  });

function calcularDesvalorizacao(historico) {
  if (!historico || historico.length < 2) return "0%";
  const inicial = historico[0].valor;
  const atual = historico[historico.length - 1].valor;
  const variacao = ((atual - inicial) / inicial) * 100;
  return `${variacao.toFixed(1)}%`;
}

// URL corrigida e com cache em memória para respeitar o limite da BrasilAPI
const cacheFipe = {};

async function buscarFipeBrasilAPI(codigoFipe) {
  if (cacheFipe[codigoFipe]) return cacheFipe[codigoFipe];

const dominio = "https://brasilapi.com.br";
const rota = "/api/fipe/preco/v1/";
const url = dominio + rota + codigoFipe;

  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error(`Erro FIPE (${codigoFipe})`);

  const listaAnos = await resposta.json();
  const listaAnos = await resposta.json();
  const formatado = listaAnos
    .filter((item) => item.anoModelo !== 32000)
    .map((item) => ({
      ano: item.anoModelo,
      valor: Number(item.valor.replace("R$", "").replace(/\./g, "").replace(",", ".").trim()),
      referencia: item.mesReferencia
    }))
    .sort((a, b) => a.ano - b.ano);

  cacheFipe[codigoFipe] = formatado;
  return formatado;
}

// ==========================================
// 2. COMPARADOR & CATÁLOGO (Lê dados.js)
// ==========================================
const listaModelos = document.getElementById("listaModelos");
const buscaInput = document.getElementById("busca");
const filtroMarca = document.getElementById("filtroMarca");
const selectA = document.getElementById("selectCarroA");
const selectB = document.getElementById("selectCarroB");
const resultadoComparador = document.getElementById("resultadoComparador");

function inicializarCatalogo() {
  if (typeof CATALOGO_INICIAL === "undefined") return;

  const marcas = [...new Set(CATALOGO_INICIAL.map((c) => c.marca))];
  marcas.forEach((m) => {
    filtroMarca.innerHTML += `<option value="${m}">${m}</option>`;
  });

  CATALOGO_INICIAL.forEach((carro, index) => {
    const opt = `<option value="${carro.id}">${carro.marca} ${carro.modelo} (${carro.ano})</option>`;
    selectA.innerHTML += opt;
    selectB.innerHTML += opt;
    if (index === 1) selectB.value = carro.id;
  });
}

async function renderizarComparador() {
  if (typeof CATALOGO_INICIAL === "undefined") return;

  const a = CATALOGO_INICIAL.find((c) => c.id === selectA.value);
  const b = CATALOGO_INICIAL.find((c) => c.id === selectB.value);
  if (!a || !b) return;

  // Atualiza FIPE ao vivo apenas dos 2 modelos em comparação
  for (const carro of [a, b]) {
    if (!carro.codigoFipe) continue;
    try {
      const historicoReal = await buscarFipeBrasilAPI(carro.codigoFipe);
      if (historicoReal.length > 0) {
        carro.historicoFipe = historicoReal;
        const doAno = historicoReal.find((h) => h.ano === carro.ano);
        carro.fipeAtual = doAno ? doAno.valor : historicoReal[historicoReal.length - 1].valor;
      }
    } catch {
      // Mantém os valores do dados.js se a API falhar
    }
  }

  const destaque = (condicao) => (condicao ? "destaque-vencedor" : "");

  resultadoComparador.innerHTML = [a, b]
    .map((carro, idx) => {
      const rival = idx === 0 ? b : a;
      return `
        <div class="comp-coluna">
          <img src="${carro.fotos.exterior}" alt="${carro.modelo}" class="comp-foto">
          <h3>${carro.marca} ${carro.modelo}</h3>
          <p class="fipe-valor">${brl(carro.fipeAtual)}</p>
          <ul>
            <li class="${destaque(carro.potenciaCv > rival.potenciaCv)}"><strong>Potência:</strong> ${carro.potenciaCv} cv</li>
            <li class="${destaque(carro.torqueKgfm > rival.torqueKgfm)}"><strong>Torque:</strong> ${carro.torqueKgfm} kgfm</li>
            <li class="${destaque(carro.zeroACem < rival.zeroACem)}"><strong>0–100 km/h:</strong> ${carro.zeroACem}s</li>
            <li><strong>Motor:</strong> ${carro.motor}</li>
            <li><strong>Câmbio:</strong> ${carro.cambio}</li>
            <li><strong>Desvalorização:</strong> ${calcularDesvalorizacao(carro.historicoFipe)}</li>
          </ul>
        </div>
      `;
    })
    .join("");
}

function renderizarCatalogo() {
  if (typeof CATALOGO_INICIAL === "undefined") return;

  const termo = buscaInput.value.trim().toLowerCase();
  const marca = filtroMarca.value;

  const filtrados = CATALOGO_INICIAL.filter((c) => {
    const bateMarca = marca === "Todas" || c.marca === marca;
    const texto = `${c.marca} ${c.modelo} ${c.motor}`.toLowerCase();
    return bateMarca && texto.includes(termo);
  });

  if (filtrados.length === 0) {
    listaModelos.innerHTML = `<p>Nenhum modelo encontrado no catálogo.</p>`;
    return;
  }

  listaModelos.innerHTML = filtrados
    .map((carro) => {
      const maxValor = Math.max(...carro.historicoFipe.map((h) => h.valor));
      const barrasHtml = carro.historicoFipe
        .map((h) => {
          const altura = Math.round((h.valor / maxValor) * 100);
          return `
            <div class="barra-ano" title="${h.ano}: ${brl(h.valor)}">
              <div class="barra-fill" style="height:${altura}%"></div>
              <span>${h.ano}</span>
            </div>
          `;
        })
        .join("");

      return `
        <article class="card" data-id="${carro.id}">
          <div class="galeria-wrapper">
            <img src="${carro.fotos.exterior}" alt="${carro.modelo}" class="card-foto">
            <div class="galeria-botoes">
              <button type="button" class="btn-foto ativo" data-trocar="exterior">Exterior</button>
              <button type="button" class="btn-foto" data-trocar="interior">Interior</button>
            </div>
          </div>

          <div class="card-corpo">
            <span class="badge">${carro.marca} • ${carro.ano}</span>
            <h2>${carro.modelo}</h2>
            <p class="fipe-valor">${brl(carro.fipeAtual)} <small>(FIPE ${carro.codigoFipe})</small></p>
            <p><strong>Motor:</strong> ${carro.motor} (${carro.potenciaCv} cv)</p>
            <p><strong>Desvalorização:</strong> ${calcularDesvalorizacao(carro.historicoFipe)}</p>

            <div class="grafico-fipe" aria-label="Histórico FIPE ano a ano">
              ${barrasHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

if (listaModelos) {
  listaModelos.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-trocar]");
    if (!btn) return;
    const card = btn.closest(".card");
    const carro = CATALOGO_INICIAL.find((c) => c.id === card.dataset.id);
    if (!carro) return;

    card.querySelector(".card-foto").src = carro.fotos[btn.dataset.trocar];
    card.querySelectorAll(".btn-foto").forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
  });

  buscaInput.addEventListener("input", renderizarCatalogo);
  filtroMarca.addEventListener("change", renderizarCatalogo);
  selectA.addEventListener("change", renderizarComparador);
  selectB.addEventListener("change", renderizarComparador);
}

// ==========================================
// 3. SUA GARAGEM & MANUTENÇÃO (Seu código original)
// ==========================================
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

// ==========================================
// 4. INICIALIZAÇÃO
// ==========================================
inicializarCatalogo();
renderizarComparador();
renderizarCatalogo();
renderizarFichas();


