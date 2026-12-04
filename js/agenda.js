/* =========================================================================
   AGENDA NA BIO · a página
   Lê window.AGENDA (js/dados.js). Sem servidor: os horários livres saem dos
   horários de atendimento menos os ocupados (dados.js e/ou planilha). O pedido
   vai pronto para o WhatsApp da profissional, que confirma por lá. O horário
   fica salvo no aparelho da cliente para ela remarcar ou desmarcar depois.
   ========================================================================= */
(function () {
  'use strict';
  var A = window.AGENDA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var reais = function (v, cent) {
    var s = cent || v % 1 ? v.toFixed(2).replace('.', ',') : String(v);
    return 'R$ ' + s.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };
  var durTxt = function (m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + 'h' + (r ? pad(r) : '') : r + ' min'; };
  var horaTxt = function (m) { return Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : ''); };
  var hm = function (s) { var p = String(s).split(':'); return (+p[0]) * 60 + (+p[1] || 0); };
  var SEM = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  var SEM_L = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  var MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
  var MES_L = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var CHAVE = 'agenda:' + A.id, CHAVE_CLI = 'agenda:cliente:' + A.id;
  var DEMO = !!A.demo;
  var PN = A.primeiroNome || A.nome.split(' ')[0];

  /* ---------- tempo de Brasília (a página pode abrir em qualquer fuso) ---------- */
  function agora() {
    var p = {};
    new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { data: p.year + '-' + p.month + '-' + p.day, min: (+p.hour % 24) * 60 + (+p.minute) };
  }
  function somaDias(iso, n) { var a = iso.split('-').map(Number); return new Date(Date.UTC(a[0], a[1] - 1, a[2] + n, 12)).toISOString().slice(0, 10); }
  function semana(iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); }
  function partes(iso) { var a = iso.split('-').map(Number); return { a: a[0], m: a[1], d: a[2] }; }
  function diffDias(a, b) { return Math.round((new Date(b + 'T12:00:00Z') - new Date(a + 'T12:00:00Z')) / 864e5); }
  function diaCurto(iso) { var p = partes(iso); return pad(p.d) + '/' + pad(p.m); }
  function diaNome(iso, comData) {
    var hoje = agora().data, n = diffDias(hoje, iso);
    var base = n === 0 ? 'hoje' : n === 1 ? 'amanhã' : SEM_L[semana(iso)];
    return comData === false ? base : base + ', ' + diaCurto(iso);
  }
  function diaFixo(iso) { return SEM_L[semana(iso)] + ', ' + diaCurto(iso); } // para mensagens: sem "amanhã"
  function diaLongo(iso) { var p = partes(iso); return SEM_L[semana(iso)] + ', ' + p.d + ' de ' + MES_L[p.m - 1]; }

  /* ---------- ocupados: dados.js + planilha + (demo) agenda simulada ---------- */
  var OCUP = {};
  function ocupar(data, ini, fim) { (OCUP[data] = OCUP[data] || []).push([ini, fim]); }
  (A.ocupados || []).forEach(function (o) { ocupar(o.data, hm(o.ini || '00:00'), o.fim ? hm(o.fim) : 1440); });

  function semente(str) { var h = 1779033703 ^ str.length; for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return function () { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; }; }
  function agendaSimulada() {
    var hoje = agora().data;
    // a densidade acompanha o tamanho dos serviços: quem atende 2h30 por cliente tem menos encaixes, mas não pode parecer sempre cheia
    var durs = A.servicos.filter(function (s) { return !s.extra && s.dur; }).map(function (s) { return s.dur; }).sort(function (x, y) { return x - y; });
    var med = durs[Math.floor(durs.length / 2)] || 60, chance = Math.min(0.3, 0.3 * 75 / med), tams = med > 100 ? [90, 150, 150] : [60, 90, 120];
    for (var i = 0; i <= A.diasAFrente; i++) {
      var dia = somaDias(hoje, i), faixas = A.horarios[semana(dia)] || [], r = semente(A.id + dia);
      if (!faixas.length) continue;
      if (i > 2 && r() < 0.1) { ocupar(dia, 0, 1440); continue; } // um dia cheio de vez em quando
      faixas.forEach(function (f) {
        var t = hm(f[0]), fim = hm(f[1]);
        while (t < fim) {
          if (r() < chance) { var len = tams[Math.floor(r() * 3)]; ocupar(dia, t, Math.min(t + len, fim)); t += len; }
          else t += A.passo;
        }
      });
    }
  }
  if (DEMO) agendaSimulada();

  /* ---------- horários livres ---------- */
  function folga(dia) { return (A.folgas || []).indexOf(dia) >= 0 || !(A.horarios[semana(dia)] || []).length; }
  function livres(dia, dur) {
    if (folga(dia)) return [];
    var ag = agora(), lim = dia === ag.data ? ag.min + A.antecedencia : -1, oc = OCUP[dia] || [], out = [];
    (A.horarios[semana(dia)] || []).forEach(function (f) {
      for (var t = hm(f[0]); t + dur <= hm(f[1]); t += A.passo) {
        if (t < lim) continue;
        if (oc.some(function (o) { return t < o[1] && t + dur > o[0]; })) continue;
        out.push(t);
      }
    });
    return out;
  }
  function dias() { var h = agora().data, out = []; for (var i = 0; i < A.diasAFrente; i++) out.push(somaDias(h, i)); return out; }
  function proximoLivre(dur) {
    var ds = dias();
    for (var i = 0; i < ds.length; i++) { var l = livres(ds[i], dur); if (l.length) return { dia: ds[i], min: l[0] }; }
    return null;
  }

  /* ---------- estado ---------- */
  var S = { op: {}, qtd: {}, sel: [], dia: null, hora: null, nome: '', primeira: null, local: 'espaco', bairro: '', obs: '', ref: null, passo: 1, remarcar: null };
  try { var cli = JSON.parse(localStorage.getItem(CHAVE_CLI) || '{}'); S.nome = cli.nome || ''; S.bairro = cli.bairro || ''; if (cli.nome) S.primeira = false; } catch (e) {}
  var SV = {}; A.servicos.forEach(function (s) { SV[s.id] = s; });
  function escolhidos() { return S.sel.map(function (id) { return SV[id]; }); }
  function qtd(id, q) { return (q || S.qtd)[id] || 1; }                       // serviços por unidade (ex.: reposição de unha)
  function duracao() { return escolhidos().reduce(function (t, s) { return t + s.dur * qtd(s.id); }, 0); }
  function subtotal(b) {
    var lista = b ? b.servicos.map(function (id) { return SV[id]; }).filter(Boolean) : escolhidos();
    return lista.reduce(function (t, s) { return t + (s.preco || 0) * qtd(s.id, b && b.qtd); }, 0) + somaOp(b);
  }
  /* escolhas com preço (ex.: decoração, tempo desde a última manutenção) */
  function itemOp(o, nome) { return nome ? o.itens.filter(function (it) { return it.nome === nome; })[0] : null; }
  function somaOp(b) {
    var op = (b && b.op) || S.op;
    return opcoesAtivasDe(b).reduce(function (t, o) { var it = itemOp(o, op[o.id]); return t + (it && it.preco || 0); }, 0);
  }
  function faltaOp() { return opcoesAtivas().filter(function (o) { return o.obrigatoria && !S.op[o.id]; }); }
  function minOp(o) { var v = o.itens.filter(function (it) { return !it.consultar; }).map(function (it) { return it.preco || 0; }); return v.length ? Math.min.apply(null, v) : 0; }
  function variaOp(o) { return o.itens.some(function (it) { return it.consultar || (it.preco || 0) !== minOp(o); }); }
  function temConsulta(b) {
    var lista = b ? b.servicos.map(function (id) { return SV[id]; }) : escolhidos(), op = (b && b.op) || S.op;
    return lista.some(function (s) { return s && s.consultar; }) ||
      opcoesAtivasDe(b).some(function (o) { var it = itemOp(o, op[o.id]); return it && it.consultar; });
  }
  function taxa() { return S.local === 'casa' && A.domicilio && A.domicilio.ativo ? A.domicilio.taxa || 0 : 0; }
  function total() { return subtotal() + taxa(); }
  // sinal: valor fixo ou percentual; com `para`, só quando um daqueles serviços está na lista
  function sinal() {
    var P = A.sinal; if (!P || !P.ativo) return 0;
    if (P.para && !S.sel.some(function (id) { return P.para.indexOf(id) >= 0; })) return 0;
    return P.valor || Math.round(total() * P.percentual) / 100;
  }
  function nomesServ(lista, q) {
    return (lista || escolhidos()).map(function (s) { var n = qtd(s.id, q); return s.nome + (s.unidade ? ' (' + n + ' ' + s.unidade + (n > 1 ? 's' : '') + ')' : ''); }).join(' + ');
  }
  function precoTxt(s) {
    if (s.consultar) return 'a combinar';
    var obr = (A.opcoes || []).filter(function (o) { return o.obrigatoria && o.para && o.para.indexOf(s.id) >= 0; });
    var base = s.preco + obr.reduce(function (t, o) { return t + minOp(o); }, 0);
    return (obr.some(variaOp) ? 'a partir de ' : '') + reais(base) + (s.unidade ? ' por ' + s.unidade : '');
  }

  function salvo() { try { return JSON.parse(localStorage.getItem(CHAVE) || 'null'); } catch (e) { return null; } }
  function futuro(b) { var ag = agora(); return b && (b.dia > ag.data || (b.dia === ag.data && b.hora + b.dur > ag.min)); }
  var meuAtual = salvo();
  if (meuAtual && futuro(meuAtual)) ocupar(meuAtual.dia, meuAtual.hora, meuAtual.hora + meuAtual.dur);

  /* ---------- identidade (tema vem dos dados) ---------- */
  var T = A.tema || {}, raiz = document.documentElement.style;
  if (T.cor) raiz.setProperty('--cor', T.cor);
  if (T.corEscura) raiz.setProperty('--cor-e', T.corEscura);
  if (T.fundo) raiz.setProperty('--fundo', T.fundo);
  if (T.papel) raiz.setProperty('--papel', T.papel);
  if (T.tinta) raiz.setProperty('--tinta', T.tinta);
  $('meta[name="theme-color"]').setAttribute('content', T.fundo || '#f7f1ec');
  document.title = A.nome + ' · ' + A.profissao + ' · Agende seu horário';

  /* ---------- capa e intro ---------- */
  var ret = $('#retrato'); ret.src = A.retrato; ret.alt = A.capaComAvatar ? 'Trabalho de ' + A.nome : 'Foto de ' + A.nome;
  if (A.retratoPosicao) ret.style.objectPosition = A.retratoPosicao;
  if (A.capaComAvatar) $('#profissao').insertAdjacentHTML('beforebegin', '<img class="capa-avatar" src="' + A.avatar + '" alt="Foto de ' + esc(A.nome) + '" width="72" height="72">');
  if (A.monograma) $('#capa').insertAdjacentHTML('beforeend', '<div class="capa-logo" aria-hidden="true">' + monograma(A.monograma) + '</div>');
  $('#nome').textContent = A.nome;
  $('#profissao').textContent = A.profissao;
  $('#lugar').textContent = A.lugar;
  $('#bio').textContent = A.bio;
  var anos = A.desde ? agora().data.slice(0, 4) - A.desde : 0;
  var fatos = [];
  if (A.nota) fatos.push('<li><b>★ ' + String(A.nota.toFixed(1)).replace('.', ',') + '</b> ' + A.avaliacoes + ' avaliações</li>');
  if (anos > 0) fatos.push('<li><b>' + anos + ' anos</b> de experiência</li>');
  if (A.domicilio && A.domicilio.ativo) fatos.push('<li><b>Atendo</b> em casa</li>');
  else if (A.sinal && A.sinal.ativo) fatos.push('<li><b>Horário</b> garantido</li>');
  if (A.fatos) fatos = A.fatos.map(function (f) { return '<li>' + f + '</li>'; }); // texto vem do dados.js (pode ter <b>)
  $('#fatos').innerHTML = fatos.join('');
  var waBase = 'https://wa.me/' + A.whatsapp;
  $('#ctaWhats').href = waBase + '?text=' + encodeURIComponent('Oi, ' + PN + '! Vim pela sua página e queria tirar uma dúvida.');
  $('#ctaInsta').href = 'https://instagram.com/' + A.instagram;
  if (DEMO) $('#ctaWhats').addEventListener('click', function (e) { e.preventDefault(); mostrarPrevia('Oi, ' + PN + '! Vim pela sua página e queria tirar uma dúvida.'); });
  if (A.ficticio) $('#ctaInsta').addEventListener('click', function (e) { e.preventDefault(); avisar('Demonstração: aqui abre o Instagram da profissional.'); });

  /* logo em monograma (para quem tem uma marca simples: letras + nome em volta) */
  function monograma(m) {
    var k = 'mono' + (monograma.n = (monograma.n || 0) + 1);
    return '<svg class="mono" viewBox="0 0 200 200"><defs><path id="' + k + 't" d="M34 100 A66 66 0 0 1 166 100"/><path id="' + k + 'b" d="M21 100 A79 79 0 0 0 179 100"/></defs>' +
      '<circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" stroke-width="1.4"/>' +
      '<text class="mono-arco"><textPath href="#' + k + 't" startOffset="50%" text-anchor="middle">' + esc(m.topo || '') + '</textPath></text>' +
      '<text class="mono-arco"><textPath href="#' + k + 'b" startOffset="50%" text-anchor="middle">' + esc(m.base || '') + '</textPath></text>' +
      '<text class="mono-letras" x="100" y="128" text-anchor="middle">' + esc(m.letras) + '</text></svg>';
  }

  function desenharStatus() {
    var minimo = Math.min.apply(null, A.servicos.filter(function (s) { return !s.extra; }).map(function (s) { return s.dur; }));
    var p = proximoLivre(minimo), el = $('#status');
    if (p) { el.className = 'status'; el.querySelector('span').innerHTML = 'Agenda aberta · próximo horário <b>' + diaNome(p.dia, diffDias(agora().data, p.dia) > 1) + ' às ' + horaTxt(p.min) + '</b>'; }
    else { el.className = 'status cheio'; el.querySelector('span').textContent = 'Agenda cheia nas próximas semanas. Fale comigo no WhatsApp.'; }
  }
  desenharStatus();

  /* ---------- serviços ---------- */
  var abas = $('#abas'), lista = $('#lista');
  abas.innerHTML = A.categorias.map(function (c, i) { return '<button type="button" data-cat="' + c.id + '"' + (i ? '' : ' class="on"') + '>' + esc(c.nome) + '</button>'; }).join('');
  lista.innerHTML = A.categorias.map(function (c) {
    var itens = A.servicos.filter(function (s) { return s.cat === c.id; });
    return '<div class="grupo" id="cat-' + c.id + '" data-cat="' + c.id + '"><h3>' + esc(c.nome) + '</h3>' + itens.map(function (s) {
      return '<div class="serv" role="checkbox" tabindex="0" aria-checked="false" data-id="' + s.id + '">' +
        '<div class="serv-txt"><p class="serv-nome">' + esc(s.nome) + (s.destaque ? ' <em>' + esc(s.destaque) + '</em>' : '') + '</p>' +
        '<p class="serv-desc">' + esc(s.desc) + '</p>' +
        '<p class="serv-meta">' + (s.dur ? '<span>' + durTxt(s.dur) + '</span>' : '') + '<b>' + precoTxt(s) + '</b>' + (s.de ? '<s>' + reais(s.de) + '</s>' : '') + '</p>' +
        (s.unidade ? '<p class="qtd"><button type="button" data-menos aria-label="Menos uma">−</button><output>1</output><button type="button" data-mais aria-label="Mais uma">+</button></p>' : '') + '</div>' +
        '<span class="marca" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="mais" d="M12 6v12M6 12h12"/><path class="ok" d="m6 12.5 4 4 8-9"/></svg></span></div>';
    }).join('') + '</div>';
  }).join('');

  function alternar(id, forcar) {
    var i = S.sel.indexOf(id);
    if (i >= 0 && !forcar) S.sel.splice(i, 1);
    else if (i < 0) {
      if (SV[id].principal) S.sel = S.sel.filter(function (x) { return !SV[x].principal; });   // um serviço principal por vez
      S.sel.push(id);
    }
    S.sel.sort(function (x, y) { return A.servicos.indexOf(SV[x]) - A.servicos.indexOf(SV[y]); });   // principal primeiro, adicionais depois
    if (!S.sel.length) S.ref = null;
    S.hora = null;
    desenharSel();
  }
  lista.addEventListener('click', function (e) {
    var c = e.target.closest('.serv'); if (!c) return;
    var q = e.target.closest('[data-mais],[data-menos]');
    if (q) { // contador da unidade: não liga/desliga o serviço
      var id = c.dataset.id; S.qtd[id] = Math.max(1, Math.min(10, qtd(id) + (q.hasAttribute('data-mais') ? 1 : -1))); S.hora = null; desenharSel(); return;
    }
    alternar(c.dataset.id);
  });
  lista.addEventListener('keydown', function (e) { if (e.target.closest('.qtd')) return; var c = e.target.closest('.serv'); if (c && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); alternar(c.dataset.id); } });
  abas.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var alvo = $('#cat-' + b.dataset.cat);
    window.scrollTo({ top: alvo.getBoundingClientRect().top + scrollY - abas.offsetHeight - 12, behavior: 'smooth' });
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        $$('button', abas).forEach(function (b) { b.classList.toggle('on', b.dataset.cat === en.target.dataset.cat); });
        var on = $('button.on', abas); if (on) abas.scrollTo({ left: on.offsetLeft - 20, behavior: 'smooth' });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    $$('.grupo', lista).forEach(function (g) { io.observe(g); });
  }

  var barra = $('#barra');
  function desenharSel() {
    $$('.serv', lista).forEach(function (c) {
      var on = S.sel.indexOf(c.dataset.id) >= 0; c.classList.toggle('on', on); c.setAttribute('aria-checked', on);
      var o = $('.qtd output', c); if (o) o.textContent = qtd(c.dataset.id);
    });
    var n = S.sel.length;
    barra.classList.toggle('on', n > 0);
    document.body.classList.toggle('com-barra', n > 0);
    if (!n) return;
    $('#barraNome').textContent = n === 1 ? nomesServ() : n + ' serviços';
    var soExtra = !duracao();   // só adicionais sem tempo próprio (decoração): precisa de um serviço principal
    var falta = faltaOp(), base = subtotal() + falta.reduce(function (t, o) { return t + minOp(o); }, 0);
    $('#barraMeta').textContent = soExtra ? 'Escolha também o serviço principal' : durTxt(duracao()) + ' · ' + (base ? (falta.some(variaOp) ? 'a partir de ' : '') + reais(base) + (temConsulta() ? ' + a combinar' : '') : 'a combinar');
    $('#barraBtn').disabled = soExtra;
  }
  $('#barraBtn').addEventListener('click', function () { if (duracao()) abrirFolha(1); });
  $('#ctaAgendar').addEventListener('click', function (e) {
    if (S.sel.length && duracao()) { e.preventDefault(); abrirFolha(1); return; }
    e.preventDefault();
    window.scrollTo({ top: $('#servicos').getBoundingClientRect().top + scrollY - 8, behavior: 'smooth' });
    lista.classList.remove('chamar'); void lista.offsetWidth; lista.classList.add('chamar');
  });

  /* ---------- trabalhos (grade do Instagram) ---------- */
  var TR = A.trabalhos || [];
  $('#galeria').innerHTML = TR.map(function (t, i) {
    return '<button type="button" data-i="' + i + '" aria-label="Ver foto ' + (i + 1) + ': ' + esc(t.alt) + '"><img src="' + t.img + '" alt="" loading="lazy" width="300" height="375"><span>' + esc(t.tag) + '</span></button>';
  }).join('');
  // completa a última fileira da grade: as primeiras fotos ficam largas
  var sobra = (3 - TR.length % 3) % 3;
  $$('#galeria button').slice(0, sobra).forEach(function (bt) { bt.classList.add('larga'); });
  var luz = $('#luz'), luzI = 0;
  function abrirLuz(i) {
    luzI = (i + TR.length) % TR.length; var t = TR[luzI];
    $('#luzImg').src = t.img; $('#luzImg').alt = t.alt;
    var sv = t.servico && SV[t.servico];
    $('#luzTag').innerHTML = '<b>' + esc(t.tag) + '</b>' + (sv ? (sv.nome !== t.tag ? ' · ' + esc(sv.nome) : '') + ' · ' + reais(sv.preco) : '');
    $('#luzQuero').hidden = !(t.servico && SV[t.servico]);
    if (luz.hidden) { luz.hidden = false; travar(true); $('#luzQuero').focus({ preventScroll: true }); }
  }
  function fecharLuz() { luz.hidden = true; travar(false); }
  $('#galeria').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) abrirLuz(+b.dataset.i); });
  $('#luzAnt').addEventListener('click', function () { abrirLuz(luzI - 1); });
  $('#luzProx').addEventListener('click', function () { abrirLuz(luzI + 1); });
  luz.addEventListener('click', function (e) { if (e.target === luz || e.target.closest('[data-fecharluz]')) fecharLuz(); });
  var toqueX = null;
  luz.addEventListener('touchstart', function (e) { toqueX = e.touches[0].clientX; }, { passive: true });
  luz.addEventListener('touchend', function (e) { if (toqueX == null) return; var dx = e.changedTouches[0].clientX - toqueX; if (Math.abs(dx) > 50) abrirLuz(luzI + (dx < 0 ? 1 : -1)); toqueX = null; });
  $('#luzQuero').addEventListener('click', function () {
    var t = TR[luzI]; alternar(t.servico, true); S.ref = luzI; if (t.formato) S.op.formato = t.formato; fecharLuz();
    avisar('Escolhido: ' + SV[t.servico].nome.toLowerCase() + (t.formato ? ', ' + t.formato.toLowerCase() : '') + ', com a foto ' + (luzI + 1) + ' de referência.');
  });

  /* vídeos (Reels): a capa aqui, o vídeo abre no Instagram */
  var VD = A.videos || [];
  if (VD.length) $('#videos').innerHTML = VD.map(function (v) {
    // a legenda vai só para leitor de tela: as capas dos Reels já trazem o texto escrito
    return '<a class="video" href="' + esc(v.link) + '" target="_blank" rel="noopener" aria-label="Vídeo no Instagram: ' + esc(v.legenda) + '"><img src="' + v.capa + '" alt="" loading="lazy" width="240" height="426"><span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></a>';
  }).join('') + '<a class="video mais" href="https://instagram.com/' + esc(A.instagram) + '" target="_blank" rel="noopener"><span>Mais no<br><b>@' + esc(A.instagram) + '</b></span></a>';
  else $('#videos').hidden = true;
  if (!TR.length && !VD.length) $('#trabalhos').hidden = true;

  /* antes e depois: arrastar para comparar */
  var AD = A.antesDepois || [];
  if (AD.length) {
    $('#antesdepois').hidden = false;
    $('#ad').innerHTML = AD.map(function (x, i) {
      return '<figure class="ad-item"><div class="ad-quadro" style="--p:50%"><img src="' + x.depois + '" alt="Depois" loading="lazy"><img class="ad-antes" src="' + x.antes + '" alt="Antes" loading="lazy">' +
        '<i class="ad-linha" aria-hidden="true"><span></span></i><em class="ad-rot e">Antes</em><em class="ad-rot d">Depois</em>' +
        '<input type="range" min="0" max="100" value="50" aria-label="Arraste para comparar o antes e o depois ' + (i + 1) + '"></div>' + (x.legenda ? '<figcaption>' + esc(x.legenda) + '</figcaption>' : '') + '</figure>';
    }).join('');
    $('#ad').addEventListener('input', function (e) { if (e.target.type === 'range') e.target.parentNode.style.setProperty('--p', e.target.value + '%'); });
  }

  /* ---------- antes de vir, depoimentos, onde, dúvidas ---------- */
  $('#dicas').innerHTML = (A.selos || []).length ? '<li class="selos">' + A.selos.map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</li>' : '';
  $('#dicas').innerHTML += (A.antes || []).map(function (d, i) { return '<li><i aria-hidden="true">' + pad(i + 1) + '</i><div><b>' + esc(d[1]) + '</b><p>' + esc(d[2]) + '</p></div></li>'; }).join('');
  function politicaHtml() { return (A.politica || []).map(function (p) { return '<li><b>' + esc(p[0]) + '</b><p>' + esc(p[1]) + '</p></li>'; }).join(''); }
  if ((A.politica || []).length) { $('#politica').hidden = false; $('#politicaLista').innerHTML = politicaHtml(); }
  if (!(A.depoimentos || []).length) $('#falam').hidden = true;
  $('#depo').innerHTML = (A.depoimentos || []).map(function (d) { return '<figure><div class="estrelas" aria-label="5 estrelas">★★★★★</div><blockquote>' + esc(d[0]) + '</blockquote><figcaption><b>' + esc(d[1]) + '</b> · ' + esc(d[2]) + '</figcaption></figure>'; }).join('');

  (function () {
    var hoje = semana(agora().data), E = A.endereco || {};
    var linhas = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
      var f = A.horarios[d] || [];
      var txt = f.length ? f.map(function (x) { return horaTxt(hm(x[0])) + ' às ' + horaTxt(hm(x[1])); }).join(' · ') : 'Folga';
      return '<li' + (d === hoje ? ' class="hoje"' : '') + (f.length ? '' : ' data-folga') + '><span>' + SEM_L[d] + (d === hoje ? ' <em>hoje</em>' : '') + '</span><span>' + txt + '</span></li>';
    }).join('');
    var dom = A.domicilio && A.domicilio.ativo ? '<p class="onde-casa"><b>Na sua casa:</b> ' + esc(A.domicilio.regioes) + ' (+ ' + reais(A.domicilio.taxa) + ' de deslocamento).</p>' : '';
    var mapaQ = encodeURIComponent(E.regiao || A.lugar);
    $('#ondeBox').innerHTML =
      '<div class="onde-end"><p class="onde-titulo">' + esc(E.regiao || A.lugar) + '</p><p>' + esc(E.texto || '') + '</p>' + dom +
      '<a class="btn btn-linha" href="https://www.google.com/maps/search/?api=1&query=' + mapaQ + '" target="_blank" rel="noopener">Abrir no Maps</a></div>' +
      '<ul class="semana">' + linhas + '</ul>' +
      '<p class="onde-pag"><b>Pagamento:</b> ' + esc(A.pagamento || '') + '</p>' +
      '<iframe class="mapa" title="Mapa da região" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + mapaQ + '&z=' + (E.publico ? 15 : 13) + '&output=embed"></iframe>';
  })();
  $('#faq').innerHTML = (A.duvidas || []).map(function (d) { return '<details><summary>' + esc(d[0]) + '</summary><p>' + esc(d[1]) + '</p></details>'; }).join('');
  $('#rodape').innerHTML = (A.monograma ? '<div class="rod-logo" aria-hidden="true">' + monograma(A.monograma) + '</div>' : '<img src="' + A.avatar + '" alt="" width="56" height="56">') +
    '<p class="rod-nome">' + esc(A.nome) + '</p><p>' + esc(A.profissao) + ' · <a href="https://instagram.com/' + esc(A.instagram) + '" target="_blank" rel="noopener">@' + esc(A.instagram) + '</a></p>' +
    (A.ficticio ? '<p class="rod-conceito"><b>Modelo de demonstração.</b> ' + esc(A.nome) + ' não existe: nome, preços, avaliações e agenda são inventados. Fotos do Pexels.</p>' :
      A.aviso ? '<p class="rod-conceito">' + esc(A.aviso) + '</p>' : '');

  /* ---------- "seu horário" salvo no aparelho ---------- */
  function desenharMeu() {
    var b = salvo(), box = $('#meu');
    if (!b) { box.hidden = true; return; }
    var lista = b.servicos.map(function (id) { return SV[id]; }).filter(Boolean);
    if (futuro(b)) {
      box.hidden = false;
      box.innerHTML = '<p class="meu-rot">Seu horário</p>' +
        '<p class="meu-quando">' + esc(diaNome(b.dia)) + ' <span>às ' + horaTxt(b.hora) + '</span></p>' +
        '<p class="meu-serv">' + esc(nomesServ(lista, b.qtd)) + ' · ' + durTxt(b.dur) + (b.local === 'casa' ? ' · na sua casa' : '') + '</p>' +
        '<p class="meu-nota">Pedido enviado em ' + diaCurto(b.criado) + '. A confirmação chega no seu WhatsApp.' + (A.avisoDesmarcar ? ' ' + esc(A.avisoDesmarcar) : '') + '</p>' +
        '<div class="meu-acoes"><button type="button" class="btn btn-linha" data-meu="agenda">Pôr na agenda</button><button type="button" class="btn btn-linha" data-meu="remarcar">Remarcar</button><button type="button" class="btn btn-linha perigo" data-meu="desmarcar">Desmarcar</button></div>';
    } else {
      var rt = lista.reduce(function (m, s) { return Math.max(m, s.retorno || 0); }, 0), passou = diffDias(b.dia, agora().data);
      var hora = rt && passou >= rt - 4;
      box.hidden = false;
      box.innerHTML = '<p class="meu-rot">' + (hora ? 'Está na hora de voltar' : 'Bom te ver de novo' + (S.nome ? ', ' + esc(S.nome.split(' ')[0]) : '')) + '</p>' +
        '<p class="meu-serv">Da última vez (' + diaCurto(b.dia) + ') você fez <b>' + esc(nomesServ(lista, b.qtd)) + '</b>' + (hora ? ', há ' + passou + ' dias.' : '.') + '</p>' +
        '<div class="meu-acoes"><button type="button" class="btn btn-cheio" data-meu="repetir">Marcar o mesmo</button></div>';
    }
  }
  $('#meu').addEventListener('click', function (e) {
    var bt = e.target.closest('[data-meu]'); if (!bt) return;
    var b = salvo(), acao = bt.dataset.meu;
    if (acao === 'agenda') { abrirFolha(4, b); return; }
    if (acao === 'repetir' || acao === 'remarcar') {
      S.sel = b.servicos.filter(function (id) { return SV[id]; }); S.qtd = JSON.parse(JSON.stringify(b.qtd || {})); S.op = JSON.parse(JSON.stringify(b.op || {})); S.local = b.local || 'espaco'; S.primeira = false; S.nome = S.nome || b.nome || ''; S.bairro = S.bairro || b.bairro || '';
      S.remarcar = acao === 'remarcar' ? b : null; S.hora = null; S.dia = null;
      desenharSel(); abrirFolha(1); return;
    }
    if (acao === 'desmarcar') {
      if (!bt.classList.contains('certeza')) { bt.classList.add('certeza'); bt.textContent = 'Tocar de novo para desmarcar'; setTimeout(function () { bt.classList.remove('certeza'); bt.textContent = 'Desmarcar'; }, 4000); return; }
      var lista = b.servicos.map(function (id) { return SV[id]; }).filter(Boolean);
      enviar('Oi, ' + PN + '! Aqui é ' + (b.nome || S.nome) + '. Não vou conseguir ir no meu horário de ' + diaFixo(b.dia) + ' às ' + horaTxt(b.hora) + ' (' + nomesServ(lista, b.qtd) + '). Pode desmarcar, por favor? Desculpa o aviso.');
      var oc = OCUP[b.dia] || []; OCUP[b.dia] = oc.filter(function (o) { return !(o[0] === b.hora && o[1] === b.hora + b.dur); });
      localStorage.removeItem(CHAVE); desenharMeu(); desenharStatus();
      avisar('Horário desmarcado. A mensagem foi para o WhatsApp da ' + PN + '.');
    }
  });

  /* ---------- folha de agendamento ---------- */
  var folha = $('#folha'), corpo = $('#folhaCorpo'), pe = $('#folhaPe'), titulo = $('#folhaTitulo'), feito = null;
  function travar(on) { document.body.classList.toggle('travado', !!on || !folha.hidden || !luz.hidden || !$('#previa').hidden); }
  function abrirFolha(passo, reserva) {
    if (passo < 4 && !S.sel.length) return;
    if (folha.hidden) { folha.hidden = false; history.pushState({ folha: 1 }, ''); requestAnimationFrame(function () { folha.classList.add('aberta'); }); }
    feito = reserva || feito; irPara(passo); travar(true);
  }
  function fecharFolha(porVoltar, manter) {
    if (folha.hidden || !folha.classList.contains('aberta')) return;   // já fechando (o history.back() dispara o popstate)
    folha.classList.remove('aberta');
    setTimeout(function () { folha.hidden = true; travar(false); }, 260);
    if (!porVoltar && history.state && history.state.folha) history.back();
    if (S.passo === 4) { feito = null; S.passo = 1; S.enviado = false; }
    if (!manter) S.remarcar = null;   // fechou sem enviar: desiste da remarcação ("trocar" serviço mantém)
  }
  window.addEventListener('popstate', function () { if (!folha.hidden) fecharFolha(true); });
  folha.addEventListener('click', function (e) { var f = e.target.closest('[data-fechar]'); if (f) fecharFolha(false, f.classList.contains('link')); });
  $('#voltar').addEventListener('click', function () { if (S.passo > 1 && S.passo < 4) irPara(S.passo - 1); else fecharFolha(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#previa').hidden) fecharPrevia(); else if (!luz.hidden) fecharLuz(); else if (!folha.hidden) fecharFolha();
  });
  document.addEventListener('keydown', function (e) { if (!luz.hidden && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) abrirLuz(luzI + (e.key === 'ArrowRight' ? 1 : -1)); });

  function irPara(n) {
    S.passo = n;
    $$('#passos i').forEach(function (i, k) { i.className = k < n ? 'on' : ''; });
    $('#passos').style.visibility = n === 4 ? 'hidden' : '';
    $('#voltar').style.visibility = n > 1 && n < 4 ? '' : 'hidden';
    corpo.scrollTop = 0;
    [null, passoQuando, passoDados, passoConfere, passoPronto][n]();
    titulo.focus({ preventScroll: true });
  }

  /* passo 1: dia e horário */
  function passoQuando() {
    titulo.textContent = S.remarcar ? 'Para quando remarcar?' : 'Qual dia fica bom?';
    var dur = duracao(), ds = dias();
    if (!S.dia || ds.indexOf(S.dia) < 0 || folga(S.dia)) {
      var p = proximoLivre(dur);
      S.dia = p ? p.dia : ds.filter(function (d) { return !folga(d); })[0] || ds[0];
    }
    var resumo = '<div class="escolha"><span>' + esc(nomesServ()) + '</span><b>' + durTxt(dur) + '</b><button type="button" class="link" data-fechar>trocar</button></div>';
    if (S.remarcar) resumo = '<p class="remarcando">Remarcando <b>' + esc(diaNome(S.remarcar.dia)) + ' às ' + horaTxt(S.remarcar.hora) + '</b></p>' + resumo;
    var mesAnt = -1;
    var tira = ds.map(function (d, i) {
      var p = partes(d), n = livres(d, dur).length, f = folga(d);
      var cls = f ? 'fechado' : n === 0 ? 'cheio' : n <= 3 ? 'pouco' : 'livre';
      var mes = p.m !== mesAnt ? '<small>' + MES[p.m - 1] + '</small>' : ''; mesAnt = p.m;
      return '<button type="button" class="dia ' + cls + (d === S.dia ? ' on' : '') + '" data-dia="' + d + '"' + (f ? ' disabled' : '') +
        ' aria-label="' + diaLongo(d) + (f ? ', folga' : n ? ', ' + n + ' horários' : ', cheio') + '">' + mes +
        '<span>' + (i === 0 ? 'hoje' : SEM[semana(d)]) + '</span><strong>' + p.d + '</strong><i></i></button>';
    }).join('');
    corpo.innerHTML = resumo + '<div class="tira" id="tira">' + tira + '</div><p class="legenda"><i class="l-livre"></i>livre <i class="l-pouco"></i>últimos horários <i class="l-cheio"></i>cheio</p><div id="horas"></div>';
    var on = $('.dia.on', corpo); if (on) $('#tira').scrollLeft = on.offsetLeft - $('#tira').firstElementChild.offsetLeft;
    $('#tira').addEventListener('click', function (e) {
      var b = e.target.closest('.dia'); if (!b || b.disabled) return;
      S.dia = b.dataset.dia; S.hora = null;
      $$('.dia', corpo).forEach(function (x) { x.classList.toggle('on', x === b); });
      desenharHoras();
    });
    desenharHoras();
  }
  function desenharHoras() {
    var dur = duracao(), l = livres(S.dia, dur), box = $('#horas');
    var cab = '<p class="dia-titulo">' + diaLongo(S.dia) + '</p>';
    if (!l.length) {
      box.innerHTML = cab + '<div class="vazio"><p><b>Esse dia já está cheio.</b> Escolha outro na fileira de cima ou peça para a ' + esc(PN) + ' te avisar se alguém desmarcar.</p><button type="button" class="btn btn-linha" id="aviseMe">Me avise se abrir vaga</button></div>';
      $('#aviseMe').addEventListener('click', function () { enviar('Oi, ' + PN + '! Vi que ' + diaFixo(S.dia) + ' está cheio na sua agenda. Se alguém desmarcar, pode me avisar? Queria ' + nomesServ() + ' (' + durTxt(dur) + ').' + (S.nome ? ' Aqui é ' + S.nome + '.' : '')); });
      rodape1(); return;
    }
    var grupos = [['Manhã', 0, 720], ['Tarde', 720, 1080], ['Noite', 1080, 1440]];
    box.innerHTML = cab + grupos.map(function (g) {
      var hs = l.filter(function (t) { return t >= g[1] && t < g[2]; });
      if (!hs.length) return '';
      return '<div class="turno"><p>' + g[0] + '</p><div class="horas">' + hs.map(function (t) { return '<button type="button" data-h="' + t + '"' + (t === S.hora ? ' class="on"' : '') + '>' + horaTxt(t) + '</button>'; }).join('') + '</div></div>';
    }).join('') + '<p class="termina" id="termina"></p>';
    box.addEventListener('click', escolherHora);
    mostrarTermino(); rodape1();
  }
  function escolherHora(e) {
    var b = e.target.closest('[data-h]'); if (!b) return;
    S.hora = +b.dataset.h;
    $$('[data-h]', corpo).forEach(function (x) { x.classList.toggle('on', x === b); });
    mostrarTermino(); rodape1();
  }
  function mostrarTermino() { var t = $('#termina'); if (t) t.innerHTML = S.hora == null ? '' : 'Das <b>' + horaTxt(S.hora) + '</b> às <b>' + horaTxt(S.hora + duracao()) + '</b>, mais ou menos.'; }
  function rodape1() {
    pe.innerHTML = '<button type="button" class="btn btn-cheio largo" id="seguir"' + (S.hora == null ? ' disabled' : '') + '>' + (S.hora == null ? 'Escolha um horário' : 'Continuar · ' + diaNome(S.dia, false) + ' às ' + horaTxt(S.hora)) + '</button>';
    $('#seguir').addEventListener('click', function () { if (S.hora != null) irPara(2); });
  }

  /* passo 2: dados da cliente */
  function passoDados() {
    titulo.textContent = 'Agora, você';
    var dom = A.domicilio && A.domicilio.ativo;
    var refHtml = S.ref != null && TR[S.ref] ? '<div class="ref"><img src="' + TR[S.ref].img + '" alt=""><p>Foto ' + (S.ref + 1) + ' de referência<br><small>' + esc(TR[S.ref].tag) + '</small></p><button type="button" class="link" id="tiraRef">tirar</button></div>' : '';
    var ops = opcoesAtivas().map(function (o) {
      var desenho = o.itens.some(function (it) { return it.forma; });
      return '<div class="campo"><span>' + esc(o.titulo) + (o.obrigatoria ? '' : ' <small>(opcional)</small>') + '</span><div class="' + (desenho ? 'formas' : 'opc') + '" data-op="' + o.id + '">' + o.itens.map(function (it) {
        var on = S.op[o.id] === it.nome;
        var extra = it.consultar ? 'a combinar' : it.preco ? '+ ' + reais(it.preco) : '';
        return '<button type="button" data-v="' + esc(it.nome) + '"' + (on ? ' class="on"' : '') + ' aria-pressed="' + on + '">' +
          (desenho ? forma(it.forma) + '<small>' + esc(it.nome) + '</small>' : '<b>' + esc(it.nome) + '</b>' + (extra ? '<small>' + extra + '</small>' : '')) + '</button>';
      }).join('') + '</div></div>';
    }).join('');
    corpo.innerHTML = ops +
      '<label class="campo"><span>Seu nome</span><input id="fNome" type="text" autocomplete="name" placeholder="Como posso te chamar?" maxlength="60" value="' + esc(S.nome) + '"></label>' +
      '<div class="campo"><span>É a sua primeira vez comigo?</span><div class="seg" data-campo="primeira">' +
      '<button type="button" data-v="1"' + (S.primeira === true ? ' class="on"' : '') + '>Sim, primeira vez</button><button type="button" data-v="0"' + (S.primeira === false ? ' class="on"' : '') + '>Já sou cliente</button></div></div>' +
      (dom ? '<div class="campo"><span>Onde?</span><div class="seg" data-campo="local">' +
        '<button type="button" data-v="espaco"' + (S.local === 'espaco' ? ' class="on"' : '') + '>No espaço da ' + esc(PN) + '</button>' +
        '<button type="button" data-v="casa"' + (S.local === 'casa' ? ' class="on"' : '') + '>Na minha casa <small>+ ' + reais(A.domicilio.taxa) + '</small></button></div>' +
        '<label class="sub-campo" id="campoBairro"' + (S.local === 'casa' ? '' : ' hidden') + '><input id="fBairro" type="text" autocomplete="street-address" placeholder="Bairro e rua (só ' + esc(A.domicilio.regioes) + ')" maxlength="120" value="' + esc(S.bairro) + '"></label></div>' : '') +
      '<label class="campo"><span>Quer avisar alguma coisa? <small>(opcional)</small></span><textarea id="fObs" rows="3" maxlength="300" placeholder="' + (A.id.indexOf('lash') >= 0 ? 'Ex.: tenho alergia a esmalte, quero um efeito mais natural…' : 'Ex.: quero francesinha, unha quadrada, estou com uma unha quebrada…') + '">' + esc(S.obs) + '</textarea></label>' + refHtml;
    $('#fNome').addEventListener('input', function (e) { S.nome = e.target.value; rodape2(); });
    $('#fObs').addEventListener('input', function (e) { S.obs = e.target.value; });
    if ($('#fBairro')) $('#fBairro').addEventListener('input', function (e) { S.bairro = e.target.value; rodape2(); });
    if ($('#tiraRef')) $('#tiraRef').addEventListener('click', function () { S.ref = null; $('.ref', corpo).remove(); });
    $$('.formas, .opc', corpo).forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var igual = S.op[g.dataset.op] === b.dataset.v;
        S.op[g.dataset.op] = igual ? null : b.dataset.v;
        $$('button', g).forEach(function (x) { var on = !igual && x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
        desenharSel(); rodape2();
      });
    });
    $$('.seg', corpo).forEach(function (g) {
      g.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        $$('button', g).forEach(function (x) { x.classList.toggle('on', x === b); });
        if (g.dataset.campo === 'primeira') S.primeira = b.dataset.v === '1';
        else { S.local = b.dataset.v; $('#campoBairro').hidden = S.local !== 'casa'; if (S.local === 'casa') $('#fBairro').focus(); }
        rodape2();
      });
    });
    rodape2();
    if (!S.nome) setTimeout(function () { var n = $('#fNome'); if (n) n.focus({ preventScroll: true }); }, 320);
  }
  /* escolhas extras (ex.: formato da unha) que valem para os serviços escolhidos */
  function opcoesAtivas() {
    return (A.opcoes || []).filter(function (o) { return !o.para || o.para.some(function (id) { return S.sel.indexOf(id) >= 0; }); });
  }
  function escolhasTxt(b) {
    var o = (b && b.op) || S.op;
    return opcoesAtivasDe(b).filter(function (x) { return o[x.id]; }).map(function (x) { return o[x.id]; });
  }
  function opcoesAtivasDe(b) {
    var sel = b ? b.servicos : S.sel;
    return (A.opcoes || []).filter(function (o) { return !o.para || o.para.some(function (id) { return sel.indexOf(id) >= 0; }); });
  }
  var FORMAS = {
    almond: 'M9 58Q20 64 31 58V28Q31 8 20 4Q9 8 9 28Z',
    quadrada: 'M9 58Q20 64 31 58V9Q31 6 28 6H12Q9 6 9 9Z',
    bailarina: 'M9 58Q20 64 31 58V30L26 6H14L9 30Z',
    stiletto: 'M9 58Q20 64 31 58V34Q29 18 20 2Q11 18 9 34Z'
  };
  function forma(f) {
    if (!FORMAS[f]) return '<svg viewBox="0 0 40 64" aria-hidden="true"><circle cx="20" cy="34" r="14" class="f-unha"/><text x="20" y="40" text-anchor="middle" class="f-q">?</text></svg>';
    return '<svg viewBox="0 0 40 64" aria-hidden="true"><path class="f-unha" d="' + FORMAS[f] + '"/><path class="f-lua" d="M12 53Q20 47 28 53"/></svg>';
  }
  function rodape2() {
    var fo = faltaOp()[0];
    var falta = fo ? 'Escolha: ' + (fo.rotulo || fo.titulo.replace(/\?$/, '')).toLowerCase() : !S.nome.trim() ? 'Escreva seu nome' : S.local === 'casa' && !S.bairro.trim() ? 'Diga o bairro' : '';
    pe.innerHTML = '<button type="button" class="btn btn-cheio largo" id="seguir"' + (falta ? ' disabled' : '') + '>' + (falta || 'Ver o resumo') + '</button>';
    $('#seguir').addEventListener('click', function () { if (!falta) irPara(3); });
  }

  /* passo 3: confere (o cartãozinho de horário) */
  function cartao(b, carimbo) {
    var lista = b.servicos.map(function (id) { return SV[id]; }).filter(Boolean);
    return '<div class="cartao">' +
      '<div class="cartao-topo"><img src="' + A.avatar + '" alt=""><div><p class="c-nome">' + esc(A.nome) + '</p><p class="c-prof">' + esc(A.profissao) + '</p></div>' + (carimbo ? '' : '<p class="c-tipo">cartão de<br>horário</p>') + '</div>' +
      '<div class="c-linha"><div class="c-campo"><span>Dia</span><b>' + esc(diaNome(b.dia)) + '</b></div><div class="c-campo curto"><span>Hora</span><b>' + horaTxt(b.hora) + '</b></div></div>' +
      '<div class="c-campo longo"><span>Serviço</span><b>' + esc(nomesServ(lista, b.qtd)) + (escolhasTxt(b).length ? ' · ' + esc(escolhasTxt(b).join(', ').toLowerCase()) : '') + '</b></div>' +
      '<div class="c-linha"><div class="c-campo"><span>Para</span><b>' + esc((b.nome || '').split(' ')[0]) + '</b></div><div class="c-campo"><span>Onde</span><b>' + (b.local === 'casa' ? 'em casa' : 'no espaço') + '</b></div></div>' +
      (carimbo ? '<p class="carimbo">' + carimbo + '</p>' : '') + '</div>';
  }
  function reservaAtual() {
    return { dia: S.dia, hora: S.hora, dur: duracao(), servicos: S.sel.slice(), qtd: JSON.parse(JSON.stringify(S.qtd)), op: JSON.parse(JSON.stringify(S.op)), nome: S.nome.trim(), local: S.local, bairro: S.bairro.trim(), total: total(), sinal: sinal(), criado: agora().data };
  }
  function passoConfere() {
    titulo.textContent = 'Confere para mim?';
    var b = reservaAtual(), sn = S.remarcar ? 0 : sinal(), P = A.sinal || {};
    var itens = escolhidos().map(function (s) {
      var n = qtd(s.id);
      return '<li><span>' + esc(s.nome) + (s.unidade ? ' × ' + n : '') + '</span><span>' + (s.consultar ? 'a combinar' : reais(s.preco * n)) + '</span></li>';
    }).join('') +
      opcoesAtivas().map(function (o) {
        var it = itemOp(o, S.op[o.id]); if (!it || !(it.preco || it.consultar)) return '';
        return '<li><span>' + esc((o.rotulo || '') + (o.rotulo ? ': ' : '') + it.nome) + '</span><span>' + (it.consultar ? 'a combinar' : reais(it.preco)) + '</span></li>';
      }).join('') +
      (taxa() ? '<li><span>Deslocamento até você</span><span>' + reais(taxa()) + '</span></li>' : '') +
      '<li class="tot"><span>Total' + (temConsulta() ? ' <small>+ o que for a combinar</small>' : '') + '</span><span>' + reais(total()) + '</span></li>';
    var semChave = sn && !(P.chave && P.chave.trim()) && !A.ficticio;
    var notaSinal = P.nota ? esc(P.nota) : P.percentual + '% do total, descontado no dia.';
    var pix = !sn ? '' : semChave ?
      '<div class="pix sem-qr"><div class="pix-txt"><p class="pix-rot">Sinal para garantir o horário</p><p class="pix-valor">' + reais(sn, true) + '</p><p class="pix-nota">' + notaSinal + ' A ' + esc(PN) + ' te passa a chave Pix na confirmação.</p></div></div>' :
      '<div class="pix"><div class="pix-txt"><p class="pix-rot">Sinal para garantir o horário</p><p class="pix-valor">' + reais(sn, true) + '</p><p class="pix-nota">' + notaSinal + ' Pague no Pix e mande o comprovante na conversa.</p><button type="button" class="btn btn-linha" id="copiaPix">Copiar Pix copia e cola</button></div><div class="pix-qr" id="pixQr"></div></div>';
    var regras = (A.regras || [A.pagamento, 'Tolerância de 15 minutos de atraso.']).concat(['Para remarcar ou desmarcar, abra este link de novo. Seu horário fica salvo aqui.']);
    var aceite = A.aceite ? '<label class="aceite"><input type="checkbox" id="aceito"> <span>' + esc(A.aceite) + '</span></label>' +
      ((A.politica || []).length ? '<details class="aceite-ver"><summary>Ler a política</summary><ul class="politica">' + politicaHtml() + '</ul></details>' : '') : '';
    corpo.innerHTML = cartao(b, S.remarcar ? 'remarcação' : 'pedido') +
      '<ul class="valores">' + itens + '</ul>' + pix +
      '<ul class="regras">' + regras.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' + aceite;
    if (sn && !semChave) desenharPix(sn);
    pe.innerHTML = '<button type="button" class="btn btn-cheio largo zapbtn" id="enviar"' + (A.aceite ? ' disabled' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>Enviar no WhatsApp</button>';
    $('#enviar').addEventListener('click', confirmar);
    if (A.aceite) $('#aceito').addEventListener('change', function () { $('#enviar').disabled = !this.checked; });
  }

  /* Pix do sinal: copia e cola com o valor, gerado aqui mesmo */
  function emv(id, v) { return id + ('0' + v.length).slice(-2) + v; }
  function crc16(s) { var c = 0xFFFF; for (var i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (var j = 0; j < 8; j++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF; } return ('000' + c.toString(16).toUpperCase()).slice(-4); }
  function limpo(t, n) { return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9 ]/g, '').toUpperCase().slice(0, n); }
  var codigoPix = '';
  function desenharPix(valor) {
    var P = A.sinal, tem = !!(P.chave && P.chave.trim()), ref = 'SINAL' + S.dia.replace(/-/g, '').slice(2) + pad(Math.floor(S.hora / 60));
    if (tem) {
      var p = emv('00', '01') + emv('26', emv('00', 'br.gov.bcb.pix') + emv('01', P.chave.trim())) + emv('52', '0000') + emv('53', '986') + emv('54', valor.toFixed(2)) + emv('58', 'BR') +
        emv('59', limpo(P.nome || A.nome, 25)) + emv('60', limpo(P.cidade || 'BRASILIA', 15)) + emv('62', emv('05', ref)) + '6304';
      codigoPix = p + crc16(p);
    } else codigoPix = 'DEMONSTRACAO - aqui entraria o Pix copia e cola de ' + reais(valor, true) + ' para a ' + A.nome + '.';
    var alvo = $('#pixQr');
    if (alvo && window.qrcode) { var q = qrcode(0, 'M'); q.addData(codigoPix); q.make(); alvo.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); alvo.classList.toggle('demo', !tem); }
    $('#copiaPix').addEventListener('click', function () {
      copiar(codigoPix).then(function () { avisar(tem ? 'Pix copiado. Cole no app do seu banco.' : 'Demonstração: com a chave da profissional, aqui copia o Pix com o valor certo.'); });
    });
  }

  function mensagem(b) {
    var lista = b.servicos.map(function (id) { return SV[id]; });
    var L = [];
    if (S.remarcar) L.push('Oi, ' + PN + '! Aqui é ' + b.nome + '. Preciso remarcar meu horário de ' + diaFixo(S.remarcar.dia) + ' às ' + horaTxt(S.remarcar.hora) + '. Pode ser neste?');
    else L.push('Oi, ' + PN + '! Quero marcar um horário pela sua página.');
    L.push('');
    L.push('*Serviço:* ' + nomesServ(lista, b.qtd) + ' (' + durTxt(b.dur) + ')');
    opcoesAtivasDe(b).forEach(function (o) {
      if (!b.op || !b.op[o.id]) return;
      var it = itemOp(o, b.op[o.id]), rot = o.rotulo || o.titulo.replace(/^Qual\s+/i, '').replace(/\?$/, '').replace(/^./, function (c) { return c.toUpperCase(); });
      L.push('*' + rot + ':* ' + b.op[o.id] + (it && it.preco ? ' (+ ' + reais(it.preco) + ')' : it && it.consultar ? ' (valor a combinar)' : ''));
    });
    L.push('*Dia:* ' + diaFixo(b.dia) + ' às ' + horaTxt(b.hora));
    if (A.domicilio && A.domicilio.ativo) L.push('*Onde:* ' + (b.local === 'casa' ? 'na minha casa, ' + b.bairro : 'no seu espaço'));
    L.push('*Nome:* ' + b.nome + (S.primeira === true ? ' (primeira vez)' : S.primeira === false ? ' (já sou cliente)' : ''));
    if (S.obs.trim()) L.push('*Obs.:* ' + S.obs.trim());
    if (S.ref != null && TR[S.ref]) L.push('*Referência:* foto ' + (S.ref + 1) + ' da sua página (' + TR[S.ref].tag + ')');
    L.push('*Total:* ' + reais(b.total) + (temConsulta(b) ? ' + o que for a combinar' : ''));
    if (b.sinal) L.push('', S.remarcar ? 'O sinal que já paguei fica para esta nova data.' : 'Vou pagar o sinal de ' + reais(b.sinal, true) + ' no Pix' + (A.sinal.chave && A.sinal.chave.trim() ? '' : ' assim que você me passar a chave') + ' e mando o comprovante aqui.');
    if (A.aceite && !S.remarcar) L.push('', 'Li e concordo com a política de agendamento.');
    L.push('', 'Pode confirmar?');
    return L.join('\n');
  }
  function confirmar() {
    var b = reservaAtual();
    try {
      localStorage.setItem(CHAVE, JSON.stringify(b));
      localStorage.setItem(CHAVE_CLI, JSON.stringify({ nome: b.nome, bairro: b.bairro }));
    } catch (e) {}
    if (S.remarcar) { var o = S.remarcar; OCUP[o.dia] = (OCUP[o.dia] || []).filter(function (x) { return !(x[0] === o.hora && x[1] === o.hora + o.dur); }); }
    ocupar(b.dia, b.hora, b.hora + b.dur);
    enviar(mensagem(b));
    feito = b; S.enviado = true;
    S.sel = []; S.op = {}; S.qtd = {}; S.hora = null; S.obs = ''; S.ref = null; S.remarcar = null; S.primeira = false;
    desenharSel(); desenharMeu(); desenharStatus();
    irPara(4);
  }

  /* passo 4: pronto + calendário + lembrete da manutenção */
  function passoPronto() {
    var b = feito || salvo(); if (!b) { fecharFolha(); return; }
    var lista = b.servicos.map(function (id) { return SV[id]; }).filter(Boolean);
    var rt = lista.reduce(function (m, s) { return Math.max(m, s.retorno || 0); }, 0);
    titulo.textContent = S.enviado ? 'Pedido enviado!' : 'Seu horário';
    corpo.innerHTML = cartao(b, 'enviado') +
      '<p class="pronto-txt">A ' + esc(PN) + ' confirma pelo WhatsApp. Seu horário fica salvo nesta página: se precisar remarcar ou desmarcar, é só abrir o link de novo.</p>' +
      '<p class="pronto-rot">Pôr na sua agenda, com lembrete</p>' +
      '<div class="cal"><a class="btn btn-linha" id="calGoogle" target="_blank" rel="noopener">Google Agenda</a><button type="button" class="btn btn-linha" id="calIcs">iPhone e outros</button></div>' +
      (rt ? '<div class="volta"><p><b>Lembrete da manutenção</b> ' + diaNome(somaDias(b.dia, rt)) + ', ' + rt + ' dias depois. O celular te avisa para marcar de novo.</p><button type="button" class="btn btn-linha" id="calVolta">Salvar lembrete</button></div>' : '');
    var ev = evento(b, lista);
    $('#calGoogle').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(ev.titulo) + '&dates=' + ev.ini + '/' + ev.fim + '&details=' + encodeURIComponent(ev.desc) + '&location=' + encodeURIComponent(ev.lugar);
    $('#calIcs').addEventListener('click', function () { baixarIcs(ev, 'horario-' + b.dia + '.ics', ['-P1D', '-PT2H']); });
    if (rt) $('#calVolta').addEventListener('click', function () {
      var d = somaDias(b.dia, rt), base = { dia: d, hora: 600, dur: 15 };
      var ev2 = evento(base, lista, 'Hora de marcar com a ' + PN, 'Já faz ' + rt + ' dias do seu ' + nomesServ(lista).toLowerCase() + '. Marque pelo link: ' + location.href.split('#')[0]);
      baixarIcs(ev2, 'lembrete-' + d + '.ics', ['PT0M']);
    });
    pe.innerHTML = '<button type="button" class="btn btn-cheio largo" data-fechar>Fechar</button>';
  }
  function utc(dia, min) { var p = partes(dia); return new Date(Date.UTC(p.a, p.m - 1, p.d, 0, min + 180)).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''); } // Brasília = UTC-3
  function evento(b, lista, tit, desc) {
    var E = A.endereco || {};
    return {
      titulo: tit || nomesServ(lista) + ' com ' + A.nome,
      ini: utc(b.dia, b.hora), fim: utc(b.dia, b.hora + b.dur),
      desc: desc || 'Horário marcado pela página da ' + A.nome + '. Para remarcar ou desmarcar: ' + location.href.split('#')[0],
      lugar: b.local === 'casa' ? (b.bairro || 'Na minha casa') : (E.regiao || A.lugar)
    };
  }
  function baixarIcs(ev, nome, alarmes) {
    var l = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Agenda na bio//PT', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
      'UID:' + ev.ini + '-' + A.id + '@agenda', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''),
      'DTSTART:' + ev.ini, 'DTEND:' + ev.fim, 'SUMMARY:' + ev.titulo, 'DESCRIPTION:' + ev.desc.replace(/\n/g, '\\n'), 'LOCATION:' + ev.lugar];
    alarmes.forEach(function (t) { l.push('BEGIN:VALARM', 'TRIGGER:' + t, 'ACTION:DISPLAY', 'DESCRIPTION:' + ev.titulo, 'END:VALARM'); });
    l.push('END:VEVENT', 'END:VCALENDAR');
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([l.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
    a.download = nome; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  /* ---------- WhatsApp (ou a prévia, no modo demonstração) ---------- */
  function enviar(txt) {
    if (DEMO) { mostrarPrevia(txt); return; }
    var url = waBase + '?text=' + encodeURIComponent(txt);
    var w = window.open(url, '_blank'); if (!w) location.href = url;
  }
  var previa = $('#previa'), textoPrevia = '';
  function mostrarPrevia(txt) {
    textoPrevia = txt;
    $('#previaAvatar').src = A.avatar; $('#previaNome').textContent = A.nome;
    $('#previaTexto').innerHTML = esc(txt).replace(/\*([^*\n]+)\*/g, '<b>$1</b>') + '<small>' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + ' ✓✓</small>';
    previa.hidden = false; travar(true); $('#previaOk').focus();
  }
  function fecharPrevia() { previa.hidden = true; travar(false); }
  // perfil real em prévia: a mensagem aparece antes e o botão abre o WhatsApp de verdade
  if (!A.ficticio) {
    $('.previa-nota').textContent = 'Prévia: confira a mensagem. O botão abre o WhatsApp da ' + PN + ' com ela já escrita; só falta tocar em enviar.';
    $('#previaOk').textContent = 'Abrir no WhatsApp';
  }
  $('#previaOk').addEventListener('click', function () {
    if (!A.ficticio) { var url = waBase + '?text=' + encodeURIComponent(textoPrevia); var w = window.open(url, '_blank'); if (!w) location.href = url; }
    fecharPrevia();
  });
  previa.addEventListener('click', function (e) { if (e.target === previa) fecharPrevia(); });
  $('#previaCopiar').addEventListener('click', function () { copiar(textoPrevia).then(function () { avisar('Mensagem copiada.'); }); });

  /* ---------- utilidades ---------- */
  function copiar(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    var ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {} ta.remove(); return Promise.resolve();
  }
  var tAviso;
  function avisar(msg) { var a = $('#aviso'); a.textContent = msg; a.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(function () { a.classList.remove('on'); }, 3200); }

  /* ---------- planilha do Google (horários ocupados que a profissional atualiza do celular) ---------- */
  function dataDe(s) { s = s.trim(); var m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); return m ? m[3] + '-' + pad(+m[2]) + '-' + pad(+m[1]) : /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : null; }
  if (A.planilha) {
    fetch(A.planilha).then(function (r) { return r.text(); }).then(function (txt) {
      txt.split(/\r?\n/).slice(1).forEach(function (linha) {
        var c = linha.split(/[,;\t]/), d = dataDe(c[0] || ''); if (!d) return;
        var ini = (c[1] || '').trim(), fim = (c[2] || '').trim();
        ocupar(d, ini ? hm(ini) : 0, fim ? hm(fim) : ini ? hm(ini) + A.passo : 1440);
      });
      desenharStatus(); if (!folha.hidden && S.passo === 1) passoQuando();
    }).catch(function () {});
  }

  desenharSel(); desenharMeu();

  /* link direto para um serviço (bom para stories): ?s=m2 ou ?s=c1,x1 já abre a agenda */
  var pre = (new URLSearchParams(location.search).get('s') || '').split(',').filter(function (id) { return SV[id]; });
  if (pre.length) { S.sel = pre; desenharSel(); setTimeout(function () { abrirFolha(1); }, 350); }
})();
