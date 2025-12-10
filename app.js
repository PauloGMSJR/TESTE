const selectTipo = document.getElementById('tipoContrato');
const parte1Nome = document.getElementById('parte1Nome');
const parte1Documento = document.getElementById('parte1Documento');
const parte2Nome = document.getElementById('parte2Nome');
const parte2Documento = document.getElementById('parte2Documento');
const listaClausulas = document.getElementById('listaClausulas');
const textoPrevio = document.getElementById('textoPrevio');
const tituloPrevio = document.getElementById('tituloPrevio');
const etiquetaContrato = document.getElementById('etiquetaContrato');
const exportarBotao = document.getElementById('exportarBotao');
const tooltip = document.getElementById('tooltip');

const clausulas = [
  {
    id: 'multa',
    label: 'Incluir cláusula de multa por rescisão',
    texto: 'Cláusula – Multa por rescisão: Em caso de rescisão imotivada, a parte que der causa arcará com multa correspondente a 20% do valor total.',
    descricao: 'Prevê uma penalidade financeira caso uma das partes encerre o contrato antes do prazo combinado.'
  },
  {
    id: 'reajuste',
    label: 'Incluir cláusula de reajuste anual (IPCA)',
    texto: 'Cláusula – Reajuste anual: O valor pactuado será reajustado anualmente pelo índice IPCA divulgado pelo IBGE.',
    descricao: 'Atualiza os valores do contrato uma vez por ano conforme o IPCA, evitando defasagem econômica.'
  },
  {
    id: 'confidencialidade',
    label: 'Incluir cláusula de confidencialidade',
    texto: 'Cláusula – Confidencialidade: As partes comprometem-se a manter sigilo sobre informações, documentos e dados acessados durante a vigência deste contrato.',
    descricao: 'Garante que informações sensíveis compartilhadas não sejam divulgadas a terceiros sem autorização.'
  }
];

const estado = {
  tipoContrato: selectTipo.value,
  parte1Nome: '',
  parte1Documento: '',
  parte2Nome: '',
  parte2Documento: '',
  clausulasSelecionadas: new Set()
};

function montarListaClausulas() {
  clausulas.forEach((clausula) => {
    const item = document.createElement('li');
    item.className = 'item-clausula';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = clausula.id;
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        estado.clausulasSelecionadas.add(clausula.id);
      } else {
        estado.clausulasSelecionadas.delete(clausula.id);
      }
      atualizarPrevio();
    });

    const texto = document.createElement('div');
    texto.className = 'item-texto';
    texto.textContent = clausula.label;

    const ajuda = document.createElement('button');
    ajuda.className = 'botao-ajuda';
    ajuda.type = 'button';
    ajuda.textContent = '?';
    ajuda.addEventListener('click', (event) => mostrarTooltip(event, clausula.descricao));

    item.appendChild(checkbox);
    item.appendChild(texto);
    item.appendChild(ajuda);
    listaClausulas.appendChild(item);
  });
}

function montarTexto() {
  const tipo = estado.tipoContrato || 'Contrato';
  const parte1 = estado.parte1Nome || 'Parte 1';
  const doc1 = estado.parte1Documento || 'CPF/CNPJ';
  const parte2 = estado.parte2Nome || 'Parte 2';
  const doc2 = estado.parte2Documento || 'CPF/CNPJ';

  const linhas = [
    `CONTRATO DE ${tipo.toUpperCase()}`,
    '',
    `Contratante: ${parte1}, CPF/CNPJ ${doc1}.`,
    `Contratado(a): ${parte2}, CPF/CNPJ ${doc2}.`,
    '',
    'Cláusula 1 – Objeto: Descreve o objetivo principal do contrato.',
    'Cláusula 2 – Prazo: Define a vigência e eventuais renovações.',
    'Cláusula 3 – Obrigações: Detalha deveres e responsabilidades de cada parte.',
  ];

  clausulas.forEach((clausula) => {
    if (estado.clausulasSelecionadas.has(clausula.id)) {
      linhas.push(clausula.texto);
    }
  });

  linhas.push('', 'E, por estarem de acordo, assinam o presente.');
  return linhas.join('\n');
}

function atualizarPrevio() {
  estado.tipoContrato = selectTipo.value;
  estado.parte1Nome = parte1Nome.value.trim();
  estado.parte1Documento = parte1Documento.value.trim();
  estado.parte2Nome = parte2Nome.value.trim();
  estado.parte2Documento = parte2Documento.value.trim();

  tituloPrevio.textContent = `CONTRATO DE ${estado.tipoContrato.toUpperCase()}`;
  etiquetaContrato.textContent = 'Atualizando...';
  textoPrevio.textContent = montarTexto();
  etiquetaContrato.textContent = 'Rascunho atualizado';
}

function mostrarTooltip(event, texto) {
  tooltip.textContent = texto;
  const { left, top } = event.target.getBoundingClientRect();
  tooltip.style.left = `${left + window.scrollX + 14}px`;
  tooltip.style.top = `${top + window.scrollY}px`;
  tooltip.classList.add('visivel');
  setTimeout(() => tooltip.classList.remove('visivel'), 2800);
}

[selectTipo, parte1Nome, parte1Documento, parte2Nome, parte2Documento].forEach((campo) => {
  campo.addEventListener('input', atualizarPrevio);
  campo.addEventListener('change', atualizarPrevio);
});

exportarBotao.addEventListener('click', () => {
  alert('Exportação fictícia para PDF/DOCX (protótipo).');
});

montarListaClausulas();
atualizarPrevio();
