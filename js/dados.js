/* =========================================================================
   AGENDA NA BIO · dados da profissional
   Tudo o que muda de uma cliente para outra fica AQUI. A página (agenda.js)
   só lê este arquivo. Para outra profissional: troque os textos, as fotos e
   o WhatsApp do perfil (os modelos fictícios de manicure e cílios estão no
   histórico do git, no primeiro commit). Com os horários reais, demo: false.

   Horários: cada dia da semana (0 = domingo … 6 = sábado) tem uma lista de
   faixas ['09:00','12:00']. Dia sem faixa = folga. O almoço é o buraco entre
   duas faixas.
   Ocupados: horários já marcados, que somem da agenda. Dá para manter aqui
   ou numa planilha do Google publicada como CSV (colunas: data, inicio, fim;
   sem inicio = dia inteiro fechado). Ponha o link em `planilha`.
   ========================================================================= */
window.AGENDA_PERFIS = {

  /* ------------------------------------------- RUTHI SOUSA (perfil real)
     Do Instagram @ruthi.nails e da tabela de valores, do protocolo e da
     política que ela mesma divulga (recebidos em 2026-12-02).
     AINDA ESTIMADO: horários de atendimento, tempo do banho de gel, da
     blindagem e da remoção, e a chave Pix do sinal. As decorações entram
     nas 2h a 2h30 da aplicação/manutenção (dur: 0).       */
  ruthi: {
    demo: true,                    // agenda simulada + prévia da mensagem (tirar quando os horários forem os dela)
    aviso: 'Prévia feita para a Ruthi. Os horários livres ainda são de exemplo.',
    id: 'ruthi-nails',
    nome: 'Ruthi Sousa',
    primeiroNome: 'Ruthi',
    profissao: 'Nail designer',
    lugar: 'Ceilândia Norte · DF',
    bio: 'Especialista no molde F1: unha alongada, fina e resistente, no formato que é a sua cara. Escolha o serviço e o horário aqui mesmo.',
    retrato: 'img/ruthi/capa.webp',
    retratoPosicao: '50% 50%',
    avatar: 'img/ruthi/avatar.webp',
    capaComAvatar: true,           // a capa é um trabalho dela; o rosto entra no círculo
    monograma: { letras: 'Rs', topo: 'RUTHI SOUSA', base: 'NAIL DESIGNER' },
    whatsapp: '5561994070954',
    instagram: 'ruthi.nails',
    fatos: ['<b>Especialista</b> no molde F1', '<b>Cutilagem russa</b> inclusa', '<b>Almond, quadrada, bailarina</b> e stiletto'],
    selos: ['Molde F1', 'Cutilagem russa, na tesoura', 'Não trabalha com esmaltação tradicional'],

    tema: { cor: '#9a4d67', corEscura: '#6b2e44', fundo: '#f8eff1', papel: '#fffafb', tinta: '#2c1a21' },

    horarios: {                    // ESTIMATIVA: confirmar com a Ruthi
      0: [],
      1: [['09:00', '12:00'], ['13:00', '19:00']],
      2: [['09:00', '12:00'], ['13:00', '19:00']],
      3: [['09:00', '12:00'], ['13:00', '19:00']],
      4: [['09:00', '12:00'], ['13:00', '19:00']],
      5: [['09:00', '12:00'], ['13:00', '19:00']],
      6: [['09:00', '15:00']]
    },
    passo: 30,
    antecedencia: 180,
    diasAFrente: 21,
    folgas: ['2026-12-25', '2027-01-01'],
    ocupados: [],
    planilha: '',

    domicilio: { ativo: false },
    /* Sinal fixo só na aplicação (cliente nova). Sem chave, a Ruthi manda o Pix na confirmação. */
    sinal: { ativo: true, valor: 30, para: ['f1'], chave: '', nome: 'RUTHI SOUSA', cidade: 'BRASILIA',
      nota: 'Só para aplicação (cliente nova). É abatido do valor no dia. Cancelou ou faltou: o sinal não volta. Remarcou com 24 horas de aviso: ele vale para a nova data.' },
    endereco: { publico: false, regiao: 'Condomínio Privê, Ceilândia Norte - DF', texto: 'Atendo no Condomínio Privê, em Ceilândia Norte. O endereço completo vai na confirmação, pelo WhatsApp.' },
    pagamento: 'Pix ou dinheiro. Débito e crédito com a taxa da maquininha.',
    regras: [
      'Pix ou dinheiro. Débito e crédito com a taxa da maquininha.',
      'Aplicação e manutenção levam de 2h a 2h30. Venha com calma.',
      'Tolerância de 15 minutos de atraso, com aviso. Depois disso, o horário é remarcado.',
      'Venha sem esmalte tradicional e sem base nas unhas.'
    ],
    aceite: 'Li o protocolo e a política de agendamento',
    avisoDesmarcar: 'Desmarcar com menos de 24 horas de aviso: na aplicação o sinal não volta; na manutenção é cobrado o sinal de R$ 30 para remarcar.',

    categorias: [
      { id: 'molde', nome: 'Molde F1' },
      { id: 'natural', nome: 'Unha natural' },
      { id: 'decor', nome: 'Decorações' },
      { id: 'extras', nome: 'Outros' }
    ],
    servicos: [
      { id: 'f1', cat: 'molde', nome: 'Aplicação no molde F1', desc: 'Unha alongada, fina e resistente, no formato que você escolher. Leva de 2h a 2h30.', dur: 150, preco: 120, destaque: 'Especialidade', retorno: 25 },
      { id: 'm30', cat: 'molde', nome: 'Manutenção até 30 dias', desc: 'Até 30 dias depois da aplicação ou da última manutenção.', dur: 150, preco: 90, retorno: 25 },
      { id: 'm40', cat: 'molde', nome: 'Manutenção de 31 a 40 dias', desc: 'Passou dos 30 dias? É esta.', dur: 150, preco: 100, retorno: 25 },
      { id: 'mo', cat: 'molde', nome: 'Manutenção de outra profissional', desc: 'Alongamento feito em outro lugar.', dur: 150, preco: 100, retorno: 25 },
      { id: 'bg', cat: 'natural', nome: 'Banho de gel', desc: 'Gel por cima da sua unha natural: mais força e brilho, sem alongar.', dur: 90, preco: 80, retorno: 25 },
      { id: 'bl', cat: 'natural', nome: 'Blindagem + esmaltação', desc: 'Proteção na unha natural, já com a esmaltação em gel.', dur: 90, preco: 60, retorno: 25 },
      { id: 'd1', cat: 'decor', nome: 'Esmaltação em gel / decoração superficial', desc: 'Cor em gel ou decoração simples por cima.', dur: 0, preco: 25, extra: true },
      { id: 'd2', cat: 'decor', nome: 'Encapsulada', desc: 'Em todas as unhas.', dur: 0, preco: 30, extra: true },
      { id: 'd3', cat: 'decor', nome: 'Babyboomer', desc: 'Em todas as unhas.', dur: 0, preco: 30, extra: true },
      { id: 'd4', cat: 'decor', nome: 'Babycolor / babyglitter', desc: 'Em todas as unhas.', dur: 0, preco: 35, extra: true },
      { id: 'd5', cat: 'decor', nome: 'Mix de decorações', desc: 'Mande a referência: o valor é combinado com a Ruthi.', dur: 0, preco: null, consultar: true, extra: true },
      { id: 'tf', cat: 'extras', nome: 'Troca de formato na manutenção', desc: 'Quer mudar o formato? Junto com a manutenção.', dur: 0, preco: 10, extra: true },
      { id: 'ru', cat: 'extras', nome: 'Reposição de unha', desc: 'Preço por unha. Escolha quantas.', dur: 10, preco: 10, unidade: 'unha', extra: true },
      { id: 'rm', cat: 'extras', nome: 'Remoção', desc: 'Tira o alongamento ou o gel sem machucar a unha natural.', dur: 40, preco: 40 }
    ],

    /* Escolha visual que entra na mensagem (aparece só para os serviços em `para`) */
    opcoes: [
      { id: 'formato', titulo: 'Qual formato?', para: ['f1', 'm30', 'm40', 'mo', 'tf'], itens: [
        { nome: 'Almond', forma: 'almond' },
        { nome: 'Quadrada', forma: 'quadrada' },
        { nome: 'Bailarina', forma: 'bailarina' },
        { nome: 'Stiletto', forma: 'stiletto' },
        { nome: 'Me ajuda a escolher', forma: 'duvida' }
      ] }
    ],

    trabalhos: [
      { img: 'img/ruthi/almond-francesinha-dourada.webp', alt: 'Almond com francesinha fina e filete dourado', tag: 'Almond', servico: 'f1', formato: 'Almond' },
      { img: 'img/ruthi/stiletto-pink.webp', alt: 'Stiletto nude com francesinha pink e dourada', tag: 'Stiletto', servico: 'f1', formato: 'Stiletto' },
      { img: 'img/ruthi/bailarina-vermelha.webp', alt: 'Bailarina com francesinha vermelha', tag: 'Bailarina', servico: 'f1', formato: 'Bailarina' },
      { img: 'img/ruthi/quadrada-azul.webp', alt: 'Quadrada longa azul com decoração', tag: 'Quadrada', servico: 'f1', formato: 'Quadrada' },
      { img: 'img/ruthi/almond-folha.webp', alt: 'Almond branco leitoso com folha desenhada', tag: 'Almond', servico: 'f1', formato: 'Almond' },
      { img: 'img/ruthi/stiletto-cromado.webp', alt: 'Stiletto nude com pontas cromadas e pedraria', tag: 'Stiletto', servico: 'f1', formato: 'Stiletto' },
      { img: 'img/ruthi/quadrada-francesinha.webp', alt: 'Quadrada com francesinha branca clássica', tag: 'Quadrada', servico: 'f1', formato: 'Quadrada' },
      { img: 'img/ruthi/stiletto-coracoes.webp', alt: 'Stiletto com corações vermelhos', tag: 'Stiletto', servico: 'f1', formato: 'Stiletto' },
      { img: 'img/ruthi/almond-decorada.webp', alt: 'Almond nude com desenhos delicados', tag: 'Almond', servico: 'f1', formato: 'Almond' },
      { img: 'img/ruthi/almond-preto-prata.webp', alt: 'Almond com francesinha preta e prata', tag: 'Almond', servico: 'f1', formato: 'Almond' },
      { img: 'img/ruthi/almond-azul-flores.webp', alt: 'Almond azul com flores', tag: 'Almond', servico: 'f1', formato: 'Almond' },
      { img: 'img/ruthi/quadrada-preta.webp', alt: 'Quadrada preta e nude', tag: 'Quadrada', servico: 'f1', formato: 'Quadrada' }
    ],
    /* Reels: a capa fica aqui e o toque abre o vídeo no Instagram */
    videos: [
      { capa: 'img/ruthi/video-1.webp', link: 'https://www.instagram.com/reel/DfHrXKsxyAx/', legenda: 'Acertando aqui, o resto eu resolvo' },
      { capa: 'img/ruthi/video-2.webp', link: 'https://www.instagram.com/reel/DeVoMMBx4GF/', legenda: 'Não dá pra desistir' }
    ],
    /* Antes e depois: { antes: 'img/...', depois: 'img/...', legenda: '...' } — aguardando as fotos */
    antesDepois: [],

    /* Protocolo de atendimento (dela) */
    antes: [
      ['', 'Reserve de 2h a 2h30', 'É o tempo da aplicação e da manutenção. Organize o seu dia e venha tranquila.'],
      ['', 'Tolerância de 15 minutos', 'Com aviso. Passou disso, o horário é remarcado e vale a regra de não comparecimento.'],
      ['', 'Venha sem esmalte', 'Nada de esmalte tradicional nem base nas unhas.'],
      ['', 'Venha sozinha, se der', 'Evite trazer acompanhantes para ficar no local, principalmente crianças e homens.'],
      ['', 'Cutilagem inclusa', 'Feita na tesoura (cutilagem russa). Se for tirar a cutícula antes, faça pelo menos 3 dias antes.'],
      ['', 'Respeite o prazo da manutenção', 'Ela não se responsabiliza por danos nas unhas naturais causados por falta de manutenção. A página te lembra na hora certa.']
    ],
    /* Política de agendamento (dela) */
    politica: [
      ['Aplicação (cliente nova)', 'Sinal de R$ 30 para agendar, abatido do valor final no dia do atendimento.'],
      ['Cancelou ou não veio', 'O sinal não é devolvido nem reaproveitado em outro agendamento.'],
      ['Remarcou com 24 horas de aviso', 'O sinal vale para a nova data.'],
      ['Manutenção', 'Sem sinal antecipado. Mas, se cancelar sem 24 horas de aviso ou não vier, é cobrado o sinal de R$ 30 para remarcar.'],
      ['Imprevistos', 'Exceções são avaliadas uma a uma. Antes de agendar, confira se vai poder vir no dia.']
    ],
    depoimentos: [],
    duvidas: [
      ['O que é o molde F1?', 'É uma técnica de alongamento com um molde que dá o formato e a curvatura da unha. Ela fica fina, natural e bem resistente.'],
      ['Qual manutenção eu marco?', 'Conte os dias desde a aplicação ou a última manutenção: até 30 dias, R$ 90; de 31 a 40 dias, R$ 100. Se o alongamento foi feito em outro lugar, é a “manutenção de outra profissional”.'],
      ['Vocês fazem esmaltação tradicional?', 'Não. Só esmaltação em gel, blindagem, banho de gel e alongamento no molde F1.'],
      ['Como sei que o horário está confirmado?', 'Seu pedido chega no WhatsApp da Ruthi e ela confirma por lá. Na aplicação, o horário fica garantido depois do sinal.'],
      ['E se eu precisar desmarcar?', 'Abra este link de novo: seu horário fica salvo aqui. Toque em “Desmarcar” ou “Remarcar” e a mensagem sai pronta. Lembre do prazo de 24 horas.']
    ]
  }
};

/* Qual perfil abrir: ?p=chave na URL, senão o primeiro. */
(function () {
  var chaves = Object.keys(window.AGENDA_PERFIS);
  var p = new URLSearchParams(location.search).get('p');
  window.AGENDA_CHAVE = chaves.indexOf(p) >= 0 ? p : chaves[0];
  window.AGENDA = window.AGENDA_PERFIS[window.AGENDA_CHAVE];
})();
