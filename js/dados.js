/* =========================================================================
   AGENDA NA BIO · dados da profissional
   Tudo o que muda de uma cliente para outra fica AQUI. A página (agenda.js)
   só lê este arquivo. Para uma profissional de verdade: deixe só um perfil
   em PERFIS, troque os textos, as fotos e o WhatsApp, e ponha demo: false.

   Horários: cada dia da semana (0 = domingo … 6 = sábado) tem uma lista de
   faixas ['09:00','12:00']. Dia sem faixa = folga. O almoço é o buraco entre
   duas faixas.
   Ocupados: horários já marcados, que somem da agenda. Dá para manter aqui
   ou numa planilha do Google publicada como CSV (colunas: data, inicio, fim;
   sem inicio = dia inteiro fechado). Ponha o link em `planilha`.
   ========================================================================= */
window.AGENDA_PERFIS = {

  /* ------------------------------------------------------------ MANICURE */
  unhas: {
    demo: true,
    ficticio: true,
    id: 'camila-nails',
    nome: 'Camila Rocha',
    primeiroNome: 'Camila',
    profissao: 'Nail designer',
    lugar: 'Taguatinga Norte · DF',
    bio: 'Unha bem-feita que dura e não descasca. Atendo com hora marcada no meu espaço ou na sua casa.',
    retrato: 'img/camila-retrato.webp',
    avatar: 'img/camila-avatar.webp',
    whatsapp: '5561900000000',          // só números, com 55 + DDD
    instagram: 'camila.nails.exemplo',
    nota: 4.9, avaliacoes: 214, desde: 2019,
    selos: ['Material esterilizado na autoclave', 'Lixa e palito descartáveis', 'Atendo em casa'],

    tema: { cor: '#8a2c3f', corEscura: '#5f1a29', fundo: '#f7f1ec', papel: '#fffaf4', tinta: '#2a1c1e' },
    emoji: '💅',

    horarios: {
      0: [],
      1: [['09:00', '12:00'], ['13:00', '19:00']],
      2: [['09:00', '12:00'], ['13:00', '19:00']],
      3: [['09:00', '12:00'], ['13:00', '19:00']],
      4: [['09:00', '12:00'], ['13:00', '20:00']],
      5: [['09:00', '12:00'], ['13:00', '20:00']],
      6: [['08:00', '14:00']]
    },
    passo: 30,               // de quanto em quanto tempo começa um horário (min)
    antecedencia: 120,       // não deixa marcar para daqui a menos de X min
    diasAFrente: 21,
    folgas: ['2026-12-25', '2027-01-01'],
    ocupados: [],            // { data: '2026-12-03', ini: '14:00', fim: '15:30' }
    planilha: '',

    domicilio: { ativo: true, taxa: 15, regioes: 'Taguatinga, Águas Claras e Ceilândia' },
    sinal: { ativo: false, percentual: 0, chave: '', nome: '', cidade: 'BRASILIA' },
    endereco: { publico: false, regiao: 'Taguatinga Norte, Brasília - DF', texto: 'Espaço em casa, na Taguatinga Norte. O endereço certinho vai na confirmação.' },
    pagamento: 'Pix, cartão ou dinheiro, no fim do atendimento.',

    categorias: [
      { id: 'maos', nome: 'Mãos' },
      { id: 'pes', nome: 'Pés' },
      { id: 'combos', nome: 'Combos' },
      { id: 'alongamento', nome: 'Alongamento' },
      { id: 'extras', nome: 'Extras' }
    ],
    servicos: [
      { id: 'm1', cat: 'maos', nome: 'Manicure tradicional', desc: 'Cutilagem, lixa e esmaltação na cor que você quiser.', dur: 45, preco: 30 },
      { id: 'm2', cat: 'maos', nome: 'Esmaltação em gel', desc: 'Brilho de unha feita por até 3 semanas, sem lascar.', dur: 60, preco: 60, destaque: 'Mais pedido', retorno: 21 },
      { id: 'm3', cat: 'maos', nome: 'Blindagem', desc: 'Camada de gel por cima da sua unha. Para quem quer deixar crescer.', dur: 75, preco: 75, retorno: 21 },
      { id: 'p1', cat: 'pes', nome: 'Pedicure tradicional', desc: 'Cutilagem, lixa, hidratação rápida e esmaltação.', dur: 50, preco: 35 },
      { id: 'p2', cat: 'pes', nome: 'Spa dos pés', desc: 'Escalda-pés, esfoliação, lixa nos calcanhares e hidratação.', dur: 70, preco: 60 },
      { id: 'c1', cat: 'combos', nome: 'Pé + mão tradicional', desc: 'Os dois juntos, com desconto.', dur: 90, preco: 60, de: 65, destaque: 'Economize R$ 5' },
      { id: 'c2', cat: 'combos', nome: 'Gel nas mãos + pedicure', desc: 'Mão em gel que dura e pé feito no mesmo horário.', dur: 110, preco: 85, de: 95, retorno: 21 },
      { id: 'a1', cat: 'alongamento', nome: 'Alongamento em fibra de vidro', desc: 'Unha longa, fina e natural. Formato à sua escolha.', dur: 150, preco: 150, retorno: 21 },
      { id: 'a2', cat: 'alongamento', nome: 'Manutenção do alongamento', desc: 'De 15 a 21 dias depois da aplicação.', dur: 90, preco: 90, retorno: 21 },
      { id: 'x1', cat: 'extras', nome: 'Nail art', desc: 'Desenho, francesinha ou pedraria em até 4 unhas.', dur: 20, preco: 15, extra: true },
      { id: 'x2', cat: 'extras', nome: 'Remoção de gel', desc: 'Tira o gel antigo sem machucar a unha.', dur: 20, preco: 15, extra: true }
    ],

    trabalhos: [
      { img: 'img/unha-floral.webp', alt: 'Unhas nude com flores delicadas', tag: 'Decorada', servico: 'm2' },
      { img: 'img/unha-lilas.webp', alt: 'Unhas lilás em gel, formato amendoado', tag: 'Gel', servico: 'm2' },
      { img: 'img/unha-vermelha-branca.webp', alt: 'Unhas vermelhas com detalhe branco', tag: 'Decorada', servico: 'm2' },
      { img: 'img/unha-glitter-rosa.webp', alt: 'Unhas rosa com glitter', tag: 'Gel', servico: 'm2' },
      { img: 'img/unha-pastel.webp', alt: 'Unhas em tons pastel, uma de cada cor', tag: 'Tradicional', servico: 'm1' },
      { img: 'img/unha-rosa-anel.webp', alt: 'Unhas rosa com nail art', tag: 'Decorada', servico: 'm2' },
      { img: 'img/unha-nude.webp', alt: 'Unhas curtas nude', tag: 'Blindagem', servico: 'm3' },
      { img: 'img/unha-glitter-vermelho.webp', alt: 'Alongamento vermelho com glitter', tag: 'Alongamento', servico: 'a1' },
      { img: 'img/unha-minimal.webp', alt: 'Unhas com desenho minimalista', tag: 'Decorada', servico: 'm2' }
    ],

    antes: [
      ['🕘', 'Chegue no horário', 'Tolerância de 15 minutos. Depois disso, eu remarco.'],
      ['💬', 'Leve a referência', 'Tem foto da unha que você quer? Manda junto no WhatsApp.'],
      ['🔁', 'Precisou desmarcar?', 'Avise com 24 horas de antecedência, direto por esta página.'],
      ['💳', 'Pagamento', 'Pix, cartão ou dinheiro, no fim do atendimento.']
    ],
    depoimentos: [
      ['Faço gel com a Camila há 1 ano e nunca descascou antes de 3 semanas. E agora marco pelo link, sem ficar esperando resposta.', 'Larissa', 'Esmaltação em gel'],
      ['Ela vem aqui em casa no sábado de manhã. Mão e pé enquanto as crianças brincam. Salvou minha vida.', 'Patrícia', 'Pé + mão em casa'],
      ['Cheguei com a unha toda roída e ela fez blindagem. Hoje minha unha cresceu de verdade.', 'Renata', 'Blindagem']
    ],
    duvidas: [
      ['Como sei que o horário está confirmado?', 'Seu pedido chega no meu WhatsApp e eu confirmo por lá, geralmente em poucos minutos. Os horários que aparecem aqui já são os livres.'],
      ['Atende em casa?', 'Sim, em Taguatinga, Águas Claras e Ceilândia. A taxa de deslocamento é R$ 15 e já aparece no total.'],
      ['Quanto tempo dura o gel?', 'De 3 a 4 semanas, dependendo do seu dia a dia. Para tirar, é só marcar a remoção (ou a remoção + nova aplicação).'],
      ['E se eu precisar desmarcar?', 'Depois de marcar, seu horário fica salvo nesta página. É só abrir o link de novo e tocar em “Desmarcar” ou “Remarcar”. A mensagem sai pronta.']
    ]
  },

  /* --------------------------------------------------------- CÍLIOS */
  cilios: {
    demo: true,
    ficticio: true,
    id: 'bia-lash',
    nome: 'Bia Lacerda',
    primeiroNome: 'Bia',
    profissao: 'Lash designer',
    lugar: 'Águas Claras · DF',
    bio: 'Extensão de cílios leve, que não pesa e não estraga o fio natural. Um olhar feito para o seu rosto.',
    retrato: 'img/bia-retrato.webp',
    avatar: 'img/bia-avatar.webp',
    whatsapp: '5561900000001',
    instagram: 'bia.lash.exemplo',
    nota: 5.0, avaliacoes: 138, desde: 2021,
    selos: ['Cola hipoalergênica', 'Pinças esterilizadas', 'Maca confortável, ambiente climatizado'],

    tema: { cor: '#5b4334', corEscura: '#3b2a20', fundo: '#f4efe9', papel: '#fffbf6', tinta: '#221a15' },
    emoji: '✨',

    horarios: {
      0: [],
      1: [],
      2: [['09:00', '18:00']],
      3: [['09:00', '18:00']],
      4: [['09:00', '18:00']],
      5: [['09:00', '19:00']],
      6: [['09:00', '15:00']]
    },
    passo: 30,
    antecedencia: 180,
    diasAFrente: 28,
    folgas: ['2026-12-25', '2027-01-01'],
    ocupados: [],
    planilha: '',

    domicilio: { ativo: false },
    sinal: { ativo: true, percentual: 30, chave: '', nome: 'BIA LACERDA', cidade: 'BRASILIA' },
    endereco: { publico: true, regiao: 'Águas Claras, Brasília - DF', texto: 'Sala comercial em Águas Claras, a 2 minutos do metrô Arniqueiras. O número da sala vai na confirmação.' },
    pagamento: 'Sinal de 30% no Pix para garantir o horário. O resto no dia, no Pix ou cartão.',

    categorias: [
      { id: 'extensao', nome: 'Extensão' },
      { id: 'manutencao', nome: 'Manutenção' },
      { id: 'olhar', nome: 'Lifting e sobrancelha' },
      { id: 'extras', nome: 'Outros' }
    ],
    servicos: [
      { id: 'e1', cat: 'extensao', nome: 'Fio a fio', desc: 'Um fio sintético em cada fio natural. Efeito rímel, bem natural.', dur: 120, preco: 140, retorno: 18 },
      { id: 'e2', cat: 'extensao', nome: 'Volume brasileiro', desc: 'Fios em Y, mais cheio sem ficar pesado. O preferido das clientes.', dur: 120, preco: 160, destaque: 'Mais pedido', retorno: 18 },
      { id: 'e3', cat: 'extensao', nome: 'Volume russo', desc: 'Leques feitos à mão. Olhar marcado, de festa.', dur: 150, preco: 190, retorno: 18 },
      { id: 'mn1', cat: 'manutencao', nome: 'Manutenção', desc: 'Até 20 dias depois da aplicação. Depois disso, vira aplicação nova.', dur: 75, preco: 90, retorno: 18 },
      { id: 'l1', cat: 'olhar', nome: 'Lash lifting + tintura', desc: 'Curva e cor nos seus fios naturais. Dura de 6 a 8 semanas.', dur: 60, preco: 120, retorno: 45 },
      { id: 's1', cat: 'olhar', nome: 'Design de sobrancelha com henna', desc: 'Desenho no formato do seu rosto e henna para preencher.', dur: 45, preco: 45, retorno: 20 },
      { id: 'r1', cat: 'extras', nome: 'Remoção de extensão', desc: 'Sem puxar e sem perder fio natural.', dur: 30, preco: 30, extra: true }
    ],

    trabalhos: [
      { img: 'img/cilios-volume.webp', alt: 'Extensão de cílios em volume', tag: 'Volume brasileiro', servico: 'e2' },
      { img: 'img/cilios-close.webp', alt: 'Close de cílios com extensão fio a fio', tag: 'Fio a fio', servico: 'e1' },
      { img: 'img/cilios-escova.webp', alt: 'Escovinha penteando os cílios', tag: 'Manutenção', servico: 'mn1' },
      { img: 'img/cilios-procedimento.webp', alt: 'Aplicação de cílios em andamento', tag: 'Volume russo', servico: 'e3' },
      { img: 'img/cilios-cliente.webp', alt: 'Cliente deitada durante a aplicação', tag: 'Fio a fio', servico: 'e1' },
      { img: 'img/cilios-lifting.webp', alt: 'Lash lifting em andamento', tag: 'Lash lifting', servico: 'l1' },
      { img: 'img/cilios-aplicacao.webp', alt: 'Pinça aplicando um fio', tag: 'Volume brasileiro', servico: 'e2' },
      { img: 'img/cilios-pinca.webp', alt: 'Lash designer trabalhando com pinça', tag: 'Volume brasileiro', servico: 'e2' }
    ],

    antes: [
      ['👁️', 'Venha sem maquiagem', 'Nada de rímel ou delineador. Se vier, eu limpo antes, mas leva mais tempo.'],
      ['💧', 'Nas primeiras 24 horas', 'Não molhe os cílios, nada de sauna nem piscina.'],
      ['🔁', 'Manutenção a cada 15 a 20 dias', 'Quando marcar, a página já oferece o lembrete da próxima.'],
      ['📲', 'Sinal de 30%', 'Garante o seu horário. Se desmarcar com 24 horas de antecedência, ele vale para a nova data.']
    ],
    depoimentos: [
      ['Já fiz com outras e sempre ficava pesado. Com a Bia o volume brasileiro parece meu.', 'Juliana', 'Volume brasileiro'],
      ['A página já me lembrou da manutenção no dia 18. Nunca mais deixei passar dos 20 dias.', 'Amanda', 'Manutenção'],
      ['Durmo na maca toda vez, de tão tranquilo. E o lifting durou quase dois meses.', 'Carol', 'Lash lifting']
    ],
    duvidas: [
      ['Por que tem sinal?', 'Cada aplicação leva 2 horas da minha agenda. O sinal garante o seu horário e é descontado do valor no dia.'],
      ['Estraga o cílio natural?', 'Não, quando a aplicação é bem-feita e a manutenção fica em dia. Eu escolho a espessura certa para o seu fio.'],
      ['Posso fazer grávida?', 'Pode, com a cola hipoalergênica. Me avise no campo de observação.'],
      ['E se eu precisar desmarcar?', 'Abra este link de novo: seu horário fica salvo aqui. Toque em “Desmarcar” ou “Remarcar” e a mensagem sai pronta.']
    ]
  },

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
      ['', 'Respeite o prazo da manutenção', 'Unha sem manutenção pode danificar a unha natural. A página te lembra na hora certa.']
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

/* Qual perfil abrir: ?p=cilios na URL, senão o primeiro. */
(function () {
  var chaves = Object.keys(window.AGENDA_PERFIS);
  var p = new URLSearchParams(location.search).get('p');
  window.AGENDA_CHAVE = chaves.indexOf(p) >= 0 ? p : chaves[0];
  window.AGENDA = window.AGENDA_PERFIS[window.AGENDA_CHAVE];
})();
