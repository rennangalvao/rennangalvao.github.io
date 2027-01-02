export const EMPRESA = {
  nome: "G-TECH SYSTEMS",
  razao: "G-TECH AUTOMACAO E SISTEMAS LTDA",
  cnpj: "68.816.887/0001-24",
  cidade: "Palmas/TO",
  atendimento: "Presencial em Palmas e no Tocantins · remoto em todo o Brasil",
};

const FONE = "5563981212444"; // única fonte do número: o resto deriva daqui
export const waLink = (msg) => `https://wa.me/${FONE}?text=${encodeURIComponent(msg)}`;

export const CONTATO = {
  whatsapp: `(${FONE.slice(2, 4)}) ${FONE.slice(4, 9)}-${FONE.slice(9)}`,
  telefone: `+${FONE.slice(0, 2)}-${FONE.slice(2, 4)}-${FONE.slice(4, 9)}-${FONE.slice(9)}`,
  whatsappLink: waLink("Olá, G-TECH! Vim pelo site e quero um orçamento."),
  email: "gtech.instrumentacao@gmail.com",
  emailLink: "mailto:gtech.instrumentacao@gmail.com?subject=" + encodeURIComponent("Orçamento pelo site"),
};

export const AMBIENTES = [
  { titulo: "Indústria", itens: ["Instrumentação e calibração", "CLP e painéis de comando", "Monitoramento de processo"] },
  { titulo: "Subestações", itens: ["Supervisão e alarmes", "Coleta de medições", "Relatórios automáticos"] },
  { titulo: "Escritórios", itens: ["Sistemas sob medida", "Rotinas automatizadas", "Atendimento por WhatsApp"] },
  { titulo: "Casas", itens: ["Automação residencial", "Câmeras e sensores", "Controle pelo celular"] },
];

export const SERVICOS = [
  { titulo: "Instrumentação e automação industrial", texto: "Instalação, calibração e integração de instrumentos, CLPs e painéis para o processo rodar sem surpresa." },
  { titulo: "Software sob encomenda", texto: "Sistemas, painéis e aplicativos feitos para o jeito que a sua empresa trabalha." },
  { titulo: "Automação com IA", texto: "Robôs de WhatsApp e Telegram e fluxos no n8n que respondem, avisam e organizam sozinhos." },
  { titulo: "Sites e páginas de venda", texto: "Sites rápidos, que aparecem no Google e levam o cliente direto para o seu contato." },
];

export const PROJETOS = [
  { titulo: "Agenda online de barbearia", texto: "O cliente marca o horário pelo site e o pedido chega na hora no WhatsApp do barbeiro." },
  { titulo: "Delivery atendido por IA", texto: "Robô no WhatsApp que mostra o cardápio, responde dúvidas e calcula a taxa de entrega pela localização." },
  { titulo: "Pagamentos via PIX automatizados", texto: "Sistema que recebe, confere e registra cada pagamento sem trabalho manual." },
  { titulo: "Canal de vídeos que se produz sozinho", texto: "Roteiro, narração, edição e publicação diária feitos por IA. É o G-Tech Curioso, logo abaixo." },
];

export const CANAL = {
  nome: "G-Tech Curioso",
  url: "https://www.youtube.com/@gtechcurioso",
  inscrever: "https://www.youtube.com/@gtechcurioso?sub_confirmation=1",
  channelId: "UC9NiI-ewQ-U4XrKaqHIH26Q",
};

