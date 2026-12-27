// ==========================================
// PARTE 1: UTILITÁRIOS, FOTOS & API FIPE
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
  return variacao.toFixed(1) + "%";
}

const cacheFotos = {};

async function buscarFotoVeiculo(nomeCompleto) {
  if (cacheFotos[nomeCompleto] !== undefined) return cacheFotos[nomeCompleto];

  const host = "https://wikipedia.org";
  const caminho = "/w/api.php";
  const query =
    "?action=query&generator=search&gsrsearch=" +
    encodeURIComponent(nomeCompleto) +
    "&gsrlimit=1&prop=pageimages&pithumbsize=800&format=json&origin=*";

  try {
    const res = await fetch(host + caminho + query);
    const data = await res.json();
    const pages = data.query?.pages;
    if (!pages) {
      cacheFotos[nomeCompleto] = "";
      return "";
    }
    const pageId = Object.keys(pages)[0];
    const urlFoto = pages[pageId]?.thumbnail?.source || "";
    cacheFotos[nomeCompleto] = urlFoto;
    return urlFoto;
  } catch {
    cacheFotos[nomeCompleto] = "";
    return "";
  }
}

const cacheFipe = {};

async function buscarFipeBrasilAPI(codigoFipe) {
  if (cacheFipe[codigoFipe]) return cacheFipe[codigoFipe];

    const baseFipe = "https://brasilapi.com.br";
  const rotaFipe = "/api/fipe/preco/v1/";
  const url = baseFipe + rotaFipe + codigoFipe;
  const resposta = await fetch(url);
  if (!resposta.ok) throw new Error("Erro FIPE");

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
// PARTE 2: COMPARADOR & CATÁLOGO
// ==========================================
const listaModelos = document.getElementById("listaModelos");
const buscaInput = document.getElementById("busca");
const filtroMarca = document.getElementById("filtroMarca");
const selectA = document.getElementById("selectCarroA");
const selectB = document.getElementById("selectCarroB");
const resultadoComparador = document.getElementById("resultadoComparador");

if (typeof CATALOGO_INICIAL !== "undefined" && typeof FOTOS_VEICULOS !== "undefined") {
  CATALOGO_INICIAL.forEach((carro) => {
    carro.fotos = carro.fotos || { exterior: "", interior: "" };
    if (!carro.fotos.exterior && FOTOS_VEICULOS[carro.id]) {
      carro.fotos.exterior = FOTOS_VEICULOS[carro.id];
    }
  });
}

function inicializarCatalogo() {
  if (typeof CATALOGO_INICIAL === "undefined") return;

  if (filtroMarca) {
    const marcas = [...new Set(CATALOGO_INICIAL.map((c) => c.marca))];
    marcas.forEach((m) => {
      filtroMarca.innerHTML += '<option value="' + m + '">' + m + '</option>';
    });
  }

  if (selectA && selectB) {
    CATALOGO_INICIAL.forEach((carro, index) => {
      const opt = '<option value="' + carro.id + '">' + carro.marca + ' ' + carro.modelo + ' (' + carro.ano + ')</option>';
      selectA.innerHTML += opt;
      selectB.innerHTML += opt;
      if (index === 1) selectB.value = carro.id;
    });
  }
}

async function renderizarComparador() {
  if (typeof CATALOGO_INICIAL === "undefined" || !selectA || !selectB || !resultadoComparador) return;

  const a = CATALOGO_INICIAL.find((c) => c.id === selectA.value);
  const b = CATALOGO_INICIAL.find((c) => c.id === selectB.value);
  if (!a || !b) return;

  for (const carro of [a, b]) {
    if (!carro.fotos.exterior) {
      carro.fotos.exterior = await buscarFotoVeiculo(carro.marca + " " + carro.modelo);
    }
    if (!carro.codigoFipe) continue;
    try {
      const historicoReal = await buscarFipeBrasilAPI(carro.codigoFipe);
      if (historicoReal.length > 0) {
        carro.historicoFipe = historicoReal;
        const doAno = historicoReal.find((h) => h.ano === carro.ano);
        carro.fipeAtual = doAno ? doAno.valor : historicoReal[historicoReal.length - 1].valor;
      }
    } catch {}
  }

  resultadoComparador.innerHTML = [a, b]
    .map((carro, idx) => {
      const rival = idx === 0 ? b : a;
      const imgHtml = carro.fotos.exterior
        ? '<img src="' + carro.fotos.exterior + '" alt="' + carro.modelo + '" class="comp-foto">'
        : "";
      const cPot = carro.potenciaCv > rival.potenciaCv ? "destaque-vencedor" : "";
      const cTor = carro.torqueKgfm > rival.torqueKgfm ? "destaque-vencedor" : "";
      const cAce = carro.zeroACem < rival.zeroACem ? "destaque-vencedor" : "";

      return (
        '<div class="comp-coluna">' +
        imgHtml +
        '<h3>' + carro.marca + ' ' + carro.modelo + '</h3>' +
        '<p class="fipe-valor">' + brl(carro.fipeAtual) + '</p>' +
        '<ul>' +
        '<li class="' + cPot + '"><strong>Potência:</strong> ' + carro.potenciaCv + ' cv</li>' +
        '<li class="' + cTor + '"><strong>Torque:</strong> ' + carro.torqueKgfm + ' kgfm</li>' +
        '<li class="' + cAce + '"><strong>0–100 km/h:</strong> ' + carro.zeroACem + 's</li>' +
        '<li><strong>Motor:</strong> ' + carro.motor + '</li>' +
        '<li><strong>Câmbio:</strong> ' + carro.cambio + '</li>' +
        '<li><strong>Desvalorização:</strong> ' + calcularDesvalorizacao(carro.historicoFipe) + '</li>' +
        '</ul></div>'
      );
    })
    .join("");
}

function renderizarCatalogo() {
  if (typeof CATALOGO_INICIAL === "undefined" || !listaModelos) return;

  const termo = buscaInput ? buscaInput.value.trim().toLowerCase() : "";
  const marca = filtroMarca ? filtroMarca.value : "Todas";

  const filtrados = CATALOGO_INICIAL.filter((c) => {
    const bateMarca = marca === "Todas" || c.marca === marca;
    const texto = (c.marca + " " + c.modelo + " " + c.motor).toLowerCase();
    return bateMarca && texto.includes(termo);
  });

  if (filtrados.length === 0) {
    listaModelos.innerHTML = "<p>Nenhum modelo encontrado no catálogo.</p>";
    return;
  }

  listaModelos.innerHTML = filtrados
    .map((carro) => {
      const maxValor = Math.max(...carro.historicoFipe.map((h) => h.valor));
      const barrasHtml = carro.historicoFipe
        .map((h) => {
          const altura = Math.round((h.valor / maxValor) * 100);
          return (
            '<div class="barra-ano" title="' + h.ano + ': ' + brl(h.valor) + '">' +
            '<div class="barra-fill" style="height:' + altura + '%"></div>' +
            '<span>' + h.ano + '</span></div>'
          );
        })
        .join("");

      const estiloFoto = carro.fotos.exterior ? "" : "display:none;";
      const botoesFoto = carro.fotos.interior
        ? '<div class="galeria-botoes">' +
          '<button type="button" class="btn-foto ativo" data-trocar="exterior">Exterior</button>' +
          '<button type="button" class="btn-foto" data-trocar="interior">Interior</button>' +
          '</div>'
        : "";

      return (
        '<article class="card" data-id="' + carro.id + '">' +
        '<div class="galeria-wrapper" style="' + estiloFoto + '">' +
        '<img src="' + carro.fotos.exterior + '" alt="' + carro.modelo + '" class="card-foto">' +
        botoesFoto +
        '</div>' +
        '<div class="card-corpo">' +
        '<span class="badge">' + carro.marca + ' • ' + carro.ano + '</span>' +
        '<h2>' + carro.modelo + '</h2>' +
        '<p class="fipe-valor">' + brl(carro.fipeAtual) + ' <small>(FIPE ' + carro.codigoFipe + ')</small></p>' +
        '<p><strong>Motor:</strong> ' + carro.motor + ' (' + carro.potenciaCv + ' cv)</p>' +
        '<p><strong>Desvalorização:</strong> ' + calcularDesvalorizacao(carro.historicoFipe) + '</p>' +
        '<div class="grafico-fipe">' + barrasHtml + '</div>' +
        '</div></article>'
      );
    })
    .join("");

  filtrados.forEach(async (carro) => {
    if (carro.fotos.exterior) return;
    const urlAuto = await buscarFotoVeiculo(carro.marca + " " + carro.modelo);
    if (!urlAuto) return;

    carro.fotos.exterior = urlAuto;
    const cardEl = listaModelos.querySelector('.card[data-id="' + carro.id + '"]');
    if (cardEl) {
      cardEl.querySelector(".card-foto").src = urlAuto;
      cardEl.querySelector(".galeria-wrapper").style.display = "";
    }
  });
}

if (listaModelos) {
  listaModelos.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-trocar]");
    if (!btn) return;
    const card = btn.closest(".card");
    const carro = CATALOGO_INICIAL.find((c) => c.id === card.dataset.id);
    if (!carro || !carro.fotos[btn.dataset.trocar]) return;

    card.querySelector(".card-foto").src = carro.fotos[btn.dataset.trocar];
    card.querySelectorAll(".btn-foto").forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
  });

  if (buscaInput) buscaInput.addEventListener("input", renderizarCatalogo);
  if (filtroMarca) filtroMarca.addEventListener("change", renderizarCatalogo);
  if (selectA) selectA.addEventListener("change", renderizarComparador);
  if (selectB) selectB.addEventListener("change", renderizarComparador);
}
// ==========================================
// PARTE 3: SUA GARAGEM & INICIALIZAÇÃO
// ==========================================
const formFicha = document.getElementById("formFicha");
const listaFichas = document.getElementById("listaFichas");

