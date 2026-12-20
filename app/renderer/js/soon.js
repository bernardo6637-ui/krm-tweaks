import { h, icon } from './ui.js';
// Módulos planejados. Cada página diz com clareza o que fará e em qual fase chega: nada aqui finge funcionar.
const P = {
  games: ['Jogos', 'Fase 3', 'Grade de jogos com ícones quadrados 1:1 e uma página por jogo.', ['12 jogos iniciais e cadastro de outros jogos', 'Otimizações específicas de cada jogo, aplicadas com backup', 'Diagnóstico de desempenho e botão para restaurar', 'Você fornece os logos oficiais; o app já valida a proporção 1:1']],
  tweaks: ['Otimizações', 'Fase 2', 'Central de ajustes seguros do Windows, todos reversíveis.', ['Cada ajuste explicado, com o que muda e como desfazer', 'Backup automático antes de aplicar', 'Histórico de otimizações e restauração']],
  diagnostic: ['Diagnóstico', 'Fase 2', 'O que está travando meu PC? Relatório com problema, componente, gravidade, explicação e solução.', ['Separa problema confirmado de suspeita', 'Análise de processos, inicialização, drivers e disco', 'Correção segura com um clique, quando existir', 'Hoje, as verificações básicas já aparecem nos alertas do Início']],
  upgrade: ['PC Upgrade', 'Fase 3', 'Recomendação de upgrade compatível com o seu hardware.', ['Checagem de soquete, chipset, BIOS, fonte e memória', 'Só recomenda peças compatíveis', 'Preços somente quando houver fonte de dados atualizada']],
  amd: ['AMD Tweaks', 'Fase 3', 'Ajustes e diagnóstico para Ryzen e Radeon.', ['Monitoramento, plano de energia e recomendações', 'Sem overclock nem alteração de tensão automática']],
  nvidia: ['NVIDIA Tweaks', 'Fase 3', 'Diagnóstico e ajustes reversíveis para placas GeForce.', ['Modelo, driver e verificação de atualização', 'Energia e latência explicadas, com como desfazer']],
  cpu: ['CPU Tweaks', 'Fase 3', 'Análise do processador Intel ou AMD.', ['Processos pesados e análise de gargalo', 'Temperatura real depende de um leitor de sensores, previsto para esta fase']],
  bios: ['BIOS Tweaks', 'Fase 3', 'Orientações sobre a BIOS, sem alterar nada automaticamente.', ['Verificação de XMP/EXPO, Resizable BAR, Secure Boot e TPM', 'Explica os riscos antes de qualquer passo']],
  windows: ['Windows Tweaks', 'Fase 2', 'Limpeza e ajustes do Windows, com backup e restauração.', ['Inicialização, arquivos temporários, serviços e energia', 'Nunca desativa serviços essenciais nem o antivírus']],
  ram: ['RAM Tweaks', 'Fase 3', 'Uso de memória, aplicativos pesados e análise de limitações.', ['Você já vê a RAM e o uso ao vivo no Início']],
  ssd: ['SSD Tweaks', 'Fase 3', 'Saúde, espaço e lentidão de SSD, NVMe e HDD.', ['Tipo e capacidade já aparecem no Início']],
  network: ['Network Tweaks', 'Fase 3', 'Latência, perda de pacotes e diagnóstico de adaptadores.', ['Sem promessa de ping menor: isso depende do provedor e do servidor do jogo']],
  debloat: ['Debloat', 'Fase 2', 'Identifica aplicativos desnecessários e desinstala com a sua confirmação.', ['Nunca remove componentes essenciais automaticamente']],
  fps: ['FPS Monitor', 'Fase 3', 'Monitor com histórico de CPU, GPU, RAM e temperaturas.', ['FPS real exige integração com o jogo (ex.: PresentMon)', 'CPU, GPU e RAM ao vivo já estão no Início']],
};
export function soon(el, id, { go }) {
  const [title, phase, why, items] = P[id] || [id, 'Em breve', '', []];
  el.append(h('div', { class: 'page' }, h('header', {}, h('div', {}, h('h1', { text: title }), h('p', { text: why })), h('span', { class: 'badge red', text: `Chega na ${phase}` })),
    h('div', { class: 'soon' },
      h('div', { class: 'card' }, h('h3', {}, icon('bolt'), 'O que este módulo fará'), h('ul', {}, items.map((t) => h('li', { text: t })))),
      h('div', { class: 'card' }, h('h3', {}, icon('shield'), 'Por que ainda não está aqui'), h('p', { class: 'why', text: 'Ajustes no Windows precisam de backup e restauração antes de existirem. Em vez de mostrar botões que não fazem nada, o módulo só aparece funcionando quando estiver pronto e testado.' }), h('button', { class: 'btn', text: 'Voltar ao Início', onclick: () => go('home') })))));
}
