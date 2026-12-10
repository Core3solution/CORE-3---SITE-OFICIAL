DC.register("Home", "#tpl-home", function (DCLogic, React) {

class Component extends DCLogic {
  I = n => `assets/icons/${n}.svg`;
  /* Contatos oficiais. Campo vazio = elemento oculto no site (não inventar dados).
     whatsapp: só dígitos com DDI+DDD, ex.: '5511999999999'. */
  CONTACT = { whatsapp: '5511959443337', email: 'c3tec.solution@gmail.com', instagram: 'https://www.instagram.com/core3.solutions/', linkedin: '', youtube: '', tiktok: '' };
  WA_TEXT = 'Olá! Vim pelo site da CORE 3 e gostaria de conversar.';
  /* Destino dos leads da CLARA: Netlify Forms, com aviso por e-mail configurado no painel (ver finishDiag e docs/deploy.md). */
  LEADS = { netlify: true, form: 'diagnostico-clara' };
  state = {
    isMobile: typeof window !== 'undefined' && window.innerWidth < 820,
    vw: typeof window !== 'undefined' ? window.innerWidth : 1440,
    menuOpen: false, navActive: '', secActive: 'inicio', hsPin: false, solIdx: 0, problem: 0, probHover: -1, adsDest: 0, solTab: 0, siteCat: 0, autoStep: -1, autoRunning: false,
    flowStep: 0, flowPaused: false, segment: 0, piloto: 0, pilotoP: 0.5, pM: 0, pSeen: [], agent: 1, faq: 0, toast: null,
    diagOpen: false, dStep: 0, dDone: false, dErr: '', dSent: false, dSending: false, dFail: false,
    d: { challenge: null, segment: null, size: null, q1: [], q2: null, name: '', company: '', phone: '', email: '', pref: 'WhatsApp', consent: false},
    chatTyping: true
  };
  pilotoRef = React.createRef();
  heroParallax = React.createRef();
  progRef = React.createRef();
  SECS = [['inicio', 'Início'], ['problemas', 'Problemas'], ['solucoes', 'Soluções'], ['operacao', 'Operação'], ['segmentos', 'Segmentos'], ['diagnostico', 'Diagnóstico'], ['faq', 'Dúvidas']];
  opRef = React.createRef();
  statsRef = React.createRef();
  formRef = React.createRef();
  statRefs = [React.createRef(), React.createRef(), React.createRef()];
  pilotoListRef = React.createRef();
  STATS = [
    { n: 79, t: 'já mantêm presença no WhatsApp ou Telegram', r: 'O canal já existe; organizar atendimento, histórico e resposta é o próximo passo.' },
    { n: 31, t: 'usam sistemas para organizar o relacionamento com clientes', r: 'Acompanhar contatos e oportunidades ainda não é rotina na maioria das empresas.' },
    { n: 17, t: 'utilizam tecnologias de inteligência artificial', r: 'Ainda há espaço para automatizar processos com estratégia e ganhar eficiência.' }
  ];
  PROB_BEN = [
    ['Mais visibilidade para apresentar sua empresa.', 'Mais confiança na primeira impressão.', 'Mais facilidade para receber contatos e orçamentos.'],
    ['Alcance pessoas com interesse nos seus produtos ou serviços.', 'Direcione contatos ao seu site, WhatsApp ou estabelecimento.', 'Acompanhe o desempenho dos anúncios.'],
    ['Histórico de conversas e solicitações.', 'Cadastros e etapas organizados em fluxos digitais.', 'Menos retrabalho e contatos esquecidos.'],
    ['Informações centralizadas.', 'Indicadores mais acessíveis.', 'Mais clareza para tomar decisões.']
  ];

  PROBLEMS = [
    { chal: 0, cta: 'Quero colocar minha empresa no digital', sol: 'Seu site deixa de ser vitrine parada e passa a trabalhar pelo seu negócio.', text: 'Criamos sites profissionais que apresentam sua empresa com clareza, transmitem confiança e facilitam o contato de quem procura seus produtos ou serviços.', chips: [['Sites', 'monitor', '#sol-sites'], ['Presença digital', 'globe', '#solucoes']] },
    { chal: 0, cta: 'Quero atrair mais clientes', sol: 'Coloque seu negócio na frente de quem pode se tornar seu cliente.', text: 'Criamos e gerenciamos campanhas no Google, Instagram e Facebook para alcançar pessoas interessadas no que você oferece e direcioná-las ao seu site, WhatsApp ou loja física.', chips: [['Tráfego pago', 'target', '#solucoes'], ['Google Ads', 'globe', '#solucoes'], ['Meta Ads', 'instagram', '#solucoes']] },
    { chal: 0, cta: 'Quero organizar meu atendimento', sol: 'Organize o atendimento e tire a rotina do papel.', text: 'Reúna contatos, acompanhe solicitações e transforme atividades manuais em fluxos digitais, para sua equipe atender com mais organização e menos retrabalho.', chips: [['Atendimento', 'message-square', '#sol-auto'], ['Processos digitais', 'file-text', '#sol-auto'], ['Automação', 'zap', '#sol-auto']] },
    { chal: 3, cta: 'Quero organizar minha empresa', sol: 'Enxergue sua operação com mais clareza.', text: 'Organize informações sobre clientes, vendas, compras, estoque e financeiro para acompanhar melhor o que acontece no seu negócio.', chips: [['Sistema de gestão', 'layout-dashboard', '#sol-gestao'], ['Operação conectada', 'layers', '#operacao']] }
  ];
  MODULES = [
    { label: 'Clientes', icon: 'users', desc: 'Cadastro e histórico de cada cliente.', kpis: [['128', 'clientes cadastrados'], ['14', 'novos no mês'], ['32', 'retornos agendados']], rows: [['Cliente A', 'Orçamento enviado', 'Hoje'], ['Cliente B', 'Atendimento concluído', 'Ontem'], ['Cliente C', 'Aguardando retorno', '2 dias']] },
    { label: 'Vendas', icon: 'shopping-cart', desc: 'Pedidos, propostas e acompanhamento.', kpis: [['46', 'pedidos no mês'], ['R$ 280', 'ticket médio'], ['12', 'propostas abertas']], rows: [['Pedido 1042', 'Pago', 'R$ 420'], ['Pedido 1041', 'Em separação', 'R$ 190'], ['Proposta 88', 'Em negociação', 'R$ 1.200']] },
    { label: 'Compras', icon: 'shopping-bag', desc: 'Pedidos a fornecedores e recebimentos.', kpis: [['8', 'pedidos a fornecedores'], ['3', 'em trânsito'], ['5', 'recebidos']], rows: [['Fornecedor A', 'Em trânsito', 'Sex.'], ['Fornecedor B', 'Recebido', 'Ontem'], ['Fornecedor C', 'Aguardando cotação', '—']] },
    { label: 'Estoque', icon: 'package', desc: 'Entradas, saídas e alertas de reposição.', kpis: [['312', 'itens ativos'], ['6', 'abaixo do mínimo'], ['54', 'movimentações']], rows: [['Produto A', '4 unidades', 'Repor'], ['Produto B', '38 unidades', 'Ok'], ['Produto C', '2 unidades', 'Repor']] },
    { label: 'Financeiro', icon: 'wallet', desc: 'Contas a pagar, a receber e saldo.', kpis: [['R$ 18,4 mil', 'entradas'], ['R$ 11,2 mil', 'saídas'], ['R$ 7,2 mil', 'saldo do mês']], rows: [['Aluguel', 'Vence em 3 dias', 'R$ 2.400'], ['Pedido 1042', 'Recebido', 'R$ 420'], ['Fornecedor A', 'Agendado', 'R$ 1.150']] },
    { label: 'Resultados', icon: 'trending-up', desc: 'Visão geral do desempenho da empresa.', kpis: [['+12%', 'vendas vs. mês anterior'], ['3,1x', 'giro de estoque'], ['92%', 'contas em dia']], bars: [[38, 'Jan'], [52, 'Fev'], [47, 'Mar'], [64, 'Abr'], [72, 'Mai'], [88, 'Jun']] }
  ];
  AUTO = [['message-circle', 'Mensagem recebida', 'WhatsApp · 09:12'], ['inbox', 'Solicitação registrada', 'Ficha criada com histórico'], ['calendar', 'Agenda atualizada', 'Qui, 14h · confirmado'], ['bell', 'Equipe avisada', 'Recepção recebeu o aviso']];
  /* cartão Sites: abas que trocam as capturas dos sites-demo (design/demos/, empresas fictícias; scripts/capturar-demos.mjs) */
  SITE_CATS = [['Institucional', 'institucional', 'Vértice Contabilidade', 'Site institucional: apresenta a empresa, os serviços e as formas de contato.'], ['Serviços', 'servicos', 'Norte Climatização', 'Site de serviços: destaca cada serviço e leva ao pedido de orçamento.'], ['Catálogo', 'catalogo', 'Trama Moda', 'Catálogo digital: produtos por categoria, com pedido pelo WhatsApp.'], ['Cardápio', 'cardapio', 'Grão Café', 'Cardápio digital: pedido pela mesa ou retirada no balcão.']];
  FLOW_DONE = 'Tudo conectado: a empresa inteira trabalha com as mesmas informações.';
  FLOW_CORE = 'A CORE 3 no centro. Cada solução funciona sozinha e se conecta às outras quando sua empresa precisar.';
  FLOW = [
    { label: 'Site', sub: 'Presença profissional', icon: 'globe', x: 50, y: 9, cap: 'Presença digital profissional: o cliente encontra sua empresa e pede um orçamento.' },
    { label: 'Anúncios', sub: 'Atrai interessados', icon: 'target', x: 15, y: 33, cap: 'Campanhas atraem pessoas interessadas no que você oferece e levam até:' },
    { label: 'Atendimento', sub: 'Recebe os contatos', icon: 'message-square', x: 22, y: 87, cap: 'A mensagem é respondida na hora e o contato fica registrado e acompanhado.' },
    { label: 'Vendas', sub: 'Organiza oportunidades', icon: 'shopping-cart', x: 78, y: 87, cap: 'Oportunidades e solicitações organizadas, com o histórico do cliente à mão.' },
    { label: 'Gestão', sub: 'Mostra os resultados', icon: 'trending-up', x: 85, y: 33, cap: 'Financeiro, estoque e resultados atualizados para você acompanhar a operação.' }
  ];
  SEGMENTS = [
    { slot: 'seg-clinicas', icon: 'heart-pulse', title: 'Clínicas e Saúde', desc: 'Mais organização, atendimento e controle de pacientes.', intro: 'Agenda, atendimento e informações dos pacientes organizados, com menos tempo gasto ao telefone.', apps: ['Agendamento online com lembretes automáticos', 'Confirmação de consultas por mensagem', 'Cadastro e histórico de pacientes', 'Controle financeiro da clínica'], benefits: ['Agenda organizada', 'Atendimento mais rápido', 'Financeiro claro'] },
    { slot: 'seg-imobiliarias', icon: 'building-2', title: 'Imobiliárias', desc: 'Gestão de imóveis, contatos e oportunidades.', intro: 'Imóveis, interessados e visitas em um só lugar, com resposta rápida para cada contato.', apps: ['Site com vitrine de imóveis e filtros', 'Captação e distribuição de contatos', 'Agenda de visitas', 'Acompanhamento de propostas'], benefits: ['Nenhum contato perdido', 'Visitas organizadas', 'Propostas sob controle'] },
    { slot: 'seg-comercios', icon: 'store', title: 'Comércios', desc: 'Controle de vendas, estoque e resultados.', intro: 'Vendas, estoque e caixa conectados para você saber o que vende, o que falta e quanto sobra.', apps: ['Loja ou catálogo online', 'Estoque atualizado a cada venda', 'Atendimento automático para pedidos', 'Relatórios de vendas'], benefits: ['Estoque sem surpresas', 'Pedidos mais rápidos', 'Resultados visíveis'] },
    { slot: 'seg-servicos', icon: 'wrench', title: 'Prestadores de Serviços', desc: 'Orçamentos, agenda e clientes.', intro: 'Orçamentos, agenda e cobranças padronizados para atender mais clientes com menos retrabalho.', apps: ['Orçamentos padronizados', 'Agenda de serviços', 'Cobranças e lembretes', 'Histórico por cliente'], benefits: ['Menos retrabalho', 'Agenda cheia e organizada', 'Recebimentos em dia'] }
  ];
  PILOTO = [
    { title: 'Projeto', icon: 'target', desc: 'Entendemos seu negócio e seus desafios.', cube: 'Surge o núcleo.' },
    { title: 'Interface', icon: 'monitor', desc: 'Desenhamos a melhor experiência para sua operação.', cube: 'A primeira fita envolve o núcleo.' },
    { title: 'Lógica', icon: 'code', desc: 'Definimos como tudo deve funcionar.', cube: 'Conexões internas sustentam a estrutura.' },
    { title: 'Organização', icon: 'layers', desc: 'Conectamos informações e processos.', cube: 'A segunda fita se conecta às anteriores.' },
    { title: 'Tirar do papel', icon: 'rocket', desc: 'Construímos e colocamos a solução em prática.', cube: 'A terceira fita se entrelaça às demais.' },
    { title: 'Operar', icon: 'activity', desc: 'Acompanhamos, otimizamos e evoluímos.', cube: 'As peças se encaixam e recebem a luz final.' }
  ];
  AGENTS = [
    { img: 'assets/max.png', name: 'MAX', role: 'Inteligência Estratégica', verbs: ['Analisar', 'Planejar', 'Orientar'], desc: 'Identifica necessidades e estrutura soluções.', mission: 'Analisar, planejar e orientar.', resp: ['Entender o contexto e os objetivos da empresa', 'Identificar necessidades e prioridades', 'Estruturar soluções e próximos passos'], apps: [['Análise do diagnóstico', 'Planejado'], ['Plano de soluções por prioridade', 'Planejado'], ['Orientação estratégica contínua', 'Planejado']] },
    { img: 'assets/clara.png', name: 'CLARA', role: 'Inteligência Comercial', verbs: ['Atender', 'Qualificar', 'Converter'], desc: 'Responsável por leads, clientes, relacionamento e oportunidades.', mission: 'Atender, qualificar e converter.', resp: ['Atender e qualificar novos contatos', 'Cuidar do relacionamento com clientes', 'Transformar conversas em oportunidades'], apps: [['Diagnóstico guiado neste site', 'Funcional'], ['Atendimento por WhatsApp', 'Planejado'], ['Registro de leads e oportunidades', 'Planejado']] },
    { img: 'assets/core.png', name: 'CORE', role: 'Inteligência de Desenvolvimento', verbs: ['Criar', 'Conectar', 'Evoluir'], desc: 'Agente que apoia sistemas, integrações e automações.', mission: 'Criar, conectar e evoluir.', resp: ['Apoiar a criação de sistemas e sites', 'Conectar ferramentas e integrações', 'Manter e evoluir automações'], apps: [['Apoio a integrações entre sistemas', 'Planejado'], ['Monitoramento de automações', 'Planejado'], ['Sugestões de melhoria contínua', 'Planejado']] }
  ];
  CHALLENGES = ['Perco oportunidades de venda', 'Não consigo visualizar bem meus gastos', 'Minha equipe perde tempo com tarefas repetitivas', 'Minha empresa precisa de mais organização e controle', 'Ainda não sei, quero orientação'];
  SEGS = ['Clínicas e Saúde', 'Imobiliárias', 'Comércios', 'Prestadores de Serviços', 'Outro segmento'];
  SIZES = ['Só eu', '2 a 9 pessoas', '10 a 49 pessoas', '50 ou mais'];
  COND = [
    { q1: 'Por onde chegam seus clientes hoje?', o1: ['WhatsApp', 'Instagram', 'Indicação', 'Site', 'Telefone'], q2: 'Sua empresa tem site?', o2: ['Não tenho', 'Tenho, mas está desatualizado', 'Sim, atualizado'] },
    { q1: 'Onde você controla o financeiro hoje?', o1: ['Planilha', 'Caderno', 'Algum sistema', 'Não controlo'], q2: 'Você trabalha com estoque?', o2: ['Sim', 'Não'] },
    { q1: 'Quais tarefas tomam mais tempo?', o1: ['Responder mensagens', 'Agendamentos', 'Orçamentos', 'Cadastro de clientes', 'Cobranças'], q2: 'Quantas mensagens recebem por dia?', o2: ['Até 20', '20 a 100', 'Mais de 100'] },
    { q1: 'Quais informações faltam para decidir?', o1: ['Vendas', 'Despesas', 'Clientes', 'Estoque', 'Desempenho da equipe'], q2: 'Onde ficam os dados hoje?', o2: ['Planilhas', 'Vários sistemas', 'Papel', 'Na cabeça do dono'] },
    { q1: 'O que mais incomoda hoje?', o1: ['Atendimento lento', 'Poucos clientes novos', 'Desorganização', 'Retrabalho'], q2: 'Já usa algum sistema?', o2: ['Sim', 'Não', 'Não sei'] }
  ];
  SOL = {
    site: ['Sites profissionais', 'Um site que apresenta sua marca e facilita pedidos de orçamento.'],
    ads: ['Anúncios e tráfego pago', 'Campanhas no Google, Instagram e Facebook para alcançar pessoas interessadas.'],
    auto: ['Atendimento e tarefas no automático', 'Respostas, agendamentos e cadastros sem trabalho manual.'],
    gest: ['Sua empresa organizada em um só sistema', 'Clientes, vendas, estoque e financeiro no mesmo lugar.'],
    talk: ['Conversa de diagnóstico com especialista', 'Um primeiro encontro para mapear sua operação e prioridades.']
  };

  componentDidMount() {
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* só na branch redesign-r2: ?fundo=grafite troca o fundo dos cartões de Soluções (padrão: claro) */
    this.fundo = /[?&]fundo=grafite(&|$)/.test(location.search) ? 'grafite' : 'claro';
    const hero = document.getElementById('inicio');
    if (hero && 'IntersectionObserver' in window) {
      this.heroIO = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? hero.removeAttribute('data-paused') : hero.setAttribute('data-paused', '')), { threshold: 0 });
      this.heroIO.observe(hero);
    }
    this.onResize = () => {
      const pin = !this.reduce && !!(window.gsap && window.ScrollTrigger) && window.innerWidth >= 1180 && window.innerHeight >= 600;
      this.setState({ isMobile: window.innerWidth < 820, vw: window.innerWidth, vh: window.innerHeight, hsPin: pin });
      setTimeout(() => this.ensureObservers(), 60);
      clearTimeout(this.hsT); this.hsT = setTimeout(() => { this.setupFlow(); this.setupHScroll(); this.setupWorld(); }, 140);
    };
    window.addEventListener('resize', this.onResize);
    this.onResize();
    this.onScroll = () => { if (this.tick) return; this.tick = requestAnimationFrame(() => { this.tick = null; this.handleScroll(); }); };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.handleScroll();
    this.ensureObservers();
    this.setupReveal();
    this.onAnchor = e => { const a = e.target.closest && e.target.closest('a[href^="#sol-"]'); if (!a) return; const i = ['#sol-sites', '#sol-ads', '#sol-auto', '#sol-gestao'].indexOf(a.getAttribute('href')); if (i < 0) return; e.preventDefault(); this.goHs('solucoes', i); };
    document.addEventListener('click', this.onAnchor);
    /* Esc fecha o menu do celular e devolve o foco ao botão que o abriu */
    this.onKey = e => { if (e.key !== 'Escape' || !this.state.menuOpen) return; this.setState({ menuOpen: false }); const b = document.querySelector('header button[aria-expanded]'); if (b) b.focus(); };
    document.addEventListener('keydown', this.onKey);
    /* a CLARA "digita" a saudação quando a conversa aparece na tela */
    const form = document.getElementById('diagnostico-form');
    if (this.reduce || !form || !('IntersectionObserver' in window)) this.setState({ chatTyping: false });
    else { this.chatIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; this.chatIO.disconnect(); this.typeT = setTimeout(() => { this.setState({ chatTyping: false }); this.chatOptsIn(); }, 1300); }), { threshold: 0.3 }); this.chatIO.observe(form); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { clearTimeout(this.hsT); this.hsT = setTimeout(() => { this.setupFlow(); this.setupHScroll(); this.setupWorld(); }, 60); });
    window.addEventListener('load', () => { clearTimeout(this.hsT); this.hsT = setTimeout(() => { this.setupFlow(); this.setupHScroll(); this.setupWorld(); }, 60); });
    this.obsT = setTimeout(() => this.ensureObservers(), 400);
    if (this.reduce) this.setStatText(1);
  }
  componentDidUpdate() { this.ensureObservers(); }
  animSeg() { const g = window.gsap; if (!g || this.reduce) return; g.fromTo('#segmentos [data-sa]', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.42, ease: 'expo.out', stagger: 0.04, overwrite: true, clearProps: 'opacity,transform' }); }
  hsParts(id) { const sec = document.getElementById(id); if (!sec) return null; return { sec, view: sec.querySelector('[data-hs-view]'), track: sec.querySelector('[data-hs-track]'), inner: sec.querySelector('[data-hs-inner]'), bar: sec.querySelector('[data-hs-bar]'), slides: [...sec.querySelectorAll('[data-hs-slide]')] }; }
  setupHScroll() {
    const g = window.gsap, ST = window.ScrollTrigger, pin = this.state.hsPin;
    (this.hsKill || []).forEach(k => k.kill && k.kill()); this.hsKill = []; this.hsLen = {}; this.hsN = {}; this.hsIdx = {};
    /* gesto da pessoa (roda, toque, tecla, ponteiro; não conta a rolagem do próprio snap): começa depois de 250 ms sem
       entrada; y0 é a posição da página nesse momento (usado no snap do trilho) */
    if (!this.hsGest) {
      this.hsGest = { y0: window.scrollY, t: 0 };
      this.onHsGest = () => { const G = this.hsGest, now = performance.now(); if (now - G.t > 250) G.y0 = window.scrollY; G.t = now; };
      this.hsGestEv = ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'];
      this.hsGestEv.forEach(t => window.addEventListener(t, this.onHsGest, { passive: true, capture: true }));
    }
    ['problemas', 'solucoes'].forEach(id => {
      const q = this.hsParts(id); if (!q || !q.view || !q.track || !q.inner) return;
      if (!q.view.__hs) { q.view.__hs = true; this.hsBind(id, q.view); }
      if (g) { g.set(q.track, { clearProps: 'transform' }); g.killTweensOf(q.sec.querySelectorAll('[data-a],[data-hs-slide],[data-hs-slide] > *')); g.set(q.sec.querySelectorAll('[data-a],[data-hs-slide],[data-hs-slide] > *'), { clearProps: 'opacity,transform' }); }
      q.inner.style.zoom = ''; q.inner.style.removeProperty('--hsz'); q.sec.style.height = '';
      if (q.view.__wheel) { q.view.removeEventListener('wheel', q.view.__wheel); if (pin) q.view.addEventListener('wheel', q.view.__wheel, { passive: false }); }
      if (!pin || !g || !ST) return;
      q.view.scrollLeft = 0;
      let z = 1;
      for (let k = 0; k < 3; k++) {
        const nat = q.inner.getBoundingClientRect().height / z, avail = q.view.clientHeight;
        const nz = Math.max(0.68, Math.min(1, Math.floor((avail / nat) * 100) / 100));
        if (Math.abs(nz - z) < 0.011) break;
        z = nz; q.inner.style.zoom = String(z); q.inner.style.setProperty('--hsz', String(z));
      }
      /* modo "trava": cada rolagem leva a um slide inteiro, centralizado; os vizinhos ficam esmaecidos */
      const n = q.slides.length, vwid = q.view.clientWidth, trR = q.track.getBoundingClientRect();
      const full = Math.max(0, Math.round(trR.width - vwid));
      const xs = q.slides.map(sl => { const r = sl.getBoundingClientRect(); return Math.max(0, Math.min(full, Math.round(r.left - trR.left + r.width / 2 - vwid / 2))); });
      const step = Math.round(Math.max(480, window.innerHeight * 0.8)), len = step * (n - 1);
      this.hsLen[id] = len; this.hsN[id] = n; this.hsIdx[id] = 0;
      q.sec.style.height = `calc(100vh - 64px + ${len}px)`;
      const show = (i, instant) => {
        const prev = this.hsIdx[id]; this.hsIdx[id] = i;
        g.to(q.track, { x: -xs[i], duration: instant ? 0 : 0.95, ease: 'expo.inOut', overwrite: true });
        const dim = id === 'problemas' ? 0.2 : 1, sc = id === 'problemas' ? 0.95 : 1; /* Soluções: vizinhos opacos, como na prancha 04 */
        q.slides.forEach((sl, j) => g.to(sl, { opacity: j === i ? 1 : dim, scale: j === i ? 1 : sc, duration: instant ? 0 : 0.75, ease: 'power2.out', overwrite: 'auto' }));
        if (!instant && i !== prev) {
          const els = id === 'problemas' ? q.slides[i].querySelectorAll('[data-a]') : q.slides[i].children;
          g.fromTo(els, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.75, delay: 0.28, ease: 'expo.out', stagger: 0.06, overwrite: true });
        }
        this.onHs(id, null, i);
      };
      show(0, true);
      /* Snap: o snapTo numérico do GSAP é direcional e soma inércia, então um gesto que entrava na seção e passava
         poucos pixels do início ia direto ao cartão 2 (medido com scripts/checks/salto-problemas.mjs).
         Gesto que começou fora da seção: para no primeiro cartão do lado por onde entrou (1 vindo de cima, o último vindo
         de baixo), a menos que tenha passado um passo inteiro. Gesto que começou dentro: um cartão por gesto, no sentido
         da rolagem. O início do gesto vem de this.hsGest (onEnter não serve: parar no início exato do pin deixa a seção
         inativa, e o gesto seguinte, já dentro dela, dispararia onEnter de novo). */
      const k = n - 1;
      const entry = (raw, self) => { const y0 = this.hsGest.y0; if (y0 < self.start - 2) return raw < 1 ? 0 : Math.round(raw); if (y0 > self.end + 2) return raw > k - 1 ? k : Math.round(raw); return null; };
      const snapTo = (v, self) => {
        /* sem entrada da pessoa há mais de 1 s (ex.: arrastar a barra de rolagem): vai ao cartão mais próximo */
        const raw = v * k, e = performance.now() - this.hsGest.t > 1000 ? Math.round(raw) : entry(raw, self);
        const t = e != null ? e : self.direction > 0 ? Math.ceil(raw - 0.02) : Math.floor(raw + 0.02);
        return Math.max(0, Math.min(k, t)) / k;
      };
      const st = ST.create({ trigger: q.sec, start: 'top 64px', end: '+=' + len, snap: { snapTo, inertia: false, duration: { min: 0.3, max: 0.7 }, delay: 0.08, ease: 'power2.inOut' }, onUpdate: self => { const raw = self.progress * k, e = entry(raw, self), i = e != null ? e : Math.round(raw); if (i !== this.hsIdx[id]) show(i); } });
      this.hsKill.push(st); (this.hsST = this.hsST || {})[id] = st;
      const first = id === 'problemas' ? q.slides[0].querySelectorAll('[data-a]') : q.slides[0].children;
      const t2 = g.fromTo(first, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, scrollTrigger: { trigger: q.sec, start: 'top 70%', toggleActions: 'play none none none' } });
      this.hsKill.push(t2.scrollTrigger, t2);
    });
    if (ST) ST.refresh();
  }
  /* arrastar com o mouse (carrossel e modo trava) e rolagem lateral do trackpad no modo trava; no toque o arrasto segue nativo */
  hsBind(id, view) {
    /* no modo trava quem anda é o GSAP: a rolagem nativa da área fica sempre em 0 (o foco do navegador tentava rolá-la) */
    view.addEventListener('scroll', () => { if (!this.state.hsPin) this.onHs(id, null); else if (view.scrollLeft) view.scrollLeft = 0; }, { passive: true });
    /* Tab num slide apagado ou fora da tela: traz esse slide para o centro e o acende */
    view.addEventListener('focusin', e => {
      const j = this.hsParts(id).slides.indexOf(e.target.closest('[data-hs-slide]')); if (j < 0) return;
      if (this.state.hsPin) { view.scrollLeft = 0; if (j !== this.hsIdx[id]) this.goHs(id, j, true); } else if (e.target.matches(':focus-visible')) this.goHs(id, j, true);
    });
    const cur =() => this.state.hsPin ? (this.hsIdx[id] || 0) : this.hsNearest(this.hsParts(id));
    const to = i => { const q = this.hsParts(id); this.goHs(id, Math.max(0, Math.min(q.slides.length - 1, i))); };
    view.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,button,input,label,select,textarea')) return;
      e.preventDefault();
      const x0 = e.clientX, s0 = view.scrollLeft, i0 = cur(), pin = this.state.hsPin, snap0 = view.style.scrollSnapType, cur0 = view.style.cursor; let moved = false;
      view.setPointerCapture(e.pointerId); view.style.cursor = 'grabbing'; if (!pin) view.style.scrollSnapType = 'none';
      const mv = ev => { const dx = ev.clientX - x0; if (Math.abs(dx) > 5) moved = true; if (!pin) view.scrollLeft = s0 - dx; };
      const up = ev => {
        view.removeEventListener('pointermove', mv); view.removeEventListener('pointerup', up); view.removeEventListener('pointercancel', up);
        view.style.cursor = cur0;
        const dx = ev.clientX - x0;
        to(Math.abs(dx) > 50 ? i0 + (dx < 0 ? 1 : -1) : (pin ? i0 : this.hsNearest(this.hsParts(id))));
        if (!pin) { let t; const done = () => { clearTimeout(t); view.removeEventListener('scrollend', done); view.style.scrollSnapType = snap0; }; t = setTimeout(done, 900); view.addEventListener('scrollend', done); }
        if (moved) { const kill = c => { c.preventDefault(); c.stopPropagation(); }; view.addEventListener('click', kill, true); setTimeout(() => view.removeEventListener('click', kill, true), 0); }
      };
      view.addEventListener('pointermove', mv); view.addEventListener('pointerup', up); view.addEventListener('pointercancel', up);
    });
    /* um gesto = um slide: depois de avançar, só rearma num gesto novo (pausa de 160 ms e delta voltando a crescer; a inércia só decresce) */
    let acc = 0, armed = true, lastT = 0, lastAbs = 0;
    view.__wheel = e => {
      if (!this.state.hsPin || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); const now = performance.now(), abs = Math.abs(e.deltaX);
      if (!armed && now - lastT > 160 && abs > lastAbs) { armed = true; acc = 0; }
      lastT = now; lastAbs = abs; if (!armed) return; acc += e.deltaX;
      if (Math.abs(acc) > 40) { to(cur() + (acc > 0 ? 1 : -1)); acc = 0; armed = false; }
    };
  }
  /* seta: anda a partir do alvo pendente, para dois cliques rápidos andarem dois slides */
  hsStep(id, d) { const t = this.hsTgt && this.hsTgt[id], c = id === 'problemas' ? this.state.problem : this.state.solIdx; this.goHs(id, Math.max(0, Math.min(3, (t && Date.now() - t.at < 1200 ? t.i : c) + d))); }
  hsNearest(q) {
    const vr = q.view.getBoundingClientRect(), c = vr.left + vr.width / 2; let best = 0, bd = 1e9;
    q.slides.forEach((sl, i) => { const r = sl.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - c); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  onHs(id, progress, idx) {
    const q = this.hsParts(id); if (!q || !q.view) return;
    const n = Math.max(1, q.slides.length);
    if (idx == null && progress == null) { const m = q.view.scrollWidth - q.view.clientWidth; progress = m > 0 ? q.view.scrollLeft / m : 0; }
    const fill = idx != null ? (idx + 1) / n : 1 / n + progress * (1 - 1 / n);
    if (q.bar) q.bar.style.transform = `scaleX(${fill.toFixed(4)})`;
    const i = idx != null ? idx : this.hsNearest(q);
    if (id === 'problemas') { if (i !== this.state.problem) this.setState({ problem: i }); }
    else {
      if (i !== this.state.solIdx) {
        this.setState({ solIdx: i });
        /* fileira de abas rolável (celular): traz a aba ativa para dentro da tela */
        const row = q.sec.querySelector('[data-sol-abas]'), b = row && row.querySelectorAll('button')[i];
        if (b && row.scrollWidth > row.clientWidth) { const l = b.offsetLeft - row.offsetLeft, r = l + b.offsetWidth; if (l < row.scrollLeft || r > row.scrollLeft + row.clientWidth) row.scrollTo({ left: Math.max(0, l - 20), behavior: this.reduce ? 'auto' : 'smooth' }); }
      }
      if (i === 2 && this.state.autoStep < 0 && !this.state.autoRunning) this.simulateAuto();
    }
  }
  goHs(id, i, instant) {
    const q = this.hsParts(id); if (!q || !q.slides[i]) return;
    (this.hsTgt = this.hsTgt || {})[id] = { i, at: Date.now() };
    const beh = this.reduce ? 'auto' : (instant ? 'instant' : 'smooth');
    const tr = q.track.getBoundingClientRect(), sr = q.slides[i].getBoundingClientRect();
    const off = Math.max(0, (sr.left - tr.left) + sr.width / 2 - q.view.clientWidth / 2);
    if (this.state.hsPin && this.hsLen && this.hsLen[id]) {
      const n = this.hsN[id] || q.slides.length;
      /* um snap ainda em curso atropelava o novo alvo (dois cliques rápidos na seta andavam um slide só) */
      const sn = this.hsST && this.hsST[id] && this.hsST[id].getTween && this.hsST[id].getTween(true); if (sn) sn.kill();
      const top = q.sec.getBoundingClientRect().top + window.scrollY - 64 + (i / Math.max(1, n - 1)) * this.hsLen[id] + 1;
      /* navegação por aba/seta/link: o snap trata como gesto que começou no destino, então fica exatamente no cartão i */
      if (this.hsGest) { this.hsGest.y0 = top; this.hsGest.t = performance.now(); }
      window.scrollTo({ top, behavior: beh });
    } else {
      const top = q.sec.getBoundingClientRect().top; if (top > window.innerHeight * 0.5 || top < -q.sec.offsetHeight + 200) this.scrollToId(id);
      q.view.scrollTo({ left: off, behavior: beh });
    }
  }
  setupFlow() {
    const g = window.gsap, ST = window.ScrollTrigger;
    if (!g || !ST || this.reduce || this.flowDone) return; this.flowDone = true;
    const els = [...document.querySelectorAll('[data-rv]')].filter(e => e.getBoundingClientRect().top > window.innerHeight * 0.92);
    g.set(els, { opacity: 0, y: 36 });
    ST.batch(els, { start: 'top 90%', once: true, onEnter: b => g.to(b, { opacity: 1, y: 0, duration: 0.95, ease: 'expo.out', stagger: 0.1, overwrite: true, clearProps: 'transform' }) });
    const hc = document.querySelector('#inicio [data-hero-copy]'), hv = document.querySelector('#inicio [data-hero-vis]');
    const sc = { trigger: '#inicio', start: 'top top', end: 'bottom top', scrub: 0.6 };
    if (hc) g.to(hc, { y: -70, opacity: 0.15, ease: 'none', scrollTrigger: { ...sc } });
    if (hv) g.to(hv, { y: -120, opacity: 0.35, ease: 'none', scrollTrigger: { ...sc } });
  }
  setupReveal() {
    if (this.reduce || !('IntersectionObserver' in window)) return;
    const sel = 'main section:not(#inicio) h2, main section:not(#inicio) p.c3-rotulo-secao'; // antes: p[style*="text-transform:uppercase"][style*="letter-spacing:0.16em"]; a classe deve andar junto com o estilo inline
    const els = [...document.querySelectorAll(sel)].filter(e => !e.closest('[data-c3r]') && !e.closest('[data-hs-view]') && !e.closest('[data-rv]') && e.getBoundingClientRect().top > window.innerHeight * 0.9);
    this.revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.setAttribute('data-c3r', 'in'); this.revIO.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(e => { const sib = e.parentElement ? [...e.parentElement.children].indexOf(e) : 0; e.setAttribute('data-c3r', ''); if (e.parentElement && e.parentElement.getAttribute('role') === 'group') e.setAttribute('data-c3d', String(Math.min(4, sib))); this.revIO.observe(e); });
  }
  ensureObservers() {
    if (!('IntersectionObserver' in window)) { this.setStatText(1); return; }
    const pl = this.pilotoListRef.current;
    if (pl !== this.pEl) { if (this.pIO) this.pIO.disconnect(); this.pIO = null; this.pEl = pl; }
    if (pl && !this.pIO) {
      const items = pl.querySelectorAll('[data-pidx]');
      if (items.length) {
        this.pIO = new IntersectionObserver(es => {
          const add = es.filter(e => e.isIntersecting).map(e => Number(e.target.dataset.pidx)).filter(i => !this.state.pSeen.includes(i));
          if (add.length) this.setState(s => ({ pSeen: [...new Set([...s.pSeen, ...add])] }));
        }, { threshold: 0.2 });
        items.forEach(n => this.pIO.observe(n));
      }
    }
    /* contadores de mercado: contam uma vez, na primeira vez que aparecem, e mantêm o valor final (antes zeravam ao sair da tela) */
    if (!this.statDone && this.statsRef.current && this.statsRef.current !== this.statEl) {
      if (this.statIO) this.statIO.disconnect(); this.statEl = this.statsRef.current;
      this.statIO = new IntersectionObserver(es => es.forEach(e => {
        if (this.reduce) { this.statDone = this.statFinal = true; this.statIO.disconnect(); return this.setStatText(1); }
        if (e.intersectionRatio >= 0.35) { this.statDone = true; this.statIO.disconnect(); this.countUp(); }
      }), { threshold: [0, 0.35] });
      this.statIO.observe(this.statEl);
    }
  }
  setStatText(k) { this.STATS.forEach((s, i) => { const el = this.statRefs[i].current; if (el) el.textContent = String(Math.round(s.n * k)); }); }
  countUp() {
    cancelAnimationFrame(this.cuRaf);
    const t0 = performance.now(), D = 800;
    /* statFinal: o template passa a escrever o valor final (se o elemento for recriado); durante a contagem continua 0 para não piscar */
    const step = now => { const p = Math.min(1, (now - t0) / D); this.setStatText(1 - Math.pow(1 - p, 3)); if (p < 1) this.cuRaf = requestAnimationFrame(step); else this.statFinal = true; };
    this.setStatText(0);
    this.cuRaf = requestAnimationFrame(step);
    clearTimeout(this.cuT); this.cuT = setTimeout(() => { this.statFinal = true; this.setStatText(1); }, D + 120);
  }
  componentWillUnmount() {
    this.worldOff();
    document.removeEventListener('keydown', this.onKey);
    if (this.heroIO) this.heroIO.disconnect();
    if (this.revIO) this.revIO.disconnect();
    (this.hsKill || []).forEach(k => k.kill && k.kill()); document.removeEventListener('click', this.onAnchor); clearTimeout(this.hsT); cancelAnimationFrame(this.glRaf);
    window.removeEventListener('resize', this.onResize); window.removeEventListener('scroll', this.onScroll); if (this.onHsGest) this.hsGestEv.forEach(t => window.removeEventListener(t, this.onHsGest, { capture: true }));
    clearInterval(this.flowTimer); clearTimeout(this.toastT); clearTimeout(this.focusT); (this.autoT || []).forEach(clearTimeout);
    cancelAnimationFrame(this.cuRaf); [this.opIO, this.statIO, this.pIO].forEach(o => o && o.disconnect());
  }
  handleScroll() {
    this.ensureObservers();
    const y = window.scrollY;
    if (this.heroParallax.current && !this.reduce && y < 1000) this.heroParallax.current.style.transform = `translateY(${(Math.min(y, 700) * 0.06).toFixed(1)}px)`;
    this.world();
    const el = this.pilotoRef.current;
    if (el && !this.state.isMobile) {
      const r = el.getBoundingClientRect(), range = r.height - window.innerHeight;
      const p = Math.max(0, Math.min(0.999, (64 - r.top) / Math.max(1, range)));
      const step = Math.floor(p * 6), pp = Math.round(p * 300) / 50;
      if (step !== this.state.piloto || (!this.reduce && pp !== this.state.pilotoP)) this.setState({ piloto: step, pilotoP: pp });
    }
    const pl = this.pilotoListRef.current;
    if (pl && this.state.isMobile) {
      const lim = 64 + 200 + window.innerHeight * 0.12;
      let m = 0; pl.querySelectorAll('[data-pidx]').forEach(n => { if (n.getBoundingClientRect().top < lim) m = Number(n.dataset.pidx); });
      if (m !== this.state.pM) this.setState({ pM: m });
    }
    const op = this.opRef.current;
    if (op && !this.state.flowPaused) {
      const r = op.getBoundingClientRect(), vh = window.innerHeight, a = vh * 0.78, b = vh * 0.5 - r.height;
      const st = Math.max(0, Math.min(6, Math.floor(((a - r.top) / Math.max(1, a - b)) * 7)));
      if (st !== this.state.flowStep) this.setState({ flowStep: st });
    }
    const pr = this.progRef.current; if (pr) { const h = document.documentElement.scrollHeight - window.innerHeight; pr.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h).toFixed(4) : 0})`; }
    let sec = 'inicio'; this.SECS.forEach(([id]) => { const e = document.getElementById(id); if (e && e.getBoundingClientRect().top < window.innerHeight * 0.45) sec = id; });
    if (sec !== this.state.secActive) this.setState({ secActive: sec });
    const ids = ['problemas', 'solucoes', 'segmentos', 'diagnostico', 'faq'];
    let active = '';
    ids.forEach(id => { const s = document.getElementById(id); if (s) { const r = s.getBoundingClientRect(); if (r.top < 140 && r.bottom > 140) active = id; } });
    if (active !== this.state.navActive) this.setState({ navActive: active });
  }
  /* Mundo atravessando a página (variação B, docs/mundo-scroll.md). No topo nada muda; depois do 1º scroll (no celular, depois que a
     imagem aparece inteira) o horizonte vira camada fixa atrás do conteúdo, desce 0,15 × altura da tela ao longo da página e apaga
     seção a seção. Só transform e a variável --c3wo (opacidade, via c3glow). Com reduced motion fica parado no hero. */
  WORLD_OP = [['inicio', 1], ['problemas', 0.85], ['operacao', 0.7], ['diagnostico', 0.55]];
  setupWorld() {
    this.worldOff();
    const img = document.querySelector('#inicio img[src*="hero-horizon"]');
    if (this.reduce || !img) return;
    const mobile = !img.id, H = window.innerHeight, r = img.getBoundingClientRect(), docTop = r.top + window.scrollY;
    /* no celular a imagem vive dentro do bloco de conteúdo (z-index:2): fica intocada e um clone (mesmo arquivo, sem novo download) assume */
    let el = img;
    if (mobile) { el = this.worldClone || (this.worldClone = img.cloneNode()); el.removeAttribute('fetchpriority'); el.setAttribute('aria-hidden', 'true'); }
    const detachY = mobile ? Math.max(0, docTop - (H - r.height)) : 0;
    const base = mobile ? img.style.cssText : el.style.cssText;
    if (mobile) { el.style.cssText = base + ';display:none;'; if (!el.isConnected) document.body.appendChild(el); }
    ['problemas', 'operacao', 'diagnostico', 'contato'].forEach(id => { const s = document.getElementById(id); if (s) s.style.setProperty('--c3wbg', s.style.background); });
    this.W = { img, el, mobile, H, detachY, base, on: false,
      fixed: `;position:fixed;left:${r.left}px;top:${docTop - detachY}px;bottom:auto;width:${r.width}px;height:auto;z-index:-1;transform:none;pointer-events:none;` };
    this.world();
  }
  worldOff() {
    const W = this.W; if (!W) return; this.W = null;
    document.documentElement.classList.remove('c3w');
    if (W.mobile) { W.el.style.cssText = W.base + ';display:none;'; W.img.style.visibility = ''; } else W.el.style.cssText = W.base;
  }
  world() {
    const W = this.W; if (!W) return;
    if (!W.img.isConnected) return this.setupWorld();
    const y = window.scrollY, H = W.H;
    if (y <= W.detachY) { if (W.on) { W.on = false; document.documentElement.classList.remove('c3w'); if (W.mobile) { W.el.style.cssText = W.base + ';display:none;'; W.img.style.visibility = ''; } else W.el.style.cssText = W.base; } return; }
    /* leituras primeiro, escritas depois */
    const max = document.documentElement.scrollHeight - H, mid = y + H / 2;
    const cl = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)));
    let o = 0;
    this.WORLD_OP.forEach(([id, v]) => { const s = document.getElementById(id); if (!s) return; const b = s.getBoundingClientRect(), t = b.top + y, e = b.bottom + y; o = Math.max(o, Math.min(cl(mid, t - H * 0.35, t + H * 0.15), 1 - cl(mid, e - H * 0.15, e + H * 0.35)) * v); });
    const paused = W.mobile && document.getElementById('inicio').hasAttribute('data-paused');
    if (!W.on) {
      W.on = true; document.documentElement.classList.add('c3w'); W.el.style.cssText = W.base + W.fixed;
      if (W.mobile) { W.img.style.visibility = 'hidden'; const a = W.img.getAnimations()[0], b = W.el.getAnimations()[0]; if (a && b) b.currentTime = a.currentTime; }
    }
    const p = Math.min(1, (y - W.detachY) / Math.max(1, max - W.detachY));
    W.el.style.transform = `translate3d(0,${(p * H * 0.15).toFixed(1)}px,0)`;
    W.el.style.setProperty('--c3wo', o.toFixed(3));
    W.el.style.visibility = o < 0.005 ? 'hidden' : '';
    if (W.mobile) W.el.style.animationPlayState = paused ? 'paused' : '';
  }
  scrollToId(id, offset = 64) {
    const el = document.getElementById(id); if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: this.reduce ? 'auto' : 'smooth' });
  }
  goPilotoM(i) {
    const pl = this.pilotoListRef.current, n = pl && pl.querySelector(`[data-pidx="${i}"]`); if (!n) return;
    window.scrollTo({ top: n.getBoundingClientRect().top + window.scrollY - (64 + 200), behavior: this.reduce ? 'auto' : 'smooth' });
    this.setState({ pM: i });
  }
  goPiloto(i) {
    const el = this.pilotoRef.current; if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY - 64 + range * ((i + 0.5) / 6);
    window.scrollTo({ top, behavior: this.reduce ? 'auto' : 'smooth' });
  }
  openDiag(pre = {}, step = 0) {
    const S = this.state, moved = S.dDone || step !== S.dStep;
    this.setState(s => ({ menuOpen: false, d: { ...s.d, ...pre } }));
    if (moved) this.chatType({ dStep: step, dDone: false });
    setTimeout(() => this.scrollToId(this.state.isMobile ? 'diagnostico-form' : 'diagnostico', this.state.isMobile ? 76 : 64), 40);
  }
  /* ---------- CLARA: formulário em modo de chat ----------
     As perguntas e respostas são montadas a partir das etapas (dStep) e das respostas (d).
     Ao avançar, a CLARA "digita" e só depois mostra a próxima pergunta.
     Quando o agente de IA entrar, chatType() é o ponto onde a resposta dele será aguardada. */
  chatType(next) {
    clearTimeout(this.typeT);
    this.setState({ ...next, dErr: '', chatTyping: !this.reduce });
    this.chatScroll();
    if (!this.reduce) this.typeT = setTimeout(() => { this.setState({ chatTyping: false }); this.chatScroll(); this.chatOptsIn(); }, 1150);
  }
  chatScroll() { setTimeout(() => { const el = document.querySelector('[data-chat-log]'); if (el) el.scrollTo({ top: el.scrollHeight, behavior: this.reduce ? 'auto' : 'smooth' }); }, 30); }
  chatOptsIn() {
    setTimeout(() => {
      const g = window.gsap, els = document.querySelectorAll('[data-copt]'), box = document.querySelector('[data-chat-panel] > div');
      if (box) box.scrollTop = 0;
      if (g && !this.reduce && els.length) g.fromTo(els, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.42, ease: 'expo.out', stagger: 0.035, overwrite: true, clearProps: 'transform' });
    }, 30);
  }
  showToast(msg) {
    clearTimeout(this.toastT);
    this.setState({ toast: msg });
    this.toastT = setTimeout(() => this.setState({ toast: null }), 6000);
  }
  setD(patch) { this.setState(s => ({ d: { ...s.d, ...patch }, dErr: '', dFail: false })); }
  /* ---------- Envio do diagnóstico (Netlify Forms) ----------
     LEADS.netlify = true (estado atual): envia por POST para o Netlify Forms; se falhar, mostra o caminho alternativo.
     LEADS.netlify = false: nada sai do navegador e a CLARA diz isso ao final.
     Exige "Form detection" ligado no painel do Netlify. O formulário estático de detecção está em site/__forms.html e
     precisa ter exatamente os mesmos campos enviados aqui. */
  leadData(d, rows) {
    const cond = this.COND[d.challenge ?? 0], R = this.rec(d);
    return {
      'form-name': this.LEADS.form, 'bot-field': '',
      subject: `Diagnóstico CLARA: ${d.name.trim()}${d.company.trim() ? ` (${d.company.trim()})` : ''}`,
      desafio: d.challenge !== null ? this.CHALLENGES[d.challenge] : '',
      segmento: d.segment !== null ? this.SEGS[d.segment] : '',
      equipe: d.size !== null ? this.SIZES[d.size] : '',
      pergunta_1: cond.q1, resposta_1: d.q1.join(', '), pergunta_2: cond.q2, resposta_2: d.q2 || '',
      direcionamento: R.items.map(i => i.title).join(' + '),
      nome: d.name.trim(), empresa: d.company.trim(), telefone: d.phone.trim(), email: d.email.trim(),
      preferencia: d.pref, consentimento: d.consent ? 'sim' : 'não',
      resumo: rows.map(r => `${r.k}: ${r.v}`).join('\n')
    };
  }
  async finishDiag(rows) {
    if (!this.LEADS.netlify) return this.chatType({ dDone: true, dSent: false });
    if (this.state.dSending) return;
    this.setState({ dSending: true, dErr: '', dFail: false });
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(this.leadData(this.state.d, rows)).toString() });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.setState({ dSending: false });
      this.chatType({ dDone: true, dSent: true });
    } catch (e) {
      this.setState({ dSending: false, dFail: true, dErr: 'Não conseguimos enviar sua solicitação agora. Tente de novo em instantes ou envie o resumo pelo link abaixo.' });
    }
  }

  /* capturas dos sites-demo: o nome leva a versão (cache de 1 ano em assets/) */
  demoSrc(key, w) { return `assets/demos/demo-${key}-${w}-v1.webp`; }
  /* ao passar o mouse ou focar as abas do cartão Sites, baixa as outras capturas para a troca não piscar (só uma vez) */
  preloadDemos() {
    if (this.demoPre) return; this.demoPre = true;
    const w = this.state.isMobile ? [390] : [1440, 390];
    this.SITE_CATS.forEach(([, k]) => w.forEach(x => { const im = new Image(); im.decoding = 'async'; im.src = this.demoSrc(k, x); }));
  }
  simulateAuto() {
    if (this.state.autoRunning) return;
    (this.autoT || []).forEach(clearTimeout);
    this.setState({ autoStep: 0, autoRunning: true });
    this.autoT = [1, 2, 3].map(i => setTimeout(() => this.setState({ autoStep: i }), i * (this.reduce ? 150 : 800)));
    this.autoT.push(setTimeout(() => this.setState({ autoRunning: false }), 3 * (this.reduce ? 150 : 800) + 200));
  }
  rec(d) {
    const items = [];
    const add = (k, tag) => items.push({ title: this.SOL[k][0], why: this.SOL[k][1], tag });
    const c = d.challenge, big = d.size >= 2;
    const forced = d.intent && d.intentChal === c ? d.intent : null;
    if (forced) { add(forced, 'Prioridade'); add({ site: 'ads', ads: 'site', auto: 'gest', gest: 'auto' }[forced], 'Complemento'); }
    else if (c === 0) { if (d.q2 === 'Sim, atualizado') { add('auto', 'Prioridade'); add('site', 'Complemento'); } else { add('site', 'Prioridade'); add('auto', 'Complemento'); } }
    else if (c === 1) { add('gest', 'Prioridade'); if (d.q2 === 'Sim') items[0].why = 'Financeiro e estoque conectados, com relatórios simples.'; }
    else if (c === 2) { add('auto', 'Prioridade'); if (big) add('gest', 'Complemento'); }
    else if (c === 3) { add('gest', 'Prioridade'); add('auto', 'Complemento'); }
    else { add('talk', 'Prioridade'); }
    if (big && c !== 2 && c !== 3 && c !== 4) items.push({ title: 'Integração entre setores', why: 'Com uma equipe maior, conectar as áreas evita retrabalho.', tag: 'A considerar' });
    const seg = this.SEGMENTS[d.segment];
    return {
      items: items.map((it, i) => ({ ...it, bg: i === 0 ? '#FFFFFF' : 'transparent', fg: i === 0 ? '#000000' : '#FFFFFF' })),
      segApp: seg ? `${seg.apps[0]} (${seg.title}).` : 'Definida na conversa inicial, conforme o seu segmento.',
      next: 'Uma conversa para entender sua operação e definir escopo e prazo.'
    };
  }
  validate(step, d) {
    if (step === 0 && d.challenge === null) return 'Escolha o principal desafio para continuar.';
    if (step === 1 && (d.segment === null || d.size === null)) return 'Informe o segmento e o tamanho da equipe.';
    if (step === 2 && (!d.q1.length || d.q2 === null)) return 'Responda as duas perguntas para continuar.';
    if (step === 4) {
      if (d.name.trim().length < 2) return 'Informe seu nome.';
      const digits = d.phone.replace(/\D/g, ''), hasPhone = digits.length > 0, hasEmail = d.email.trim().length > 0;
      if (!hasPhone && !hasEmail) return 'Informe um telefone ou e-mail para contato.';
      if (hasPhone && (digits.length < 10 || digits.length > 13)) return 'Confira o telefone: use DDD + número.';
      if (hasEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) return 'Confira o e-mail informado.';
      if (d.pref === 'WhatsApp' && !hasPhone) return 'Para contato por WhatsApp, informe um telefone.';
      if (d.pref === 'E-mail' && !hasEmail) return 'Para contato por e-mail, informe o e-mail.';
      if (!d.consent) return 'Confirme a autorização de contato.';
    }
    return '';
  }

  renderVals() {
    const S = this.state, I = this.I, d = S.d, isMobile = S.isMobile;
    const opt = sel => ({ bg: sel ? '#22D3EE' : 'transparent', fg: sel ? '#02131A' : '#FFFFFF', bd: sel ? '#22D3EE' : 'rgba(255,255,255,0.22)', sel });
    const nav = [['Problemas', 'problemas'], ['Soluções', 'solucoes'], ['Segmentos', 'segmentos'], ['Diagnóstico', 'diagnostico'], ['Dúvidas', 'faq']];
    const navLinks = nav.map(([label, id]) => ({ label, href: '#' + id, color: S.navActive === id ? '#FFFFFF' : '#D1D1D1', line: S.navActive === id ? '#22D3EE' : 'transparent', onClick: () => this.setState({ menuOpen: false }) }));
    const C = this.CONTACT, waDigits = (C.whatsapp || '').replace(/\D/g, '');
    const waHref = waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent(this.WA_TEXT)}` : '';

    const probCols = S.vw >= 1200 ? 'repeat(4,minmax(0,1fr))' : S.vw >= 640 ? 'repeat(2,minmax(0,1fr))' : 'minmax(0,1fr)';
    const probRows = S.vw >= 640 ? '1fr' : 'auto';
    const ps = this.PROBLEMS.map((P2, i) => ({ title: P2.sol, cta: P2.cta, benefits: this.PROB_BEN[i], onCta: () => this.openDiag({ challenge: P2.chal, intent: ['site', 'ads', 'auto', 'gest'][i], intentChal: P2.chal, q1: d.challenge === P2.chal ? d.q1 : [], q2: d.challenge === P2.chal ? d.q2 : null }, 1) }));
    const pcard = i => {
      const on = S.problem === i, act = on && !this.reduce;
      const A = s => act ? s : 'none';
      return {
        pressed: on,
        bg: on ? 'linear-gradient(165deg,rgba(14,38,54,0.96) 0%,rgba(8,16,24,0.97) 55%,rgba(6,10,15,0.98) 100%)' : 'linear-gradient(165deg,rgba(22,26,32,0.86) 0%,rgba(11,13,17,0.92) 100%)', fg: '#FFFFFF', bd: on ? 'rgba(34,211,238,0.55)' : 'rgba(255,255,255,0.10)',
        dim: on ? '#C7D0DA' : '#A3ABB5', line: on ? 'rgba(34,211,238,0.28)' : 'rgba(255,255,255,0.10)', scene: on ? 'rgba(34,211,238,0.035)' : 'rgba(255,255,255,0.025)',
        chip: on ? 'rgba(34,211,238,0.08)' : 'rgba(255,255,255,0.05)', chipBd: on ? 'rgba(34,211,238,0.24)' : 'rgba(255,255,255,0.10)', dashc: on ? 'rgba(34,211,238,0.6)' : 'rgba(255,255,255,0.32)', barc: on ? '#22D3EE' : 'rgba(255,255,255,0.42)', inner: 'inset 0 1px 0 rgba(255,255,255,0.05)',
        filter: 'invert(1)', shadow: on ? '0 0 0 1px rgba(34,211,238,0.12),0 24px 50px rgba(0,0,0,0.5),0 0 44px rgba(34,211,238,0.10)' : '0 20px 40px rgba(0,0,0,0.42)',
        onClick: () => this.setState({ problem: i }),
        onEnter: () => { if (this.state.probHover !== i) this.setState({ probHover: i }); },
        onLeave: () => { if (this.state.probHover === i) this.setState({ probHover: -1 }); },
        a1: A('c3inOnce .45s ease both'), a2: A('c3inOnce .45s ease .18s both'), a3: A('c3inOnce .45s ease .36s both'),
        b1: A('c3cyc 5.1s linear infinite'), b2: A('c3cyc 5.1s linear 1.7s infinite'), b3: A('c3cyc 5.1s linear 3.4s infinite'),
        bl: A('c3blink 1.3s ease-in-out 6'),
        p1: A('c3popOnce .45s ease both'), p2: A('c3popOnce .45s ease .15s both'), p3: A('c3popOnce .45s ease .3s both'), p4: A('c3popOnce .45s ease .45s both'),
        d1: A('c3dash .7s linear infinite'),
        g1: A('c3barOnce .5s ease both'), g2: A('c3barOnce .5s ease .1s both'), g3: A('c3barOnce .5s ease .2s both'), g4: A('c3barOnce .5s ease .3s both'),
                w1: A('c3wob 1.5s ease-in-out 2'), w2: A('c3wob 1.5s ease-in-out .2s 2'), w3: A('c3wob 1.5s ease-in-out .4s 2'), w4: A('c3wob 1.5s ease-in-out .6s 2')
      };
    };
    const ADS_DEST = [
      { label: 'Site', icon: 'monitor', t: 'Página de serviços', s: 'A pessoa conhece sua empresa e pede orçamento pelo site.', m: 'as visitas ao site' },
      { label: 'WhatsApp', icon: 'social-whatsapp', t: 'Conversa no WhatsApp', s: 'A pessoa inicia a conversa já interessada no que você oferece.', m: 'as conversas iniciadas' },
      { label: 'Loja física', icon: 'store', t: 'Rota até a loja', s: 'A pessoa recebe o endereço e o caminho até o seu estabelecimento.', m: 'os pedidos de rota' }
    ];
    const adsDests = ADS_DEST.map((a, i) => { const on = S.adsDest === i; return { label: a.label, icon: I(a.icon), pressed: on, bg: on ? '#22D3EE' : 'transparent', fg: on ? '#02131A' : '#FFFFFF', bd: on ? '#22D3EE' : 'rgba(255,255,255,0.22)', filter: on ? 'none' : 'invert(1)', onClick: () => this.setState({ adsDest: i }) }; });
    const adsDest = { ...ADS_DEST[S.adsDest], icon: I(ADS_DEST[S.adsDest].icon) };
    const P = this.PROBLEMS[S.problem];
    const m = this.MODULES[S.solTab];
    const mod = { label: m.label, desc: m.desc, kpis: m.kpis.map(([v, l]) => ({ v, l })), rows: (m.rows || []).map(([a, b, c]) => ({ a, b, c })), hasRows: !!m.rows, hasBars: !!m.bars, bars: (m.bars || []).map(([h, mm]) => ({ h, m: mm })) };
    const solTabs = this.MODULES.map((t, i) => { const on = S.solTab === i; return { label: t.label, icon: I(t.icon), selected: on, bg: on ? '#FFFFFF' : 'rgba(255,255,255,0.04)', fg: on ? '#03070C' : '#FFFFFF', bd: on ? '#FFFFFF' : 'rgba(255,255,255,0.14)', filter: on ? 'none' : 'invert(1)', onClick: () => this.setState({ solTab: i }) }; });
    const autoSteps = this.AUTO.map(([icon, label], i) => { const on = i <= S.autoStep; return { label, fg: on ? 'var(--sc-fg)' : 'var(--sc-mut)', bd: on ? 'var(--sc-num)' : 'var(--sc-tbd)', checkOp: on ? 1 : 0.25 }; });
    const siteCats = this.SITE_CATS.map(([label], i) => { const on = S.siteCat === i; return { label, pressed: on, bg: on ? 'var(--sc-btn)' : 'transparent', fg: on ? 'var(--sc-btnfg)' : 'var(--sc-mut)', onClick: () => { this.preloadDemos(); this.setState({ siteCat: i }); } }; });
    const [, sKey, sBrand, sNote] = this.SITE_CATS[S.siteCat];
    const solShort = S.hsPin && S.vh < 760;
    const ast = S.autoStep;

    const fs = S.flowStep, allLit = fs === 6, hiCube = fs === 0 || allLit;
    const FT = fs === 0 ? { label: 'Núcleo CORE 3', cap: this.FLOW_CORE } : allLit ? { label: 'Tudo conectado', cap: this.FLOW_DONE } : this.FLOW[fs - 1];
    const flowNodes = this.FLOW.map((f, i) => {
      const k = i + 1, act = fs === k, done = fs > k, on = act || allLit;
      return { label: f.label, sub: f.sub, cap: f.cap, icon: I(f.icon), x: f.x, y: f.y, active: act, isAds: i === 1, showSub: S.vw >= 1180, sc: act ? 1.05 : 1,
        bg: act ? 'rgba(40,40,40,0.92)' : 'rgba(12,12,12,0.88)', bd: on ? '#FFFFFF' : done ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.2)', cls: on ? 'c3-contorno-branco' : '',
        glow: act ? '0 0 0 4px rgba(255,255,255,0.06), 0 0 28px rgba(255,255,255,0.22)' : 'none',
        tile: act ? '#FFFFFF' : 'rgba(255,255,255,0.06)', mTile: act ? '#FFFFFF' : '#111111', tileBd: on || done ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.18)',
        iconF: act ? 'none' : 'invert(1)', mBg: act ? 'rgba(255,255,255,0.06)' : 'transparent',
        onClick: () => this.setState({ flowStep: k, flowPaused: true }) };
    });
    const r2 = v => v.toFixed(2), CX = 72.5, CY = 47;
    const flowLinks = this.FLOW.map((f, i) => {
      const k = i + 1, act = fs === k, done = fs > k, nx = f.x * 1.45, ny = f.y, dx = nx - CX, dy = ny - CY, dl = Math.hypot(dx, dy), ux = dx / dl, uy = dy / dl;
      const R = 21 + 4 * Math.abs(ux), sx = CX + ux * R, sy = CY + uy * R, mx = (sx + nx) / 2, my = (sy + ny) / 2, bend = 3.5;
      return { d: `M${r2(sx)} ${r2(sy)} Q${r2(mx - uy * bend)} ${r2(my + ux * bend)} ${r2(nx)} ${r2(ny)}`, sx: r2(sx), sy: r2(sy),
        off: act || done ? 0 : 1, op: act ? 0.95 : done ? 0.45 : 0, w: act ? 0.42 : 0.3, sOff: act ? -0.97 : 0.03, sOp: act ? 1 : 0, pOp: act || done ? 1 : 0.3, rOp: act ? 0.55 : 0 };
    });
    const adsChips = [['globe', 'Site'], ['social-whatsapp', 'WhatsApp'], ['store', 'Loja física']].map(([ic, l]) => ({ icon: I(ic), l }));

    const segments = this.SEGMENTS.map((s, i) => { const on = S.segment === i; return { icon: I(s.icon).replace('icons/', on ? 'icons/cy/' : 'icons/'), title: s.title, desc: s.desc, hasDesc: !isMobile, pressed: on, bd: on ? 'rgba(34,211,238,0.6)' : 'rgba(255,255,255,0.08)', bg: on ? 'rgba(34,211,238,0.10)' : 'rgba(255,255,255,0.02)', fg: on ? '#FFFFFF' : '#C7D0DA', descFg: on ? '#9FD9E8' : '#737E8A', ibd: on ? 'rgba(34,211,238,0.5)' : 'rgba(255,255,255,0.14)', filter: on ? 'none' : 'invert(1)', align: isMobile ? 'center' : 'flex-start', pad: isMobile ? '12px 14px' : '13px 14px', ws: isMobile ? 'nowrap' : 'normal', onClick: () => this.setState({ segment: i }, () => this.animSeg()) }; });
    const SG = this.SEGMENTS[S.segment];
    const seg = { ...SG, iconCy: `assets/icons/cy/${SG.icon}.svg`, cta: `Diagnóstico para ${SG.title}`, onCta: () => this.openDiag({ segment: S.segment }, d.challenge === null ? 0 : 1) };

    const pc = { ...this.PILOTO[S.piloto], letter: 'PILOTO'[S.piloto] };
    const pilotoSteps = this.PILOTO.map((p, i) => { const on = i === S.piloto, done = i < S.piloto; return { title: p.title, letter: 'PILOTO'[i], current: on ? 'step' : 'false', bg: on ? 'rgba(255,255,255,0.10)' : 'rgba(26,26,26,0.6)', bd: on ? '#FFFFFF' : done ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.14)', fill: on || done ? 100 : 0, lc: on || done ? '#FFFFFF' : '#6B6B6B', tc: on ? '#FFFFFF' : '#D1D1D1', onClick: () => this.goPiloto(i) }; });
    const pilotoLetters = 'PILOTO'.split('').map((ch, i) => ({ ch, color: i === S.piloto ? '#FFFFFF' : '#6B6B6B', glow: i === S.piloto ? '0 0 24px rgba(255,255,255,0.45)' : 'none' }));
    const noIO = typeof window === 'undefined' || !('IntersectionObserver' in window) || this.reduce;
    const pilotoMobile = this.PILOTO.map((p, i) => { const seen = noIO || S.pSeen.includes(i); return { i, num: `0${i + 1}`, letter: 'PILOTO'[i], title: p.title, desc: p.desc, prog: i + 1, last: i === 5, notLast: i < 5, aria: `Ver etapa ${i + 1}: ${p.title}`, current: i === S.pM ? 'step' : 'false', nBg: i === S.pM ? '#FFFFFF' : i < S.pM ? '#1A1A1A' : '#000000', nFg: i === S.pM ? '#000000' : i < S.pM ? '#FFFFFF' : '#6B6B6B', nBd: i <= S.pM ? '#FFFFFF' : 'rgba(255,255,255,0.24)', onClick: () => this.goPilotoM(i), op: seen ? 1 : 0, ty: seen ? 0 : 16 }; });

    const agents = this.AGENTS.map((a, i) => { const on = S.agent === i; return { ...a, alt: `${a.name}, ${a.role}`, pressed: on, bd: on ? '#000000' : '#D1D1D1', shadow: on ? '0 18px 36px rgba(0,0,0,0.16)' : 'none', onClick: () => this.setState({ agent: i }) }; });
    const A = this.AGENTS[S.agent];
    const agent = { ...A, alt: `${A.name}, ${A.role}`, apps: A.apps.map(([label, status]) => { const f = status !== 'Planejado'; return { label, status, tagBg: f ? '#FFFFFF' : 'transparent', tagFg: f ? '#000000' : '#D1D1D1', tagBd: f ? '#FFFFFF' : '#6B6B6B' }; }) };

    const cond = this.COND[d.challenge ?? 0];
    const stepNames = ['Desafio', 'Empresa', 'Perguntas', 'Direcionamento', 'Contato'];
    const titles = ['Qual é o principal desafio do seu negócio hoje?', 'Conte sobre a sua empresa.', 'Algumas perguntas rápidas.', 'Seu direcionamento inicial', 'Para onde enviamos o retorno?'];
    const R = this.rec(d);
    const segName = d.segment !== null ? this.SEGS[d.segment] : '—';
    const dSummary = [
      { k: 'Desafio', v: d.challenge !== null ? this.CHALLENGES[d.challenge] : '—' },
      { k: 'Segmento', v: segName },
      { k: 'Equipe', v: d.size !== null ? this.SIZES[d.size] : '—' },
      { k: cond.q1, v: d.q1.join(', ') || '—' },
      { k: cond.q2, v: d.q2 || '—' },
      { k: 'Direcionamento', v: R.items.map(i => i.title).join(' + ') },
      { k: 'Contato', v: [d.name, d.company, d.phone, d.email].filter(Boolean).join(' · ') + ` (prefere ${d.pref})` }
    ];
    /* Envio falhou: o link alternativo segue o canal escolhido (E-mail → e-mail; os outros → WhatsApp), com o outro como reserva. */
    const fbMail = !!C.email && (d.pref === 'E-mail' || !waHref);
    const dNext = () => {
      const err = this.validate(S.dStep, d);
      if (err) return this.setState({ dErr: err });
      if (S.dStep === 4) return this.finishDiag(dSummary);
      this.chatType({ dStep: S.dStep + 1 });
    };
    const field = k => e => this.setD({ [k]: e.target.value });
    const toastShow = !!S.toast;
    const first = d.name.trim().split(' ')[0] || '';
    const CQ = [
      [{ t: 'Oi! Eu sou a CLARA. Vou fazer algumas perguntas rápidas para entender a sua empresa.' }, { t: 'Qual é o principal desafio do seu negócio hoje?', b: 1 }],
      [{ t: 'Conte sobre a sua empresa.', b: 1 }],
      [{ t: 'Algumas perguntas rápidas.', b: 1 }],
      [{ t: 'Seu direcionamento inicial', b: 1 }, { rec: R.items }, { t: `Primeira aplicação sugerida: ${R.segApp}` }, { t: `Próximo passo: ${R.next}` }, { t: 'Direcionamento gerado por regras simples. Não é uma análise de inteligência artificial.', sm: 1 }],
      [{ t: 'Para onde enviamos o retorno?', b: 1 }]
    ];
    const ANS = [
      d.challenge !== null ? this.CHALLENGES[d.challenge] : '',
      [d.segment !== null ? this.SEGS[d.segment] : '', d.size !== null ? this.SIZES[d.size] : ''].filter(Boolean).join(' · '),
      [d.q1.join(', '), d.q2].filter(Boolean).join(' · '),
      'Quero receber o contato',
      [d.name, d.phone || d.email].filter(Boolean).join(' · ') + ` · prefere ${d.pref}`
    ];
    const DONE = [{ t: `Obrigado, ${first}.`, b: 1 }, { t: 'Este é o resumo do seu diagnóstico:' }, { sum: dSummary }, { t: S.dSent ? `Recebemos sua solicitação. Nossa equipe vai entrar em contato pelo canal que você escolheu (${d.pref}).` : `Por enquanto, este site ainda não envia a solicitação. Para falar com a nossa equipe, escreva para ${this.CONTACT.email}.` }];
    const raw = [];
    const upto = S.dDone ? 5 : S.dStep;
    for (let k = 0; k < upto; k++) { CQ[k].forEach(m => raw.push(m)); raw.push({ u: 1, t: ANS[k] }); }
    if (!S.chatTyping) (S.dDone ? DONE : CQ[S.dStep]).forEach(m => raw.push(m));
    const chatMsgs = raw.map(m => ({
      clara: !m.u, justify: m.u ? 'flex-end' : 'flex-start', origin: m.u ? '100% 0%' : '0% 0%',
      maxW: m.rec || m.sum ? 'min(88%,640px)' : (isMobile ? '84%' : 'min(78%,620px)'),
      pad: m.u ? '12px 18px' : '14px 18px', bg: m.u ? '#FFFFFF' : '#1A1D21', fg: m.u ? '#05080C' : (m.sm ? '#8FA3B5' : '#F2F5F8'),
      fs: m.sm ? '13px' : '15.5px', fw: m.b ? 700 : (m.u ? 500 : 400),
      text: m.t || '', hasText: !!m.t, isRec: !!m.rec, isSum: !!m.sum, rows: m.sum || [],
      items: (m.rec || []).map((r, j) => ({ ...r, bg: j === 0 ? 'rgba(34,211,238,0.10)' : 'rgba(255,255,255,0.03)', bd: j === 0 ? 'rgba(34,211,238,0.45)' : 'rgba(255,255,255,0.10)', tagC: j === 0 ? '#22D3EE' : '#8FA3B5' }))
    }));
    const live = !S.chatTyping && !S.dDone;

    return {
      isMobile, notMobile: !isMobile, menuOpen: S.menuOpen, menuLabel: S.menuOpen ? 'Fechar menu' : 'Abrir menu', menuVisible: isMobile && S.menuOpen, menuClosed: !S.menuOpen,
      toggleMenu: () => this.setState(s => ({ menuOpen: !s.menuOpen })),
      progRef: this.progRef, showDots: S.vw >= 1180, showCue: !isMobile && (S.vh || 800) >= 720,
      dots: this.SECS.map(([id, label]) => { const on = S.secActive === id; return { href: '#' + id, label, cur: on ? 'true' : 'false', to: on ? 1 : 0, w: on ? '22px' : '6px', bg: on ? '#22D3EE' : 'rgba(150,165,180,0.55)', sh: on ? '0 0 10px rgba(34,211,238,0.6)' : '0 0 0 1px rgba(3,7,12,0.25)' }; }),
      navLinks, openDiagTop: () => S.dDone ? this.scrollToId('diagnostico') : this.openDiag({}, S.dStep),
      hasWhats: !!waHref, waHref, hasMail: !!C.email, mailHref: C.email ? `mailto:${C.email}` : '',
      heroAlign: isMobile ? 'center' : 'left', heroJustify: isMobile ? 'center' : 'flex-start', heroMx: isMobile ? '0 auto' : '0', heroMl: isMobile ? 'auto' : '0', heroBleed: isMobile ? 0 : Math.round(Math.max(0, Math.min(240, (S.vw - 1380) / 2))), heroPadBot: isMobile ? '12px' : 'clamp(48px,7vh,96px)', motionOk: !(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches), heroWaDir: 'row', heroWaAlign: 'center', heroH1Sz: isMobile ? 'clamp(30px,9vw,40px)' : 'clamp(34px,5.2vw,74px)', heroH1Max: isMobile ? 'none' : '12ch', heroWaFs: isMobile ? 'clamp(12px,3.5vw,14px)' : '14px', heroWaWs: isMobile ? 'nowrap' : 'normal', heroEyeSz: isMobile ? '12px' : '13.5px', heroEyeLs: isMobile ? '0.06em' : '0.07em', heroBtnDir: isMobile ? 'column' : 'row', heroBtnAlign: isMobile ? 'center' : 'stretch', heroBtnW: isMobile ? 'min(100%,300px)' : 'auto', heroBtnMt: isMobile ? '26px' : '32px', heroPadTop: isMobile ? '28px' : 'clamp(36px,5.5vw,68px)',
      heroParallax: this.heroParallax,
      services: [
        { icon: I('monitor'), title: 'Presença Digital', desc: 'Site que atrai clientes.', href: '#sol-sites' },
        { icon: I('layers'), title: 'Gestão da Empresa', desc: 'Vendas e finanças em ordem.', href: '#sol-gestao' },
        { icon: I('zap'), title: 'Automação Inteligente', desc: 'Atendimento mais rápido.', href: '#sol-auto' },
        { icon: I('headphones'), title: 'Suporte Contínuo', desc: 'Apoio depois da entrega.', href: '#faq' }
      ],
      hsPos: S.hsPin ? 'sticky' : 'relative', hsTop: S.hsPin ? '64px' : '0', hsPinH: S.hsPin ? 'calc(100vh - 64px)' : 'auto', hsOv: S.hsPin ? 'hidden' : 'auto', hsSnap: S.hsPin ? 'none' : 'x mandatory',
      hsPadY: S.hsPin ? 'clamp(20px,3.4vh,44px) 0 clamp(14px,2.4vh,28px)' : 'clamp(40px,6vw,72px) 0',
      hsGap: isMobile ? '12px' : 'clamp(16px,2vw,28px)',
      hsPadX: isMobile ? '20px' : 'calc(max(clamp(20px,4vw,48px), (100vw - 1224px * var(--hsz,1)) / 2) / var(--hsz,1))',
      /* slide um pouco mais estreito que a tela para o seguinte "espiar" na borda (pista de que arrasta) */
      probSlideW: isMobile ? 'calc(100vw - 72px)' : `min(1224px, calc((100vw - ${S.hsPin ? 248 : 160}px) / var(--hsz,1)))`,
      hsArrows: !isMobile, hsCursor: isMobile ? 'auto' : 'grab',
      probCount: `0${S.problem + 1} / 04`,
      probPrev: () => this.hsStep('problemas', -1), probNext: () => this.hsStep('problemas', 1),
      solPrev: () => this.hsStep('solucoes', -1), solNext: () => this.hsStep('solucoes', 1),
      probPrevV: S.problem > 0 ? 'visible' : 'hidden', probNextV: S.problem < 3 ? 'visible' : 'hidden',
      solPrevV: S.solIdx > 0 ? 'visible' : 'hidden', solNextV: S.solIdx < 3 ? 'visible' : 'hidden',
      probWrap: S.vw >= 1180 ? 'nowrap' : 'wrap', probZoom: S.vw >= 1180 ? '1.36' : '1', probCardW: S.vw >= 1180 ? '272px' : 'auto', probCardFlex: S.vw >= 1180 ? 'none' : '1 1 280px',
      ps0: ps[0], ps1: ps[1], ps2: ps[2], ps3: ps[3],
      scFs: isMobile ? '12px' : '13.5px',
      /* Soluções B: cartões de larguras diferentes (Sites, Anúncios e Gestão largos; Atendimento mais estreito) */
      solW0: isMobile ? 'calc(100vw - 56px)' : (S.hsPin ? 'min(1160px, calc((100vw - 2 * clamp(20px,4vw,48px)) / var(--hsz,1)))' : 'min(1160px, calc((100vw - 160px) / var(--hsz,1)))'),
      solW1: isMobile ? 'calc(100vw - 56px)' : 'min(860px, calc((100vw - 160px) / var(--hsz,1)))',
      solW2: isMobile ? 'calc(100vw - 56px)' : 'min(600px, calc((100vw - 160px) / var(--hsz,1)))',
      solW3: isMobile ? 'calc(100vw - 56px)' : 'min(1060px, calc((100vw - 2 * clamp(20px,4vw,48px)) / var(--hsz,1)))',
      solPad: isMobile ? '24px 18px' : solShort ? '22px 28px' : 'clamp(24px,2.6vw,40px)', solAlign: isMobile ? 'flex-start' : 'stretch', solFundo: this.fundo, solCurto: solShort ? 'sim' : 'nao',
      /* tela baixa com pin (ex.: 1180x600, 1366x657): cabeçalho e cartões compactos para o trilho caber sem zoom pequeno */
      solH2: solShort ? 'clamp(26px,2.6vw,34px)' : 'clamp(28px,3.6vw,44px)', solRotMb: solShort ? '8px' : '14px', solAbasMt: solShort ? '18px' : 'clamp(14px,2.6vh,30px)',
      solAbaH: solShort ? '36px' : '44px', solAbaPad: solShort ? '8px 18px 2px 0' : '12px 18px 6px 0',
      solGap: solShort ? '12px' : '18px', siteColMax: solShort ? '470px' : 'none', siteColGap: solShort ? '10px' : '14px', solPD: solShort ? 'none' : 'block',
      solSteps: ['Sites', 'Anúncios', 'Atendimento', 'Gestão'].map((label, i) => { const on = S.solIdx === i; return { label, n: `0${i + 1}`, pressed: on, line: i <= S.solIdx ? '#03070C' : '#DDE1E4', fg: on ? '#03070C' : '#5B636B', fw: on ? 700 : 500, onClick: () => this.goHs('solucoes', i) }; }),
      probSteps: ['Presença', 'Clientes', 'Atendimento', 'Gestão'].map((label, i) => { const on = S.problem === i; return { label, n: `0${i + 1}`, pressed: on, bg: on ? '#22D3EE' : 'transparent', fg: on ? '#02131A' : '#C7D0DA', bd: on ? '#22D3EE' : 'rgba(34,211,238,0.35)', onClick: () => this.goHs('problemas', i) }; }),
      pA: pcard(0), pE: pcard(1), pB: pcard(2), pD: pcard(3), probCols, probRows, adsDests, adsDest, problemSol: { title: P.sol, text: P.text, cta: P.cta, benefits: this.PROB_BEN[S.problem], chips: P.chips.map(([label, icon, href]) => ({ label, icon: I(icon), href })) },
      probV0: S.problem === 0, probV1: S.problem === 1, probV2: S.problem === 2, probV3: S.problem === 3,
      leadRows: [
        { icon: I('message-square'), t: 'Nova mensagem', s: 'Cliente A · agora', tag: 'Respondida', bg: '#22D3EE', fg: '#02131A' },
        { icon: I('globe'), t: 'Pedido de orçamento', s: 'Site · há 2 min', tag: 'Registrado', bg: 'transparent', fg: '#FFFFFF' },
        { icon: I('bell'), t: 'Equipe avisada', s: 'Vendas · há 3 min', tag: 'Em andamento', bg: 'transparent', fg: '#FFFFFF' }
      ],
      autoSeq: [['file-text', 'Orçamento criado em formulário digital', 'digital'], ['send', 'Enviado ao cliente', 'automático'], ['list-checks', 'Etapas acompanhadas pela equipe', 'organizado'], ['bell', 'Lembrete de retorno programado', 'automático']].map(([ic, t, s], i) => ({ icon: I(ic), t, s, bg: i === 0 ? '#22D3EE' : 'transparent', filter: i === 0 ? 'none' : 'invert(1)', line: i === 3 ? 'transparent' : 'rgba(255,255,255,0.25)' })),
      hubMods: this.MODULES.map(m => ({ label: m.label, icon: I(m.icon) })),
      continueProblem: () => this.openDiag({ challenge: P.chal, intent: ['site', 'ads', 'auto', 'gest'][S.problem], intentChal: P.chal, q1: d.challenge === P.chal ? d.q1 : [], q2: d.challenge === P.chal ? d.q2 : null }, 1),
      siteCats, siteNote: sNote, sitePre: () => this.preloadDemos(), siteCatCols: isMobile ? 'repeat(2,minmax(0,1fr))' : 'repeat(4,minmax(0,1fr))',
      siteImgD: this.demoSrc(sKey, 1440), siteImgM: this.demoSrc(sKey, 390), siteAltD: `Página inicial da ${sBrand}, empresa fictícia, no computador`, siteAltM: `Página inicial da ${sBrand}, empresa fictícia, no celular`,
      chatOp1: ast >= 0 ? 1 : 0.35, chatOp2: ast >= 1 ? 1 : 0, chatOp3: ast >= 2 ? 1 : 0,
      diagSite: () => this.openDiag({ challenge: 0, intent: 'site', intentChal: 0, q1: [], q2: null }, 1),
      diagAds: () => this.openDiag({ challenge: 0, intent: 'ads', intentChal: 0, q1: [], q2: null }, 1),
      diagAuto: () => this.openDiag({ challenge: 2, intent: 'auto', intentChal: 2, q1: [], q2: null }, 1),
      solTabs, mod, autoSteps, simulateAuto: () => { this.autoUser = true; this.simulateAuto(); },
      /* leitor de tela: um aviso só, no fim, e só quando a pessoa pediu a simulação */
      autoStatus: this.autoUser && S.autoStep >= 3 && !S.autoRunning ? 'Simulação concluída: mensagem recebida, solicitação registrada, agenda atualizada e equipe avisada.' : '', autoLabel: S.autoStep >= 3 && !S.autoRunning ? 'Simular de novo' : 'Simular atendimento',
      diagGestao: () => this.openDiag({ challenge: 3, intent: 'gest', intentChal: 3, q1: [], q2: null }, 1),
      opRef: this.opRef, statsRef: this.statsRef, formRef: this.formRef, pilotoListRef: this.pilotoListRef,
      flowNodes, flowLinks, adsChips, flowTitle: FT.label, flowCaption: FT.cap, flowAds: fs === 2, mFoot: fs === 0 || allLit ? FT.cap : '', mFootD: (fs === 0 || allLit || S.flowPaused) ? 'flex' : 'none',
      /* no celular a linha sai da borda de baixo do círculo (altura 236, centro em 42%) e desce até a lista */
      mBusUp: Math.round(236 - 236 * 0.42 - (S.isMobile ? 150 : 172) / 2),
      flowTicks: [1, 2, 3, 4, 5].map(k => ({ bg: fs >= k ? '#FFFFFF' : 'rgba(255,255,255,0.22)' })),
      cubeSize: S.isMobile ? 150 : (S.vw >= 1200 ? 200 : 172), flowLight: hiCube ? 1 : 0.72, flowHalo: hiCube ? 0.17 : 0.09, flowFloor: hiCube ? 0.2 : 0.11,
      mSpine: fs === 0 ? 0 : fs >= 5 ? 100 : Math.round((fs - 0.4) / 5 * 100), mBusOp: fs >= 1 ? 0.85 : 0.25,
      flowPaused: S.flowPaused, flowResume: () => this.setState({ flowPaused: false }, () => this.handleScroll()),
      benefits: [
        { t: 'Nenhuma informação se perde pelo caminho.', d: 'As informações acompanham o cliente.' },
        { t: 'Menos tarefas manuais, mais tempo para crescer.', d: 'Automatize atividades repetitivas.' },
        { t: 'Acompanhe sua operação em tempo real.', d: 'Acompanhe vendas, despesas e resultados.' },
        { t: 'Cresce junto com o seu negócio, sem recomeçar do zero.', d: 'Amplie suas soluções conforme sua evolução.' }
      ],
      stats: this.STATS.map((s, i) => ({ ...s, ref: this.statRefs[i], init: this.statFinal || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? s.n : 0 })),
      segListFlex: isMobile ? '1 1 100%' : '0 0 320px', segListDir: isMobile ? 'row' : 'column', segListBr: isMobile ? '0' : '1px solid rgba(255,255,255,0.08)', segListBb: isMobile ? '1px solid rgba(255,255,255,0.08)' : '0', segOtherMt: isMobile ? '0' : 'auto',
      segOther: () => this.openDiag({ segment: 4 }, d.challenge === null ? 0 : 1),
      segments, seg,
      pilotoRef: this.pilotoRef, pilotoHeight: isMobile ? 'auto' : '350vh', pilotoProgress: S.piloto + 1, pilotoNum: `0${S.piloto + 1}`,
      pilotoKnot: Math.round(Math.max(320, Math.min(660, (S.vh || 820) - 250, (S.vw || 1440) * 0.44))), pilotoKnotP: this.reduce ? S.piloto + 1 : Math.max(S.piloto + 0.01, Math.min(S.piloto + 0.999, S.pilotoP)),
      pilotoKnotM: 168, pilotoKnotPM: S.pM + 1, pilotoNumM: `0${S.pM + 1}`, pilotoCurM: this.PILOTO[S.pM],
      pilotoKnotLabel: 'Escultura metálica abstrata: três fitas entrelaçadas que se montam a cada etapa do método',
      pilotoCur: pc, pilotoSteps, pilotoLetters, pilotoMobile, pilotoMobileCta: () => this.openDiag({}, 0),
      pilotoBtnLabel: S.piloto === 5 ? 'Solicitar diagnóstico' : S.piloto === 0 ? 'Conhecer o método' : 'Próxima etapa',
      pilotoBtn: () => S.piloto === 5 ? this.openDiag({}, 0) : this.goPiloto(S.piloto + 1),
      agents, agent,
      diagFacts: [{ icon: 'assets/icons/cy/zap.svg', t: 'Leva menos de 2 minutos.' }, { icon: 'assets/icons/cy/message-circle.svg', t: 'Uma conversa rápida, no seu ritmo.' }, { icon: 'assets/icons/cy/shield-check.svg', t: this.LEADS.netlify ? 'Contato só com a sua autorização.' : 'Por enquanto, nenhum dado é enviado.' }],
      chatMsgs, chatTyping: S.chatTyping, chatStatus: S.chatTyping ? 'digitando…' : S.dSending ? 'enviando…' : this.LEADS.netlify ? 'Direcionamento por regras simples' : 'Regras simples · nenhum dado é enviado',
      cS0: live && S.dStep === 0, cS1: live && S.dStep === 1, cS2: live && S.dStep === 2, cS4: live && S.dStep === 4,
      ctlDisp: live && S.dStep !== 3 ? 'flex' : 'none', panelMax: S.dStep === 4 && !S.dDone ? (isMobile ? '64%' : '60%') : (isMobile ? '58%' : '52%'),
      nextOp: S.chatTyping || S.dSending ? 0.4 : 1, nextBusy: S.chatTyping || S.dSending, pillH: isMobile ? '40px' : '44px', pillPad: isMobile ? '8px 14px' : '11px 18px', pillFs: isMobile ? '14px' : '15px', chatH: S.vw >= 1040 ? '640px' : isMobile ? 'min(640px, calc(100svh - 90px))' : '620px',
      backC: S.dStep === 0 ? '#4B5560' : '#B4BCC6', backHover: S.dStep === 0 ? '#4B5560' : '#FFFFFF', backCur: S.dStep === 0 ? 'default' : 'pointer', claraW: isMobile ? '132px' : 'min(58%,250px)',
      formMinH: S.vw >= 1040 ? '600px' : 'auto', diagWide: S.vw >= 1040, diagNarrow: S.vw < 1040, dStepName: stepNames[S.dStep],
      diagOpen: S.diagOpen, dDone: S.dDone, dNotDone: !S.dDone, d,
      dPct: S.dDone ? 100 : (S.dStep / 5) * 100 + 4, dNum: S.dStep + 1, dTitle: titles[S.dStep],
      dStepsNav: stepNames.map((label, i) => ({ label: isMobile ? `${i + 1}` : `${i + 1}. ${label}`, current: i === S.dStep && !S.dDone ? 'step' : 'false', bar: S.dDone || i <= S.dStep ? '#22D3EE' : 'rgba(255,255,255,0.14)', fg: S.dDone || i <= S.dStep ? '#FFFFFF' : '#D1D1D1' })),
      dS0: S.dStep === 0, dS1: S.dStep === 1, dS2: S.dStep === 2, dS3: S.dStep === 3, dS4: S.dStep === 4,
      dChallengeOpts: this.CHALLENGES.map((label, i) => ({ label, ...opt(d.challenge === i), onClick: () => this.setD(d.challenge === i ? {} : { challenge: i, q1: [], q2: null }) })),
      dSegOpts: this.SEGS.map((label, i) => ({ label, ...opt(d.segment === i), onClick: () => this.setD({ segment: i }) })),
      dSizeOpts: this.SIZES.map((label, i) => ({ label, ...opt(d.size === i), onClick: () => this.setD({ size: i }) })),
      dQ1Label: cond.q1, dQ2Label: cond.q2,
      dQ1Opts: cond.o1.map(label => ({ label, ...opt(d.q1.includes(label)), onClick: () => this.setD({ q1: d.q1.includes(label) ? d.q1.filter(x => x !== label) : [...d.q1, label] }) })),
      dQ2Opts: cond.o2.map(label => ({ label, ...opt(d.q2 === label), onClick: () => this.setD({ q2: label }) })),
      dPrefOpts: ['WhatsApp', 'Ligação', 'E-mail'].map(label => ({ label, ...opt(d.pref === label), onClick: () => this.setD({ pref: label }) })),
      dRec: R, fName: field('name'), fCompany: field('company'), fPhone: field('phone'), fEmail: field('email'),
      fConsent: e => this.setD({ consent: e.target.checked }),
      hasErr: !!S.dErr, dErr: S.dErr,
      dBack: () => { if (S.dStep > 0 && !S.chatTyping) { clearTimeout(this.typeT); this.setState({ dStep: S.dStep - 1, dErr: '', chatTyping: false }); this.chatScroll(); this.chatOptsIn(); } }, dBackDisabled: S.dStep === 0, dBackOp: S.dStep === 0 ? 0.35 : 1,
      dNext, dNextLabel: S.dStep === 3 ? 'Quero receber o contato' : S.dStep === 4 ? (S.dSending ? 'Enviando…' : 'Enviar solicitação') : 'Continuar',
      dFallback: S.dFail && !!S.dErr && !!(waHref || C.email), dFallbackLabel: fbMail ? 'Enviar por e-mail' : 'Enviar pelo WhatsApp',
      dFallbackHref: (() => { const txt = `Olá! Fiz o diagnóstico com a CLARA no site da CORE 3.\n\n${dSummary.map(r => `${r.k}: ${r.v}`).join('\n')}`; return !fbMail && waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent(txt)}` : C.email ? `mailto:${C.email}?subject=${encodeURIComponent('Diagnóstico CLARA')}&body=${encodeURIComponent(txt)}` : ''; })(),
      dSummary, dFirstName: d.name.trim().split(' ')[0] || '',
      dRestart: () => this.chatType({ dDone: false, dSent: false, dFail: false, dStep: 0, d: { challenge: null, segment: null, size: null, q1: [], q2: null, name: '', company: '', phone: '', email: '', pref: 'WhatsApp', consent: false } }),
      faqs: [
        ['Quais serviços a CORE 3 oferece?', 'Sites, anúncios, automação de atendimento e sistemas de gestão. Tudo pensado para sua empresa vender mais, atender melhor e se organizar.'],
        ['Como funciona o diagnóstico?', `Você responde algumas perguntas sobre o seu negócio. Com isso, indicamos um primeiro caminho e combinamos uma conversa. ${this.LEADS.netlify ? 'Suas respostas chegam à nossa equipe, que retorna pelo canal que você escolher.' : 'Por enquanto, nenhum dado é enviado pelo site.'}`],
        ['Como funciona o atendimento depois da entrega?', 'Depois da entrega, acompanhamos a solução em uso, fazemos ajustes e planejamos as próximas evoluções.'],
        ['Quanto tempo leva para um projeto?', 'Depende do tamanho do projeto. O prazo é definido depois do diagnóstico, junto com o escopo.']
      ].map(([q, a, provisional], i) => { const open = S.faq === i; return { q, a, provisional: !!provisional, open, id: `faq-${i}`, sign: open ? '−' : '+', signBg: open ? '#000000' : 'transparent', signFg: open ? '#FFFFFF' : '#000000', bd: open ? '#000000' : '#D1D1D1', onClick: () => this.setState({ faq: open ? -1 : i }) }; }),
      footCols: [
        { title: 'Soluções', links: [['Presença Digital', '#sol-sites'], ['Gestão da Empresa', '#sol-gestao'], ['Automação Inteligente', '#sol-auto'], ['Suporte Contínuo', '#faq']] },
        { title: 'Segmentos', links: this.SEGMENTS.map(s => [s.title, '#segmentos']) },
        { title: 'Atendimento', links: [['Diagnóstico com a CLARA', '#diagnostico'], ['Dúvidas', '#faq']] },
        { title: 'CORE 3', links: [['Sobre', '#operacao'], ['Dúvidas', '#faq'], ['Contato', '#diagnostico']] }
      ].map(c => ({ title: c.title, links: c.links.map(([label, href]) => ({ label, href })) })),
      socials: [['instagram', 'Instagram'], ['youtube', 'YouTube'], ['tiktok', 'TikTok'], ['linkedin', 'LinkedIn'], ['whatsapp', 'WhatsApp']].map(([k, label]) => ({ label, href: k === 'whatsapp' ? waHref : C[k], icon: ['tiktok', 'whatsapp'].includes(k) ? `assets/icons/social-${k}.svg` : I(k), filter: ['tiktok', 'whatsapp'].includes(k) ? 'none' : 'invert(1)' })).filter(s => s.href),
      year: new Date().getFullYear(),
      toast: S.toast, toastShow, toastClose: () => this.setState({ toast: null }), toastAction: () => { this.setState({ toast: null }); this.openDiag({}, 0); }
    };
  }
}

return Component;
});
DC.register("GlassCube", "\n<div style=\"position:relative;width:{{ s }}px;height:{{ s }}px;perspective:{{ persp }}px;pointer-events:none;\">\n  <div style=\"position:absolute;inset:0;transform-style:preserve-3d;transform:{{ rot }};\">\n    <div style=\"position:absolute;left:50%;top:50%;width:{{ coreS }}px;height:{{ coreS }}px;margin:{{ coreM }}px 0 0 {{ coreM }}px;transform-style:preserve-3d;opacity:{{ coreOp }};transform:scale({{ coreScale }});transition:{{ tr }};\">\n      <sc-for list=\"{{ coreFaces }}\" as=\"c\" hint-placeholder-count=\"0\">\n        <div style=\"position:absolute;inset:0;transform:{{ c }};border:1px solid rgba(255,255,255,0.55);background:rgba(255,255,255,0.07);box-shadow:inset 0 0 {{ coreGlow }}px rgba(255,255,255,0.35);\"></div>\n      </sc-for>\n    </div>\n    <sc-for list=\"{{ lines }}\" as=\"l\" hint-placeholder-count=\"0\">\n      <div style=\"position:absolute;left:50%;top:50%;width:{{ l.len }}px;height:1px;margin-left:{{ l.m }}px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.85) 50%,rgba(255,255,255,0));transform:{{ l.t }};opacity:{{ l.op }};transition:{{ tr }};\"></div>\n    </sc-for>\n    <sc-for list=\"{{ faces }}\" as=\"f\" hint-placeholder-count=\"0\">\n      <div style=\"position:absolute;inset:0;transform:{{ f.t }};opacity:{{ f.op }};background:{{ f.bg }};border:1px solid {{ f.bd }};box-shadow:{{ f.shadow }};transition:{{ tr }};display:flex;align-items:center;justify-content:center;backface-visibility:visible;\">\n        <sc-if value=\"{{ f.spec }}\" hint-placeholder-val=\"{{ false }}\">\n          <span style=\"position:absolute;left:9%;top:7%;width:22%;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,0.95),rgba(255,255,255,0));opacity:{{ specOp }};transition:{{ tr }};\"></span>\n        </sc-if>\n        <sc-if value=\"{{ f.logo }}\" hint-placeholder-val=\"{{ false }}\">\n          <img width=\"344\" height=\"176\" loading=\"lazy\" decoding=\"async\" src=\"assets/c3-symbol.png\" alt=\"\" style=\"height:auto;width:52%;opacity:{{ logoOp }};transform:scale({{ logoScale }});filter:drop-shadow(0 0 6px rgba(255,255,255,0.45));transition:{{ tr }};\">\n        </sc-if>\n        <sc-if value=\"{{ f.glyph }}\" hint-placeholder-val=\"{{ false }}\">\n          <span style=\"font-family:Orbitron,sans-serif;font-weight:600;color:#FFFFFF;font-size:{{ glyphSize }}px;letter-spacing:0.02em;opacity:0.92;\">{{ glyph }}</span>\n        </sc-if>\n      </div>\n    </sc-for>\n  </div>\n</div>\n", function (DCLogic, React) {

class Component extends DCLogic {
  state = { ready: !this.props.assemble };
  componentDidMount() {
    this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.props.assemble && !this.reduce) this.t0 = setTimeout(() => this.setState({ ready: true }), Number(this.props.delay || 0) + 80);
    else if (!this.state.ready) this.setState({ ready: true });
  }
  componentWillUnmount() { clearTimeout(this.t0); }
  renderVals() {
    const s = Number(this.props.size ?? 200), h = s / 2;
    const progress = this.state.ready ? Number(this.props.progress ?? 6) : 0;
    const glow = !!(this.props.glow ?? false);
    const light = Math.max(0, Math.min(1, Number(this.props.light ?? (glow ? 1 : 0.4))));
    const lit = progress >= 6;
    const glyph = this.props.glyph || '';
    const logo = this.props.logo ?? false;
    const rx = Number(this.props.rx ?? -18), ry = Number(this.props.ry ?? 30);
    // [transform, stage at which the face is closed]
    const base = [['rotateY(180deg)', 2], ['rotateY(-90deg)', 2], ['rotateX(-90deg)', 2], ['rotateY(90deg)', 4], ['rotateX(90deg)', 4], ['rotateY(0deg)', 5]];
    const L = lit ? light : light * 0.6;
    const prem = this.props.finish === 'premium';
    const SH = [0.35, 0.7, 0.3, 0.7, 1.45, 1];
    const faces = base.map(([r, need], i) => {
      const on = progress >= need, frame = !on && progress >= 1, front = i === 5;
      if (prem) {
        const k = SH[i] * (0.65 + 0.5 * L);
        return {
          t: `${r} translateZ(${on ? h : h + s * 0.16}px)`, op: on || frame ? 1 : 0,
          bg: on ? `linear-gradient(155deg,rgba(255,255,255,${(0.17 * k).toFixed(3)}) 0%,rgba(255,255,255,${(0.035 * k).toFixed(3)}) 52%,rgba(255,255,255,${(0.09 * k).toFixed(3)}) 100%)` : 'transparent',
          bd: on ? `rgba(255,255,255,${Math.min(1, 0.55 + 0.32 * SH[i] * (0.6 + 0.4 * L)).toFixed(2)})` : 'rgba(255,255,255,0.2)',
          shadow: on ? `inset 0 0 ${Math.round(s * 0.12)}px rgba(255,255,255,${(0.06 + 0.1 * k).toFixed(3)}), inset 0 1px 0 rgba(255,255,255,${(0.35 * k).toFixed(2)})${lit && glow ? `, 0 0 ${Math.round(s * 0.18)}px rgba(255,255,255,${(0.06 + 0.07 * L).toFixed(3)})` : ''}` : 'none',
          spec: (front || i === 4) && on, logo: front && logo, glyph: front && !!glyph
        };
      }
      return {
        t: `${r} translateZ(${on ? h : h + s * 0.16}px)`,
        op: on ? 1 : frame ? 1 : 0,
        bg: on ? `linear-gradient(140deg,rgba(255,255,255,${0.10 + 0.06 * L}) 0%,rgba(255,255,255,0.025) 48%,rgba(255,255,255,${0.04 + 0.05 * L}) 100%)` : 'transparent',
        bd: on ? `rgba(255,255,255,${0.62 + 0.3 * L})` : 'rgba(255,255,255,0.2)',
        shadow: on ? `inset 0 0 ${Math.round(s * 0.09)}px rgba(255,255,255,${0.08 + 0.14 * L})${lit && glow ? `, 0 0 ${Math.round(s * 0.14)}px rgba(255,255,255,${0.10 + 0.08 * L})` : ''}` : 'none',
        spec: front && on, logo: front && logo, glyph: front && !!glyph
      };
    });
    const coreS = Math.round(s * 0.3);
    const coreFaces = ['rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)'].map(r => `${r} translateZ(${coreS / 2}px)`);
    const len = Math.round(s * 0.62);
    const lines = ['rotateZ(45deg)', 'rotateZ(-45deg)', 'rotateY(90deg) rotateZ(45deg)', 'rotateY(90deg) rotateZ(-45deg)']
      .map(t => ({ len, m: -len / 2, t, op: progress >= 3 ? (lit ? 0.22 : 0.55) : 0 }));
    return {
      s, persp: Math.round(s * 5), rot: `rotateX(${rx}deg) rotateY(${ry}deg)`, faces, lines, glyph,
      coreS, coreM: -coreS / 2, coreFaces, coreOp: progress >= 1 ? (lit ? 0 : 0.9) : 0, coreScale: progress >= 1 ? 1 : 0.6,
      coreGlow: Math.round(coreS * 0.3),
      tr: this.reduce ? 'none' : 'transform .8s cubic-bezier(.2,.8,.2,1), opacity .7s ease, box-shadow .7s ease, border-color .7s ease, background .7s ease',
      glyphSize: Math.round(s * 0.22), logoOp: logo && lit ? 0.94 : 0, logoScale: logo && lit ? 1 : 0.9,
      specOp: 0.5 + 0.5 * L
    };
  }
}

return Component;
});
DC.register("ChromeKnot", "\n<div role=\"img\" aria-label=\"{{ label }}\" style=\"position:relative;width:{{ size }}px;height:{{ size }}px;\">\n  <canvas ref=\"{{ cv }}\" width=\"{{ px }}\" height=\"{{ px }}\" style=\"position:absolute;left:-10%;top:-10%;width:120%;height:120%;display:block;pointer-events:none;\"></canvas>\n</div>\n", function (DCLogic, React) {

class Component extends DCLogic {
  cv = React.createRef();
  PARTS = [
    { k: 1, T: 10.5, N: 160, a: 13.5, b: -8.4, c: -42.9, off: [-6, -3], from: [16, -40], fn: t => [64.4 * Math.cos(t), 43.6 * Math.sin(t), 18.5 * Math.sin(2 * t + 3.1135) + 0.16 * Math.sin(3 * t + 0.6)] },
    { k: 2, T: 3.4, N: 110, a: 13.5, b: -8.4, c: -42.9, off: [0, 0], from: [24, 30], fn: t => [0.58 * 64.4 * Math.cos(t), 0.58 * 43.6 * Math.sin(t), 0.58 * 18.5 * Math.sin(2 * t + 3.1135)], g: 1 },
    { k: 3, T: 10.5, N: 160, a: 16.1, b: -16.1, c: 23, off: [6, -3], from: [14, 44], fn: t => [61.7 * Math.cos(t), 42.5 * Math.sin(t), 20.1 * Math.sin(2 * t + 2.821) + 0.77 * Math.sin(3 * t + 2.55)] },
    { k: 4, T: 10.5, N: 160, a: -0.55, b: -9.9, c: 86.8, off: [0, 6], from: [-26, 30], fn: t => [59.3 * Math.cos(t), 39.7 * Math.sin(t), 21.7 * Math.sin(2 * t + 2.926) + 2.48 * Math.sin(3 * t + 5.83)] }
  ];
  renderVals() {
    const size = this.props.size ?? 420;
    return { cv: this.cv, size, px: Math.round(size * 1.2 * Math.min(2, (typeof window !== 'undefined' && window.devicePixelRatio) || 1)), label: this.props.label ?? 'Escultura metálica em montagem' };
  }
  componentDidMount() { this.draw(); }
  componentDidUpdate() { this.draw(); }
  draw() {
    const cv = this.cv.current; if (!cv) return;
    const ctx = cv.getContext('2d'), W = cv.width, u = W / 240;
    const P = Math.max(0, Math.min(6, Number(this.props.progress ?? 6)));
    const cl = v => Math.max(0, Math.min(1, v)), ease = t => t * t * (3 - 2 * t), sm = (a, b, x) => ease(cl((x - a) / (b - a)));
    const b = k => cl((P - k) / 0.5);
    const f = ease(b(5)), core = ease(cl((P + 0.25) / 0.5));
    const rad = Math.PI / 180, V = -28 * rad;
    const rot = (x, y, z, a, bb, c) => {
      const y1 = y * Math.cos(a) - z * Math.sin(a), z1 = y * Math.sin(a) + z * Math.cos(a);
      const x2 = x * Math.cos(bb) + z1 * Math.sin(bb), z2 = -x * Math.sin(bb) + z1 * Math.cos(bb);
      const x3 = x2 * Math.cos(c) - y1 * Math.sin(c), y3 = x2 * Math.sin(c) + y1 * Math.cos(c);
      return [x3, y3 * Math.cos(V) - z2 * Math.sin(V), y3 * Math.sin(V) + z2 * Math.cos(V)];
    };
    const nrm = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
    const K1 = nrm([-0.45, -0.7, 0.55]), K2 = nrm([0.75, 0.3, 0.55]), K3 = nrm([0.1, 0.9, 0.4]);
    const L = [-0.6, -0.8], dot = (a, c) => a[0] * c[0] + a[1] * c[1] + a[2] * c[2];
    const env = (nx, ny, s) => {
      const Nz = Math.sqrt(Math.max(0, 1 - s * s)), R = [2 * Nz * nx * s, 2 * Nz * ny * s, 2 * Nz * Nz - 1];
      let v = 0.03 + 0.78 * sm(-0.1, 0.14, -R[1]);
      v += 1.1 * Math.pow(Math.max(0, dot(R, K1)), 10) + 0.5 * Math.pow(Math.max(0, dot(R, K2)), 16) + 0.16 * Math.pow(Math.max(0, dot(R, K3)), 6);
      v *= 0.42 + 0.58 * sm(-0.25, 0.45, Math.sin(R[0] * 4.2 + R[1] * 2.6 + 0.8));
      return cl(v * (0.2 + 0.8 * sm(-0.95, 0.35, R[2])));
    };
    const gr = v => { const g = Math.round(255 * Math.pow(cl(v), 0.85)); return `rgb(${g},${g},${g})`; };
    const FR = [0.92, 0.72, 0.54, 0.38, 0.24, 0.12];
    const segs = [], tips = [];
    this.PARTS.forEach(p => {
      let g = b(p.k); if (p.g) g = cl(g * 1.2);
      if (g <= 0) return;
      const e = ease(g), sc = (1 + (1 - f) * 0.04) * (0.9 + 0.1 * e);
      const a = (p.a + (1 - e) * p.from[0]) * rad, bb = p.b * rad, c = (p.c + (1 - e) * p.from[1]) * rad;
      const ox = 120 + p.off[0] * (1 - f), oy = 120 + p.off[1] * (1 - f), closed = e > 0.999;
      const tot = Math.max(2, Math.ceil(p.N * e)), span = Math.PI * 2 * e, th0 = -Math.PI * 0.6, pts = [];
      for (let i = 0; i <= tot; i++) {
        const q0 = p.fn(th0 + span * (i / tot)), q = rot(q0[0] * sc, q0[1] * sc, q0[2] * sc, a, bb, c), s = 560 / (560 - q[2]);
        pts.push({ x: ox + q[0] * s, y: oy + q[1] * s, z: q[2], s });
      }
      if (closed) pts.pop();
      const n = pts.length, cnt = closed ? n : n - 1;
      for (let i = 0; i < cnt; i++) {
        const A = pts[i], B = pts[(i + 1) % n];
        const dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy) || 1;
        segs.push({ A, B, dx, dy, nx: -dy / l, ny: dx / l, z: (A.z + B.z) / 2, T: p.T });
      }
      if (g < 1) { const t = pts[n - 1]; tips.push({ x: t.x, y: t.y, r: p.T * 1.1, op: Math.sin(g * Math.PI) * 0.9 + 0.1 }); }
    });
    segs.sort((m, q) => m.z - q.z);
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, W);
    ctx.setTransform(u, 0, 0, u, 0, 0);
    const glow = (x, y, r, al, sy = 1) => {
      ctx.save(); ctx.translate(x, y); ctx.scale(1, sy);
      const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, r); gg.addColorStop(0, `rgba(255,255,255,${al})`); gg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.restore();
    };
    glow(120, 120, 98, 0.05 + 0.06 * core + 0.1 * f);
    glow(120, 212, 76, 0.06 + 0.3 * f, 0.1);
    if (core > 0) {
      const r = 4.5 * core;
      ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(120, 120, r * 1.6, 0, 7); ctx.fill();
      const gg = ctx.createRadialGradient(120 - r * 0.3, 120 - r * 0.4, 0, 120, 120, r);
      gg.addColorStop(0, '#FFFFFF'); gg.addColorStop(0.3, '#BDBDBD'); gg.addColorStop(0.7, '#2A2A2A'); gg.addColorStop(1, '#0C0C0C');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(120, 120, r, 0, 7); ctx.fill();
    }
    ctx.lineCap = 'butt';
    const stroke = (S, off, w, col, al, x = 0.3) => {
      ctx.globalAlpha = al; ctx.strokeStyle = col; ctx.lineWidth = w;
      ctx.beginPath(); ctx.moveTo(S.A.x - x * S.dx + S.nx * off, S.A.y - x * S.dy + S.ny * off);
      ctx.lineTo(S.B.x + x * S.dx + S.nx * off, S.B.y + x * S.dy + S.ny * off); ctx.stroke();
    };
    segs.forEach(S => {
      const Tm = S.T * (S.A.s + S.B.s) / 2, d = S.nx * L[0] + S.ny * L[1], dep = 0.76 + 0.24 * cl(0.5 + S.z / 120);
      stroke(S, 0, Tm * 1.5, '#000000', 0.18, 0);
      stroke(S, 0, Tm * 1.0, '#050505', 1, 0.04);
      FR.forEach(fr => { const s = (1 - fr) * 0.8 * d; stroke(S, s * Tm / 2, Tm * fr, gr(env(S.nx, S.ny, s) * dep * (0.82 + 0.18 * f)), 1); });
      const rim = cl((d - 0.15) * 1.2) * (0.45 + 0.45 * f);
      if (rim > 0.04 && Tm > 7) { const so = d * 0.72, ub = env(S.nx, S.ny, so) * dep, vv = ub + (1 - ub) * rim; stroke(S, so * Tm / 2, Math.max(0.5, Tm * 0.09), gr(vv), 1, 0.3); }
    });
    ctx.globalAlpha = 1;
    tips.forEach(t => { glow(t.x, t.y, t.r, t.op); ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = t.op; ctx.beginPath(); ctx.arc(t.x, t.y, 1.2, 0, 7); ctx.fill(); ctx.globalAlpha = 1; });
  }
}

return Component;
});
DC.mount('Home', document.getElementById('app'));
