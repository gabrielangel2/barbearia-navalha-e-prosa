/* =========================================================
   Navalha & Prosa Barbearia — main.js
   Cinco responsabilidades:
   1. Montar os links do WhatsApp com mensagem pronta
   2. Desenhar os cards de serviço a partir de um array
   3. Abrir e fechar o menu hambúrguer
   4. Colocar o ano atual no rodapé
   5. Mostrar se a barbearia está aberta agora
   O arquivo é carregado com "defer", então quando ele roda
   o HTML já está todo montado e o querySelector encontra tudo.
   ========================================================= */

// ---------- CONFIGURAÇÃO ----------
// Formato do wa.me: código do país (55) + DDD + número, só dígitos.
// (00) 00000-0000 é fictício: o DDD 00 não existe, então não cai no telefone de ninguém.
const WHATSAPP_NUMERO = '5500000000000';

// ---------- DADOS ----------
// Os serviços ficam num ARRAY DE OBJETOS. Para mudar um preço ou incluir
// um serviço, mexe-se só aqui, e a página se atualiza sozinha.
// Preço é número (não texto) para poder formatar como moeda e, no futuro, somar.
const servicos = [
  { nome: 'Corte masculino',      descricao: 'Tesoura ou máquina, com lavagem',    duracao: '40 min', preco: 40 },
  { nome: 'Corte infantil',       descricao: 'Até 12 anos',                        duracao: '30 min', preco: 35 },
  { nome: 'Barba completa',       descricao: 'Toalha quente e acabamento na navalha', duracao: '30 min', preco: 30 },
  { nome: 'Corte + barba',        descricao: 'O combo mais pedido',                duracao: '1h10',   preco: 65, destaque: true },
  { nome: 'Pigmentação de barba', descricao: 'Preenche falhas e realça o desenho', duracao: '30 min', preco: 30 },
  { nome: 'Sobrancelha',          descricao: 'Na navalha ou na pinça',             duracao: '10 min', preco: 12 },
  { nome: 'Pezinho',              descricao: 'Acabamento entre um corte e outro',  duracao: '15 min', preco: 15 },
];

// ---------- FUNÇÕES AUXILIARES ----------

/**
 * Monta o link do WhatsApp com a mensagem já escrita.
 * encodeURIComponent troca espaços, acentos e símbolos por códigos que
 * podem ir numa URL ("Olá!" vira "Ol%C3%A1!"). Sem isso, o "&" de
 * "Corte + barba" ou o "+" quebrariam a mensagem.
 */