let garagem = JSON.parse(localStorage.getItem("garagemFichas")) || [];

function salvarGaragem() {
  localStorage.setItem("garagemFichas", JSON.stringify(garagem));
}

function renderizarFichas() {
  if (!listaFichas) return;
  listaFichas.innerHTML = "";

  if (garagem.length === 0) {
    listaFichas.innerHTML = "<p>Nenhum veículo ou projeto cadastrado na garagem ainda.</p>";
    return;
  }

  garagem.forEach((item, index) => {
    const card = document.createElement("div");
    card.classList.add("ficha-card");

    card.innerHTML =
      "<h3>" + item.modelo + " <small>(" + item.categoria + ")</small></h3>" +
      "<p><strong>Motor / Espec.:</strong> " + item.especificacao + "</p>" +
      "<p><strong>Manutenção:</strong> " + item.manutencao + "</p>" +
      "<small>Atualizado em: " + item.data + "</small><br>" +
      '<button class="btn-remover" onclick="removerFicha(' + index + ')">Remover</button>';

    listaFichas.appendChild(card);
  });
}

if (formFicha) {
  formFicha.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const modelo = document.getElementById("modelo").value.trim();
    const categoria = document.getElementById("categoria").value;
    const especificacao = document.getElementById("especificacao").value.trim();
    const manutencao = document.getElementById("manutencao").value.trim();

    if (!modelo || !especificacao || !manutencao) return;

    garagem.unshift({
      modelo,
      categoria,
      especificacao,
      manutencao,
      data: new Date().toLocaleDateString("pt-BR")
    });

    salvarGaragem();
    renderizarFichas();
    formFicha.reset();
  });
}

