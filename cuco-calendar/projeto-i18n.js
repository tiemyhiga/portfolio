/* Página do Cuco Calendar (estudo de caso do TFG).
 * Reaproveita o motor de tradução da home (assets/js/i18n.js) e só acrescenta
 * as chaves desta página, sobrescrevendo meta.title e meta.description.
 * Precisa rodar depois de i18n.js e antes de main.js.
 * Todos os números vêm do caderno do TFG (FAU USP, 2026).
 */
(function (window) {
  'use strict';

  const i18n = window.PortfolioI18n;
  if (!i18n) return;

  const PAGE = {
    'pt-BR': {
      'meta.title': 'Cuco Calendar · Tiemy Higa',
      'meta.description':
        'Estudo de caso do Cuco Calendar, meu TFG na FAU USP: um app de calendário e tarefas que reúne as agendas do Google, da Microsoft e da Apple, construído com entrevistas, testes de usabilidade e SUS 90,2.',

      'cc.back': 'Voltar para o início',
      'cc.eyebrow': 'Produto digital · TFG FAU USP, 2026',
      'cc.lead':
        'Um app de calendário e tarefas que reúne numa só tela as agendas do Google, da Microsoft e da Apple, sem conta nova e sem migrar nada. Nasceu de uma dor minha, virou meu Trabalho Final de Graduação na FAU USP e hoje está no ar, construído com pesquisa e teste de usabilidade a cada versão.',
      'cc.k1': 'Tipo',
      'cc.v1': 'Calendário e tarefas · web, celular e computador',
      'cc.k2': 'Meu papel',
      'cc.v2': 'Pesquisa, UX e interface, marca e design system',
      'cc.k3': 'Pesquisa',
      'cc.v3': '20 entrevistas, 2 rodadas de teste e 28 respostas ao SUS',
      'cc.k4': 'Situação',
      'cc.v4': 'No ar · 707 pessoas cadastradas até novembro de 2026',

      'cc.a.desk': 'O Cuco no computador: a semana com a ficha do evento aberta',
      'cc.a.mobile': 'O Cuco no celular: dia, semana, mês e ficha do evento',
      'cc.c.desk': 'O Cuco hoje no computador',
      'cc.c.mobile': 'E no celular: dia, semana, mês e ficha do evento',
      'cc.webapp': 'Usar no navegador ↗',

      'cc.s1': 'O problema',
      'cc.s1note': 'Uma dor pessoal que virou pergunta de pesquisa.',
      'cc.p1a':
        'Eu administrava quatro contas de e-mail ao mesmo tempo: coletivo, faculdade, pessoal e trabalho. Cada uma vivia num ecossistema, iCloud, Google ou Outlook, e eles quase não conversam. Para ver todos os compromissos, era preciso abrir o app certo de cada conta.',
      'cc.p1b':
        'Comecei pelo design autobiográfico: projetar para a própria dor e aprender com o uso. A pergunta seguinte era se a dor também era de outras pessoas.',
      'cc.p1side': 'O que as entrevistas confirmaram',
      'cc.p1t1': '16 de 20 pessoas recebiam compromissos em mais de uma conta',
      'cc.p1t2': 'Google na rotina de 19 das 20',
      'cc.p1t3': 'As dores aparecem nas bordas: fuso horário, viagens e evento de dia inteiro que não bloqueia a agenda',
      'cc.c.process': 'O processo em Triplo Diamante: entender o problema, prova de conceito e prova de valor',

      'cc.s2': 'Pesquisa',
      'cc.s2note': 'Entrevistas, benchmark e síntese em personas e jornada.',
      'cc.n.interviews': 'entrevistas semiestruturadas, de 8 a 18 de setembro de 2026',
      'cc.nb.accounts': '16 de 20',
      'cc.n.accounts': 'recebiam compromissos em mais de uma conta',
      'cc.n.personas': 'personas que sintetizam as entrevistas',
      'cc.n.bench': 'ferramentas de agenda analisadas no benchmark',
      'cc.p2a':
        'O roteiro foi montado em camadas, de objetivos a hipóteses e só então a perguntas abertas, para não sugerir respostas. Do benchmark vieram padrões que as pessoas já conhecem, como a grade da semana e as cores dos eventos, e ideias como juntar contas numa tela, usar pelo teclado e conectar também as agendas do trabalho.',
      'cc.p2side': 'O que as entrevistas mostraram',
      'cc.p2t1': 'O maior medo de trocar de ferramenta é perder o histórico. Por isso o Cuco entra com a conta que a pessoa já tem e não migra nada',
      'cc.p2t2': 'A cor é a forma comum de organizar: quem tinha sistema próprio usava cores, mas quase ninguém criava agendas separadas',
      'cc.p2t3': 'Para algumas pessoas, a agenda é memória externa: anotar tudo reduz a ansiedade',
      'cc.p2t4': 'Uma hipótese caiu: só 4 das 20 pessoas montavam sistemas próprios de organização',
      'cc.c.p1': 'Personas Lia e Rafa',
      'cc.c.p2': 'Personas Bia e Caio',
      'cc.c.journey': 'A jornada da Bia, antes e depois do Cuco',
      'cc.c.voice': 'Zoom na etapa 2: três eventos por voz, sem abrir o app',

      'cc.s3': 'Estratégia e escopo',
      'cc.s3note': 'Cinco decisões e 23 requisitos, lidos pelo modelo de Kano.',
      'cc.p3t1': 'Ver juntas as agendas de ecossistemas diferentes, sem migrar e sem perder o histórico',
      'cc.p3t2': 'Usar a cor como linguagem principal',
      'cc.p3t3': 'Tratar o calendário como memória externa',
      'cc.p3t4': 'Criar eventos rápido, por voz ou pelo widget, sem abrir o app',
      'cc.p3t5': 'Lidar bem com fusos e viagens',
      'cc.p3a':
        'Os requisitos foram organizados depois, com o app pronto: 15 imprescindíveis e 8 desejáveis, cada um justificado por entrevistas ou testes. Todos estão na versão atual. A leitura pelo modelo de Kano foi qualitativa, sem questionário.',
      'cc.c.kano': 'Os requisitos no modelo de Kano: básicos, de desempenho e atrativos',
      'cc.c.flow': 'Fluxo da criação por voz: computador, app no celular e widget',

      'cc.s4': 'Marca e design system',
      'cc.s4note': 'Uma identidade que passa calma e um sistema desenhado junto com o código.',
      'cc.p4a':
        'O nome veio do relógio cuco, que faz o que uma agenda faz: o passarinho sai e canta a hora. O símbolo escreve CU/CO com quatro círculos num grid de 2 por 2. Empilhado, vira ícone, favicon e avatar sem adaptação.',
      'cc.p4b':
        'As cores vieram do próprio pássaro: o laranja do bico, o verde floresta do habitat e o grafite como base. Medi 12 pares de cor pela WCAG 2.2. Texto branco sobre laranja reprova, com 2,4:1, por isso todo botão laranja tem texto grafite, com 7,8:1.',
      'cc.p4c':
        'O design system foi desenhado no Figma enquanto o desenvolvedor parceiro programava o app, para que design e código não se bloqueassem. Foram 13 versões até a atual, com quatro modos de cor (claro, escuro e alto contraste de cada um) e três princípios: denso, limpo e rápido.',
      'cc.c.symbol': 'Do traço ao símbolo, em onze etapas',
      'cc.c.versions': 'Versões do símbolo e ícones por plataforma',
      'cc.c.palette': 'Paleta e proporção 60-30-10 nos modos claro e escuro',
      'cc.c.tokens': 'Tokens de espaço, cantos, bordas e sombras',
      'cc.c.card': 'A ficha do evento e suas peças',
      'cc.c.login': 'A tela de entrada em três versões, da estaca zero à identidade aplicada',

      'cc.s5': 'Testes de usabilidade',
      'cc.s5note': 'Um teste piloto com o protótipo, 9 sessões com o app publicado e um questionário dentro do próprio app.',
      'cc.nb.tasks': '93,3%',
      'cc.n.tasks': 'das tarefas concluídas no teste final: 84 de 90, 5 delas com ajuda',
      'cc.nb.asq': '4,67',
      'cc.n.asq': 'de nota média, de 1 a 5, para tempo, facilidade e informação',
      'cc.nb.sus': '90,2',
      'cc.n.sus': 'no SUS, com 28 respostas no app; a referência de mercado é 68',
      'cc.n.fixes': 'ajustes feitos entre as sessões, a partir do que travou',
      'cc.p5a':
        'Um teste piloto presencial, com uma pessoa e o protótipo inicial, revelou 9 bugs técnicos, 6 de usabilidade, 4 melhorias e 1 necessidade. O que dava foi corrigido antes da rodada principal.',
      'cc.p5b':
        'O teste final foi remoto e moderado, com 9 sessões completas entre 13 e 28 de outubro de 2026. Cada pessoa fez 10 tarefas com nome de situação, como "Seu chefe está em Bangkok" e "Fale e pronto", pensando em voz alta, e deu notas de 1 a 5 a cada uma.',
      'cc.p5side': 'O que os testes mostraram',
      'cc.p5t1': 'A voz foi o recurso mais elogiado: criar três eventos falando teve a maior nota, 4,96',
      'cc.p5t2': 'Fuso horário foi a parte mais difícil, com nota 4,00: quatro pessoas demoraram a achar onde adicionar um fuso',
      'cc.p5t3': 'Sem botão de salvar, quatro pessoas ficaram em dúvida se o evento tinha sido guardado',
      'cc.p5t4': 'Alguns rótulos foram lidos de outro jeito: uma pessoa entendeu "Vídeo" como vídeo para assistir; outra, o Pix como pagar, e não cobrar',
      'cc.c.results': 'Resultados gerais do teste final, tarefa por tarefa',
      'cc.c.stuck': 'Onde as pessoas travaram, nas 9 sessões',
      'cc.fx.title': 'O que travou e o que mudou',
      'cc.fx.h1': 'Problema observado',
      'cc.fx.h2': 'O que mudou',
      'cc.fx.1a': 'O link para baixar o app aparecia pouco no site',
      'cc.fx.1b': '"Conecte sua agenda" ganhou destaque, com os selos das lojas e cabeçalho fixo',
      'cc.fx.2a': 'A conexão com o Google falhou na primeira tentativa em 4 sessões; em 2, faltou liberar a agenda',
      'cc.fx.2b': 'Quem entra sem liberar a agenda vê um aviso que explica o problema, com "Tentar de novo"',
      'cc.fx.3a': 'Quatro pessoas demoraram a achar onde adicionar um fuso, e uma não associou "GMT" a fuso',
      'cc.fx.3b': 'O "+" foi para o lado do fuso principal, e "GMT-3" virou "Brasília"',
      'cc.fx.4a': 'O botão da ideia de presente abria o Pix, em 4 sessões',
      'cc.fx.4b': 'O aniversário ficou sem Pix, e as ideias de presente foram para as notas',
      'cc.fx.5a': 'Entrar na chamada não era fácil',
      'cc.fx.5b': 'O botão de entrar no Meet, Zoom ou Teams foi para dentro do campo de vídeo',
      'cc.fx.6a': 'O painel da direita ficava vazio, sem dica',
      'cc.fx.6b': 'O painel vazio passou a ensinar a clicar e arrastar na grade para criar um evento',
      'cc.c.sus': 'As 28 notas do SUS, com a referência de mercado (68) e a média do Cuco (90,2)',
      'cc.p5c':
        'O SUS aparecia dentro do app só a partir do terceiro dia de uso, para ouvir quem já tinha usado de verdade. Das 28 respostas, 18 ficaram na faixa excelente e nenhuma abaixo de 50.',

      'cc.s6': 'Resultado',
      'cc.p6a':
        'Do rascunho a um app publicado: no navegador sem instalar, na App Store, no Google Play, na Microsoft Store e no Ubuntu, com a mesma conta e as mesmas agendas em tudo. Até 16 de novembro de 2026, 707 pessoas se cadastraram.',
      'cc.p6b':
        'O Cuco ficou em 3º lugar no Prêmio USP de Empreendedorismo 2026, na categoria Graduação. Hoje sigo construindo o app na Serinus. No horizonte estão avisos graduados pela importância do compromisso e a criação de eventos a partir de uma imagem.',
      'cc.p6c':
        'TFG apresentado à FAU USP para o título de bacharel em Arquitetura e Urbanismo, 2026. Orientação: Profa. Dra. Camila D\'Ottaviano. Coorientação: Profa. Dra. Fernanda Faust.',
      'cc.c.cert': 'O certificado: 3º lugar na categoria Graduação',
      'cc.a.cert': 'Tiemy sentada numa escada, sorrindo para o certificado do 3º lugar do Cuco Calendar no Prêmio USP de Empreendedorismo',
      'cc.c.group': 'Na entrega, com as outras startups premiadas',
      'cc.c.groupCredit': 'Foto: Cecília Bastos/USP Imagens · Jornal da USP',
      'cc.a.group': 'Foto oficial da entrega: as pessoas premiadas, com os certificados, diante do telão da Semana Global do Empreendedorismo na USP. Tiemy é a segunda da esquerda para a direita.',
      'cc.footBack': 'Ver os outros projetos',
    },

    'en-US': {
      'meta.title': 'Cuco Calendar · Tiemy Higa',
      'meta.description':
        'Case study of Cuco Calendar, my graduation project at FAU USP: a calendar and tasks app that brings together Google, Microsoft and Apple calendars, built with interviews, usability tests and a SUS score of 90.2.',

      'cc.back': 'Back to home',
      'cc.eyebrow': 'Digital product · Graduation project, FAU USP, 2026',
      'cc.lead':
        'A calendar and tasks app that brings Google, Microsoft and Apple calendars together on one screen, with no new account and nothing to migrate. It started with a problem of my own, became my graduation project at FAU USP and is now live, built with research and usability testing at every version.',
      'cc.k1': 'Type',
      'cc.v1': 'Calendar and tasks · web, mobile and desktop',
      'cc.k2': 'My role',
      'cc.v2': 'Research, UX and interface, brand and design system',
      'cc.k3': 'Research',
      'cc.v3': '20 interviews, 2 rounds of testing and 28 SUS responses',
      'cc.k4': 'Status',
      'cc.v4': 'Live · 707 people signed up by November 2026',

      'cc.a.desk': 'Cuco on a computer: the week view with an event card open',
      'cc.a.mobile': 'Cuco on a phone: day, week, month and event card',
      'cc.c.desk': 'Cuco today on a computer',
      'cc.c.mobile': 'And on a phone: day, week, month and event card',
      'cc.webapp': 'Use it in the browser ↗',

      'cc.s1': 'The problem',
      'cc.s1note': 'A personal pain that turned into a research question.',
      'cc.p1a':
        'I was juggling four email accounts at once: a collective, university, personal and work. Each one lived in a different ecosystem, iCloud, Google or Outlook, and they barely talk to each other. To see every commitment, I had to open the right app for each account.',
      'cc.p1b':
        'I started with autobiographical design: designing for my own pain and learning from use. The next question was whether other people felt it too.',
      'cc.p1side': 'What the interviews confirmed',
      'cc.p1t1': '16 of 20 people got appointments in more than one account',
      'cc.p1t2': 'Google was part of the routine for 19 of the 20',
      'cc.p1t3': 'The pain shows up at the edges: time zones, travel and all-day events that do not block the calendar',
      'cc.c.process': 'The process as a Triple Diamond: understanding the problem, proof of concept and proof of value',

      'cc.s2': 'Research',
      'cc.s2note': 'Interviews, benchmarking and a synthesis into personas and a journey.',
      'cc.n.interviews': 'semi-structured interviews, September 8 to 18, 2026',
      'cc.nb.accounts': '16 of 20',
      'cc.n.accounts': 'got appointments in more than one account',
      'cc.n.personas': 'personas that synthesise the interviews',
      'cc.n.bench': 'calendar tools analyzed in the benchmark',
      'cc.p2a':
        'The interview guide was built in layers, from goals to hypotheses and only then to open questions, so it would not suggest answers. The benchmark brought patterns people already know, like the week grid and event colors, and ideas like joining accounts on one screen, driving it from the keyboard and connecting work calendars too.',
      'cc.p2side': 'What the interviews showed',
      'cc.p2t1': 'The biggest fear of switching tools is losing your history. That is why Cuco signs in with the account people already have and migrates nothing',
      'cc.p2t2': 'Color is the common way to organize: everyone with their own system used colors, but almost nobody created separate calendars',
      'cc.p2t3': 'For some people the calendar is an external memory: writing everything down eases anxiety',
      'cc.p2t4': 'One hypothesis fell: only 4 of the 20 people built their own organization systems',
      'cc.c.p1': 'Personas Lia and Rafa',
      'cc.c.p2': 'Personas Bia and Caio',
      'cc.c.journey': 'Bia’s journey, before and after Cuco',
      'cc.c.voice': 'Zoom on step 2: three events by voice, without opening the app',

      'cc.s3': 'Strategy and scope',
      'cc.s3note': 'Five decisions and 23 requirements, read through the Kano model.',
      'cc.p3t1': 'See calendars from different ecosystems together, without migrating and without losing history',
      'cc.p3t2': 'Use color as the main language',
      'cc.p3t3': 'Treat the calendar as an external memory',
      'cc.p3t4': 'Create events fast, by voice or from the widget, without opening the app',
      'cc.p3t5': 'Handle time zones and travel well',
      'cc.p3a':
        'The requirements were organized afterwards, with the app built: 15 must-haves and 8 nice-to-haves, each backed by interviews or tests. All of them are in the current version. The Kano reading was qualitative, with no questionnaire.',
      'cc.c.kano': 'Requirements on the Kano model: basic, performance and attractive',
      'cc.c.flow': 'The voice creation flow: computer, phone app and widget',

      'cc.s4': 'Brand and design system',
      'cc.s4note': 'An identity that feels calm and a system designed alongside the code.',
      'cc.p4a':
        'The name comes from the cuckoo clock, which does what a calendar does: the little bird comes out and sings the hour. The symbol spells CU/CO with four circles on a 2 by 2 grid. Stacked, it becomes the icon, favicon and avatar with no adaptation.',
      'cc.p4b':
        'The colors come from the bird itself: orange from the beak, forest green from its habitat and graphite as the base. I measured 12 color pairs against WCAG 2.2. White text on orange fails, at 2.4:1, so every orange button carries graphite text, at 7.8:1.',
      'cc.p4c':
        'The design system was drawn in Figma while the partner developer coded the app, so design and code would not block each other. It took 13 versions to reach the current one, with four color modes (light, dark and a high-contrast version of each) and three principles: dense, clean and fast.',
      'cc.c.symbol': 'From sketch to symbol, in eleven steps',
      'cc.c.versions': 'Symbol versions and icons for each platform',
      'cc.c.palette': 'Palette and the 60-30-10 ratio in light and dark modes',
      'cc.c.tokens': 'Tokens for spacing, corners, borders and shadows',
      'cc.c.card': 'The event card and its parts',
      'cc.c.login': 'The sign-in screen in three versions, from square one to the applied identity',

      'cc.s5': 'Usability testing',
      'cc.s5note': 'A pilot test with the prototype, 9 sessions with the published app and a questionnaire inside the app itself.',
      'cc.nb.tasks': '93.3%',
      'cc.n.tasks': 'of tasks completed in the final test: 84 of 90, 5 of them with help',
      'cc.nb.asq': '4.67',
      'cc.n.asq': 'average rating, from 1 to 5, for time, ease and information',
      'cc.nb.sus': '90.2',
      'cc.n.sus': 'on SUS, from 28 in-app responses; the industry benchmark is 68',
      'cc.n.fixes': 'adjustments made between sessions, based on where people got stuck',
      'cc.p5a':
        'An in-person pilot test, with one person and the early prototype, surfaced 9 technical bugs, 6 usability bugs, 4 improvements and 1 need. What could be fixed was fixed before the main round.',
      'cc.p5b':
        'The final test was remote and moderated, with 9 complete sessions between October 13 and 28, 2026. Each person did 10 tasks named after real situations, like "Your boss is in Bangkok" and "Just say it", thinking aloud, and rated each one from 1 to 5.',
      'cc.p5side': 'What the tests showed',
      'cc.p5t1': 'Voice was the most praised feature: creating three events by speaking got the top rating, 4.96',
      'cc.p5t2': 'Time zones were the hardest part, rated 4.00: four people took a while to find where to add one',
      'cc.p5t3': 'With no save button, four people were unsure whether the event had been saved',
      'cc.p5t4': 'Some labels were read in other ways: one person took "Video" as a video to watch; another, Pix as paying instead of charging',
      'cc.c.results': 'Overall results of the final test, task by task',
      'cc.c.stuck': 'Where people got stuck, across the 9 sessions',
      'cc.fx.title': 'What got stuck and what changed',
      'cc.fx.h1': 'Problem observed',
      'cc.fx.h2': 'What changed',
      'cc.fx.1a': 'The link to download the app was hard to spot on the site',
      'cc.fx.1b': '"Connect your calendar" got more prominence, with the store badges and a sticky header',
      'cc.fx.2a': 'Connecting Google failed on the first try in 4 sessions; in 2, calendar access had not been granted',
      'cc.fx.2b': 'Whoever signs in without granting calendar access sees a message explaining it, with "Try again"',
      'cc.fx.3a': 'Four people took a while to find where to add a time zone, and one did not connect "GMT" with a time zone',
      'cc.fx.3b': 'The "+" moved next to the main time zone, and "GMT-3" became "Brasília"',
      'cc.fx.4a': 'The gift idea button opened Pix, in 4 sessions',
      'cc.fx.4b': 'Birthdays lost the Pix field, and gift ideas moved to the notes',
      'cc.fx.5a': 'Joining the call was not easy',
      'cc.fx.5b': 'The button to join on Meet, Zoom or Teams moved into the video field',
      'cc.fx.6a': 'The right-hand panel sat empty, with no hint',
      'cc.fx.6b': 'The empty panel now teaches you to click and drag on the grid to create an event',
      'cc.c.sus': 'The 28 SUS scores, with the industry benchmark (68) and Cuco’s average (90.2)',
      'cc.p5c':
        'The SUS questionnaire only appeared inside the app from the third day of use, to hear from people who had really used it. Of the 28 responses, 18 fell in the excellent range and none below 50.',

      'cc.s6': 'Outcome',
      'cc.p6a':
        'From a rough sketch to a published app: in the browser with nothing to install, on the App Store, Google Play, the Microsoft Store and Ubuntu, with the same account and the same calendars everywhere. By November 16, 2026, 707 people had signed up.',
      'cc.p6b':
        'Cuco took 3rd place in the 2026 USP Entrepreneurship Award, in the undergraduate category. Today I keep building the app at Serinus. On the horizon are alerts graded by how important a commitment is and creating events from an image.',
      'cc.p6c':
        'Graduation project presented to FAU USP for the Bachelor of Architecture and Urbanism, 2026. Advisor: Prof. Dr. Camila D\'Ottaviano. Co-advisor: Prof. Dr. Fernanda Faust.',
      'cc.c.cert': 'The certificate: 3rd place in the undergraduate category',
      'cc.a.cert': 'Tiemy sitting on a flight of steps, smiling at Cuco Calendar’s 3rd place certificate from the USP Entrepreneurship Award',
      'cc.c.group': 'At the ceremony, with the other award-winning startups',
      'cc.c.groupCredit': 'Photo: Cecília Bastos/USP Imagens · Jornal da USP',
      'cc.a.group': 'Official photo of the ceremony: the winners holding their certificates in front of the Global Entrepreneurship Week screen at USP. Tiemy is second from the left.',
      'cc.footBack': 'See the other projects',
    },

    'es-419': {
      'meta.title': 'Cuco Calendar · Tiemy Higa',
      'meta.description':
        'Caso de estudio de Cuco Calendar, mi proyecto final de carrera en la FAU USP: una app de calendario y tareas que reúne las agendas de Google, Microsoft y Apple, construida con entrevistas, pruebas de usabilidad y SUS 90,2.',

      'cc.back': 'Volver al inicio',
      'cc.eyebrow': 'Producto digital · Proyecto final de carrera, FAU USP, 2026',
      'cc.lead':
        'Una app de calendario y tareas que reúne en una sola pantalla las agendas de Google, Microsoft y Apple, sin cuenta nueva y sin migrar nada. Nació de un problema mío, se volvió mi proyecto final de carrera en la FAU USP y hoy está en línea, construida con investigación y pruebas de usabilidad en cada versión.',
      'cc.k1': 'Tipo',
      'cc.v1': 'Calendario y tareas · web, celular y computadora',
      'cc.k2': 'Mi rol',
      'cc.v2': 'Investigación, UX e interfaz, marca y design system',
      'cc.k3': 'Investigación',
      'cc.v3': '20 entrevistas, 2 rondas de pruebas y 28 respuestas al SUS',
      'cc.k4': 'Situación',
      'cc.v4': 'En línea · 707 personas registradas hasta noviembre de 2026',

      'cc.a.desk': 'Cuco en la computadora: la semana con la ficha del evento abierta',
      'cc.a.mobile': 'Cuco en el celular: día, semana, mes y ficha del evento',
      'cc.c.desk': 'Cuco hoy en la computadora',
      'cc.c.mobile': 'Y en el celular: día, semana, mes y ficha del evento',
      'cc.webapp': 'Usar en el navegador ↗',

      'cc.s1': 'El problema',
      'cc.s1note': 'Un dolor personal que se volvió pregunta de investigación.',
      'cc.p1a':
        'Yo manejaba cuatro cuentas de correo a la vez: la de un colectivo, la de la facultad, la personal y la del trabajo. Cada una vivía en un ecosistema distinto, iCloud, Google u Outlook, y casi no se comunican. Para ver todos los compromisos había que abrir la app correcta de cada cuenta.',
      'cc.p1b':
        'Empecé por el diseño autobiográfico: diseñar para el propio dolor y aprender con el uso. La siguiente pregunta era si el dolor también era de otras personas.',
      'cc.p1side': 'Lo que confirmaron las entrevistas',
      'cc.p1t1': '16 de 20 personas recibían compromisos en más de una cuenta',
      'cc.p1t2': 'Google en la rutina de 19 de las 20',
      'cc.p1t3': 'Los dolores aparecen en los bordes: husos horarios, viajes y eventos de día completo que no bloquean la agenda',
      'cc.c.process': 'El proceso en Triple Diamante: entender el problema, prueba de concepto y prueba de valor',

      'cc.s2': 'Investigación',
      'cc.s2note': 'Entrevistas, benchmark y síntesis en personas y recorrido.',
      'cc.n.interviews': 'entrevistas semiestructuradas, del 8 al 18 de septiembre de 2026',
      'cc.nb.accounts': '16 de 20',
      'cc.n.accounts': 'recibían compromisos en más de una cuenta',
      'cc.n.personas': 'personas que sintetizan las entrevistas',
      'cc.n.bench': 'herramientas de agenda analizadas en el benchmark',
      'cc.p2a':
        'El guion se armó en capas, de objetivos a hipótesis y solo después a preguntas abiertas, para no sugerir respuestas. Del benchmark salieron patrones que la gente ya conoce, como la grilla de la semana y los colores de los eventos, e ideas como juntar cuentas en una pantalla, usarla con el teclado y conectar también las agendas del trabajo.',
      'cc.p2side': 'Lo que mostraron las entrevistas',
      'cc.p2t1': 'El mayor miedo al cambiar de herramienta es perder el historial. Por eso Cuco entra con la cuenta que la persona ya tiene y no migra nada',
      'cc.p2t2': 'El color es la forma común de organizar: quienes tenían un sistema propio usaban colores, pero casi nadie creaba agendas separadas',
      'cc.p2t3': 'Para algunas personas la agenda es memoria externa: anotarlo todo reduce la ansiedad',
      'cc.p2t4': 'Una hipótesis cayó: solo 4 de las 20 personas armaban sistemas propios de organización',
      'cc.c.p1': 'Personas Lia y Rafa',
      'cc.c.p2': 'Personas Bia y Caio',
      'cc.c.journey': 'El recorrido de Bia, antes y después de Cuco',
      'cc.c.voice': 'Zoom en la etapa 2: tres eventos por voz, sin abrir la app',

      'cc.s3': 'Estrategia y alcance',
      'cc.s3note': 'Cinco decisiones y 23 requisitos, leídos con el modelo de Kano.',
      'cc.p3t1': 'Ver juntas las agendas de ecosistemas distintos, sin migrar y sin perder el historial',
      'cc.p3t2': 'Usar el color como lenguaje principal',
      'cc.p3t3': 'Tratar el calendario como memoria externa',
      'cc.p3t4': 'Crear eventos rápido, por voz o desde el widget, sin abrir la app',
      'cc.p3t5': 'Manejar bien husos horarios y viajes',
      'cc.p3a':
        'Los requisitos se organizaron después, con la app ya lista: 15 imprescindibles y 8 deseables, cada uno justificado por entrevistas o pruebas. Todos están en la versión actual. La lectura con el modelo de Kano fue cualitativa, sin cuestionario.',
      'cc.c.kano': 'Los requisitos en el modelo de Kano: básicos, de desempeño y atractivos',
      'cc.c.flow': 'Flujo de creación por voz: computadora, app en el celular y widget',

      'cc.s4': 'Marca y design system',
      'cc.s4note': 'Una identidad que transmite calma y un sistema diseñado junto con el código.',
      'cc.p4a':
        'El nombre viene del reloj cucú, que hace lo que hace una agenda: el pajarito sale y canta la hora. El símbolo escribe CU/CO con cuatro círculos en una grilla de 2 por 2. Apilado, se vuelve ícono, favicon y avatar sin adaptación.',
      'cc.p4b':
        'Los colores salieron del propio pájaro: el naranja del pico, el verde bosque de su hábitat y el grafito como base. Medí 12 pares de color según las WCAG 2.2. El texto blanco sobre naranja reprueba, con 2,4:1, por eso todo botón naranja lleva texto grafito, con 7,8:1.',
      'cc.p4c':
        'El design system se dibujó en Figma mientras mi compañero desarrollador programaba la app, para que diseño y código no se bloquearan. Fueron 13 versiones hasta la actual, con cuatro modos de color (claro, oscuro y alto contraste de cada uno) y tres principios: denso, limpio y rápido.',
      'cc.c.symbol': 'Del trazo al símbolo, en once etapas',
      'cc.c.versions': 'Versiones del símbolo e íconos por plataforma',
      'cc.c.palette': 'Paleta y proporción 60-30-10 en los modos claro y oscuro',
      'cc.c.tokens': 'Tokens de espacio, esquinas, bordes y sombras',
      'cc.c.card': 'La ficha del evento y sus piezas',
      'cc.c.login': 'La pantalla de entrada en tres versiones, de cero a la identidad aplicada',

      'cc.s5': 'Pruebas de usabilidad',
      'cc.s5note': 'Una prueba piloto con el prototipo, 9 sesiones con la app publicada y un cuestionario dentro de la propia app.',
      'cc.nb.tasks': '93,3%',
      'cc.n.tasks': 'de las tareas completadas en la prueba final: 84 de 90, 5 de ellas con ayuda',
      'cc.nb.asq': '4,67',
      'cc.n.asq': 'de nota promedio, de 1 a 5, para tiempo, facilidad e información',
      'cc.nb.sus': '90,2',
      'cc.n.sus': 'en el SUS, con 28 respuestas en la app; la referencia del mercado es 68',
      'cc.n.fixes': 'ajustes hechos entre sesiones, a partir de dónde se trabaron las personas',
      'cc.p5a':
        'Una prueba piloto presencial, con una persona y el prototipo inicial, reveló 9 bugs técnicos, 6 de usabilidad, 4 mejoras y 1 necesidad. Lo que se pudo se corrigió antes de la ronda principal.',
      'cc.p5b':
        'La prueba final fue remota y moderada, con 9 sesiones completas entre el 13 y el 28 de octubre de 2026. Cada persona hizo 10 tareas con nombre de situación, como "Tu jefe está en Bangkok" y "Habla y listo", pensando en voz alta, y le dio notas de 1 a 5 a cada una.',
      'cc.p5side': 'Lo que mostraron las pruebas',
      'cc.p5t1': 'La voz fue el recurso más elogiado: crear tres eventos hablando tuvo la nota más alta, 4,96',
      'cc.p5t2': 'Los husos horarios fueron lo más difícil, con nota 4,00: cuatro personas tardaron en encontrar dónde agregar uno',
      'cc.p5t3': 'Sin botón de guardar, cuatro personas dudaron si el evento se había guardado',
      'cc.p5t4': 'Algunas etiquetas se leyeron de otra manera: una persona entendió "Video" como un video para ver; otra, Pix como pagar, no cobrar',
      'cc.c.results': 'Resultados generales de la prueba final, tarea por tarea',
      'cc.c.stuck': 'Dónde se trabaron las personas, en las 9 sesiones',
      'cc.fx.title': 'Dónde se trabaron y qué cambió',
      'cc.fx.h1': 'Problema observado',
      'cc.fx.h2': 'Lo que cambió',
      'cc.fx.1a': 'El enlace para descargar la app se veía poco en el sitio',
      'cc.fx.1b': '"Conecta tu agenda" ganó protagonismo, con los sellos de las tiendas y un encabezado fijo',
      'cc.fx.2a': 'La conexión con Google falló al primer intento en 4 sesiones; en 2 faltó dar acceso a la agenda',
      'cc.fx.2b': 'Quien entra sin dar acceso a la agenda ve un aviso que explica el problema, con "Intentar de nuevo"',
      'cc.fx.3a': 'Cuatro personas tardaron en encontrar dónde agregar un huso horario, y una no asoció "GMT" con un huso',
      'cc.fx.3b': 'El "+" pasó al lado del huso principal, y "GMT-3" se volvió "Brasília"',
      'cc.fx.4a': 'El botón de la idea de regalo abría el Pix, en 4 sesiones',
      'cc.fx.4b': 'El cumpleaños se quedó sin Pix, y las ideas de regalo pasaron a las notas',
      'cc.fx.5a': 'Entrar a la llamada no era fácil',
      'cc.fx.5b': 'El botón para entrar a Meet, Zoom o Teams pasó a estar dentro del campo de video',
      'cc.fx.6a': 'El panel derecho quedaba vacío, sin pista',
      'cc.fx.6b': 'El panel vacío ahora enseña a hacer clic y arrastrar en la grilla para crear un evento',
      'cc.c.sus': 'Las 28 notas del SUS, con la referencia del mercado (68) y el promedio de Cuco (90,2)',
      'cc.p5c':
        'El SUS aparecía dentro de la app solo a partir del tercer día de uso, para escuchar a quien ya la había usado de verdad. De las 28 respuestas, 18 quedaron en la franja excelente y ninguna por debajo de 50.',

      'cc.s6': 'Resultado',
      'cc.p6a':
        'Del borrador a una app publicada: en el navegador sin instalar, en la App Store, en Google Play, en la Microsoft Store y en Ubuntu, con la misma cuenta y las mismas agendas en todo. Hasta el 16 de noviembre de 2026, 707 personas se registraron.',
      'cc.p6b':
        'Cuco obtuvo el 3.er lugar en el Premio USP de Emprendimiento 2026, en la categoría de licenciatura. Hoy sigo construyendo la app en Serinus. En el horizonte están avisos graduados según la importancia del compromiso y la creación de eventos a partir de una imagen.',
      'cc.p6c':
        'Proyecto final de carrera presentado a la FAU USP para el título de Licenciatura en Arquitectura y Urbanismo, 2026. Dirección: Profa. Dra. Camila D\'Ottaviano. Codirección: Profa. Dra. Fernanda Faust.',
      'cc.c.cert': 'El certificado: 3.er lugar en la categoría de licenciatura',
      'cc.a.cert': 'Tiemy sentada en una escalera, sonriendo al certificado del 3.er lugar de Cuco Calendar en el Premio USP de Emprendimiento',
      'cc.c.group': 'En la entrega, con las demás startups premiadas',
      'cc.c.groupCredit': 'Foto: Cecília Bastos/USP Imagens · Jornal da USP',
      'cc.a.group': 'Foto oficial de la entrega: las personas premiadas, con los certificados, frente a la pantalla de la Semana Global del Emprendimiento en la USP. Tiemy es la segunda desde la izquierda.',
      'cc.footBack': 'Ver los otros proyectos',
    },
  };

  Object.keys(PAGE).forEach(function (lang) {
    if (!i18n.DICT[lang]) return;
    Object.keys(PAGE[lang]).forEach(function (key) {
      i18n.DICT[lang][key] = PAGE[lang][key];
    });
  });
})(window);