// Página em inglês (/en/): portfólio para cliente de fora. Só entra aqui o que roda de verdade.
export const EN = {
  emailLink: `mailto:${CONTATO.email}?subject=` + encodeURIComponent("Project enquiry"),
  whatsappLink: waLink("Hi G-TECH, I saw your portfolio and would like to talk about a project."),
  painel: [
    ["Content pipeline", "running daily"],
    ["n8n workflows", "9 active"],
    ["Control API tests", "66 passing"],
    ["Commit review", "about 1 s"],
  ],
  servicos: [
    { titulo: "Workflow automation with n8n", texto: "Self-hosted or cloud n8n with webhooks, schedules, retries and alerts, so a failed step tells you instead of failing quietly." },
    { titulo: "AI agents and chatbots", texto: "WhatsApp and Telegram bots that answer customers, take orders and hand over to a person when they should." },
    { titulo: "Internal tools and APIs", texto: "Small Python or Node services, dashboards and admin panels that fit how your team already works." },
    { titulo: "Claude Code and MCP setups", texto: "Coding agents connected to your own tools and knowledge, with pinned versions and a review step before third-party code runs." },
  ],
  casos: [
    {
      rotulo: "Content pipeline · in production since October 2026",
      titulo: "A video channel that produces itself",
      problema: "Publishing a short video every day takes hours of research, scripting, narration and editing. The goal was a channel that stays alive with no daily manual work.",
      feito: "A pipeline picks the topic, writes the script with an LLM, records the narration with text-to-speech, cuts the video with ffmpeg and publishes to YouTube, Instagram and TikTok. n8n runs the schedule, retries failed steps and sends a Telegram alert when something breaks. A FastAPI control panel shows the status of each video and lets the owner pause or resume it.",
      fatos: ["90+ videos published, one a day", "9 n8n workflows in production", "66 automated tests on the control API"],
      stack: ["n8n", "Python", "FastAPI", "Node.js", "PostgreSQL", "ffmpeg", "systemd"],
      link: { href: CANAL.url, texto: "See the channel on YouTube (in Portuguese)" },
    },
    {
      rotulo: "Developer tooling · internal",
      titulo: "A code review on every commit, in about a second",
      problema: "Working alone means nobody reads your diff before it ships.",
      feito: "A git hook sends the diff of each commit to an n8n webhook protected by a token. n8n asks an LLM for risks and improvements, and the answer is printed in the terminal. If n8n is down, the commit goes through untouched.",
      fatos: ["Answer in about one second", "Never blocks a commit", "API key kept in n8n credentials, not in the workflow file"],
      stack: ["git hooks", "n8n", "Groq API", "bash"],
    },
    {
      rotulo: "Demo build · recorded end to end",
      titulo: "Orders from a web page straight to the owner's Telegram",
      problema: "A snack bar wants orders to arrive in one place, in writing, the moment the customer sends them.",
      feito: "The customer picks items on a web page, presses Order, and the order lands in the owner's Telegram right away. The whole thing was built on video with Claude Code driving n8n through MCP, from an empty workflow to a working bot.",
      fatos: ["Built and tested in a single recorded session"],
      stack: ["Claude Code", "n8n", "n8n MCP", "Telegram Bot API", "webhooks"],
      link: { href: "https://youtu.be/Q8D8eorR454", texto: "Watch the build on YouTube (in Portuguese)" },
    },
  ],
  outros: [
    { titulo: "Online booking for a barbershop", texto: "Customers book a slot on the site and the request reaches the barber's WhatsApp at once." },
    { titulo: "Food delivery answered by AI", texto: "A WhatsApp bot that shows the menu, answers questions and works out the delivery fee from the customer's location." },
    { titulo: "Automated PIX payments", texto: "A system that receives, checks and records each payment made through PIX, Brazil's instant payment network, with no manual work." },
  ],
  formatos: [
    { titulo: "Start small", texto: "A first job with a fixed scope: one workflow or one bot, a written scope and a demo at the end." },
    { titulo: "You see it running", texto: "Every delivery comes with a recording or a live link, plus notes on how to operate it." },
    { titulo: "Kept running", texto: "Optional monthly care: monitoring, fixes and small changes." },
    { titulo: "Simple billing", texto: "Invoices from a registered Brazilian company, paid by bank transfer in GBP, EUR or USD." },
  ],
};