window.removerFicha = function (index) {
  garagem.splice(index, 1);
  salvarGaragem();
  renderizarFichas();
};

inicializarCatalogo();
renderizarComparador();
renderizarCatalogo();
renderizarFichas();

// === GERADOR TEMPORÁRIO DE FOTOS.JS (REMOVER DEPOIS) ===
(async function gerarTextoFotos() {
  if (typeof CATALOGO_INICIAL === "undefined") return;

  const painel = document.createElement("div");
  painel.style.cssText = "position:fixed;inset:10px;z-index:9999;background:#111;color:#0f0;padding:15px;border:2px solid #0ff;border-radius:8px;display:flex;flex-direction:column;gap:10px;";
  painel.innerHTML = `
    <strong>Buscando fotos dos 100 modelos...</strong>
    <textarea id="saidaFotosJs" style="flex:1;background:#000;color:#fff;font-family:monospace;font-size:12px;padding:8px;"></textarea>
    <button id="btnCopiarFotos" style="padding:12px;background:#0ff;color:#000;font-weight:bold;border:none;border-radius:6px;">Copiar Código</button>
  `;
  document.body.appendChild(painel);

  const area = document.getElementById("saidaFotosJs");
  const mapaFotos = {};

  for (let i = 0; i < CATALOGO_INICIAL.length; i++) {
    const carro = CATALOGO_INICIAL[i];
    area.value = `Processando ${i + 1} de ${CATALOGO_INICIAL.length}: ${carro.marca} ${carro.modelo}...`;

    let url = await buscarFotoVeiculo(`${carro.marca} ${carro.modelo}`);
    if (!url) {
      try {
        const resEn = await fetch(`https://wikipedia.org{encodeURIComponent(carro.marca + " " + carro.modelo)}&gsrlimit=1&prop=pageimages&pithumbsize=800&format=json&origin=*`);
        const dataEn = await resEn.json();
        const pagesEn = dataEn.query?.pages;
        if (pagesEn) {
          const idEn = Object.keys(pagesEn)[0];
          url = pagesEn[idEn]?.thumbnail?.source || "";
        }
      } catch {}
    }

    mapaFotos[carro.id] = url || "";
    await new Promise((r) => setTimeout(r, 120));
  }

  area.value = "const FOTOS_VEICULOS = " + JSON.stringify(mapaFotos, null, 2) + ";";
  painel.querySelector("strong").textContent = "Pronto! Clique em Copiar Código:";

  document.getElementById("btnCopiarFotos").onclick = () => {
    area.select();
    navigator.clipboard.writeText(area.value);
    alert("Copiado! Agora cole no arquivo fotos.js no GitHub.");
  };
})();