function linkWhatsApp(mensagem) {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensagem)}`;
}

// Intl.NumberFormat formata no padrão brasileiro: 40 -> "R$ 40".
// Criado uma vez só, fora do loop, porque é reaproveitado.
const formatadorPreco = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  minimumFractionDigits: 0,
});

// ---------- 1. LINKS DO WHATSAPP ----------
// Todo elemento com o atributo data-whatsapp no HTML recebe o link certo.
// O HTML guarda só a mensagem; a regra de como montar o link fica num lugar só.
function configurarLinksWhatsApp() {
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.href = linkWhatsApp(link.dataset.whatsapp); // dataset lê atributos data-*
  });
}

// ---------- 2. CARDS DE SERVIÇO ----------
function renderizarServicos() {
  const lista = document.querySelector('#lista-servicos');
  if (!lista) return; // proteção: se a seção não existir, não quebra o resto

  // DocumentFragment: monta todos os cards "fora da tela" e insere de uma vez.
  // Uma única alteração no DOM é mais barata que sete.
  const fragmento = document.createDocumentFragment();

  servicos.forEach((servico) => {
    const item = document.createElement('li');
    item.className = servico.destaque ? 'servico servico--destaque' : 'servico';

    // Usei createElement + textContent em vez de innerHTML com template string.
    // textContent nunca interpreta HTML, então se um dia esses dados vierem
    // de um formulário ou API, ninguém consegue injetar <script> na página (XSS).
    if (servico.destaque) {
      item.append(criarElemento('span', 'servico__selo', 'Mais pedido'));
    }
    item.append(
      criarElemento('h3', 'servico__nome', servico.nome),
      criarElemento('p', 'servico__descricao', servico.descricao),
    );

    const rodape = criarElemento('div', 'servico__rodape');
    const precoBloco = document.createElement('div');
    precoBloco.append(
      criarElemento('span', 'servico__preco', formatadorPreco.format(servico.preco)),
      criarElemento('span', 'servico__duracao', servico.duracao),
    );

    const botao = criarElemento('a', 'botao botao--dourado', 'Agendar');
    botao.href = linkWhatsApp(`Olá! Quero agendar um ${servico.nome}.`);
    botao.target = '_blank';
    botao.rel = 'noopener'; // a aba nova não consegue controlar esta página
    botao.setAttribute('aria-label', `Agendar ${servico.nome} pelo WhatsApp`);

    rodape.append(precoBloco, botao);
    item.append(rodape);
    fragmento.append(item);
  });

  lista.append(fragmento);
}

// Pequena fábrica de elementos para não repetir 3 linhas a cada tag.
function criarElemento(tag, classe, texto) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (texto) el.textContent = texto;
  return el;
}

// ---------- 3. MENU HAMBÚRGUER ----------
function configurarMenu() {
  const botao = document.querySelector('.menu-botao');
  const menu = document.querySelector('#menu-principal');
  if (!botao || !menu) return;

  function alternarMenu(abrir) {
    menu.classList.toggle('menu--aberto', abrir);       // o CSS mostra/esconde
    botao.setAttribute('aria-expanded', String(abrir)); // leitor de tela + animação do "X"
    botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  }

  botao.addEventListener('click', () => {
    const estaAberto = botao.getAttribute('aria-expanded') === 'true';
    alternarMenu(!estaAberto);
  });

  // Ao tocar num link, o menu fecha (senão ele cobriria a seção de destino).
  // Um único listener no <nav> pega o clique de todos os links: "delegação de eventos".
  menu.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) alternarMenu(false);
  });

  // Tecla Esc fecha o menu (acessibilidade).
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') alternarMenu(false);
  });
}

// ---------- 4. ANO DO RODAPÉ ----------
// Em janeiro o site não fica com o ano velho.
function atualizarAno() {
  const ano = document.querySelector('#ano');
  if (ano) ano.textContent = new Date().getFullYear();
}

// ---------- 5. ABERTO AGORA / FECHADO ----------
// O fuso é fixo: quem abre o site de outro lugar vê o status no horário de Betim.
const relogioBetim = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Sao_Paulo',
  weekday: 'short',
  hour: 'numeric',
  hourCycle: 'h23',
});

// shortcut: só horas cheias e sem feriados; incluir minutos e datas se o horário real precisar.
function estaAberto(faixas, agora = new Date()) {
  const partes = relogioBetim.formatToParts(agora);
  const dia = partes.find((parte) => parte.type === 'weekday').value; // "Tue", "Sat"...
  const hora = Number(partes.find((parte) => parte.type === 'hour').value);
  return faixas.some((faixa) =>
    faixa.dias.split(' ').includes(dia) && hora >= Number(faixa.abre) && hora < Number(faixa.fecha));
}

function configurarStatus() {
  const status = document.querySelector('#status-horario');
  if (!status) return;
  const faixas = [...document.querySelectorAll('.horarios [data-dias]')].map((linha) => linha.dataset);

  function atualizar() {
    const aberto = estaAberto(faixas);
    status.textContent = aberto ? 'Aberto agora' : 'Fechado agora';
    status.classList.toggle('status--aberto', aberto);
    status.hidden = false;
  }
  atualizar();
  setInterval(atualizar, 60000); // a página pode ficar aberta na hora de abrir ou fechar
}

// ---------- INICIALIZAÇÃO ----------
// Cada função é independente (os cards já nascem com o link pronto),
// então a ordem aqui é só organização.
renderizarServicos();
configurarLinksWhatsApp();
configurarMenu();
atualizarAno();
configurarStatus();
