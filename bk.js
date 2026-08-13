
const STAGES = [
  { key:'aguardando_aprovacao', label:'Solicitação registrada',   uc:'UC01' },
  { key:'aprovada',             label:'Aprovada pelo gestor',     uc:'UC02' },
  { key:'contratada',           label:'Contratação processada',   uc:'UC03' },
  { key:'em_execucao',          label:'Execução em andamento',    uc:'UC05' },
  { key:'concluida',            label:'Serviço concluído',        uc:'UC05' },
];

const ROLES = {
  solicitante: { label:'Solicitante',        tabs:['nova','consultar'] },
  gestor:      { label:'Gestor',              tabs:['aprovacoes'] },
  licitacoes:  { label:'Setor de Licitações', tabs:['contratacao','fornecedores'] },
  fiscal:      { label:'Fiscal',              tabs:['execucao'] },
};

const TABS = {
  nova:         { uc:'UC01', title:'Cadastrar Solicitação de Serviço', desc:'Registre a necessidade de contratação de um serviço para encaminhamento ao gestor responsável.' },
  consultar:    { uc:'UC06', title:'Consultar Status da Contratação', desc:'Acompanhe o andamento de cada solicitação enviada, do registro à conclusão.' },
  aprovacoes:   { uc:'UC02', title:'Aprovar Solicitação de Serviço', desc:'Analise as solicitações pendentes e decida pela aprovação ou recusa.' },
  contratacao:  { uc:'UC03', title:'Processar Contratação de Serviço', desc:'Selecione o fornecedor e formalize a contratação das solicitações aprovadas.' },
  fornecedores: { uc:'UC04', title:'Cadastrar Fornecedor', desc:'Mantenha o cadastro de fornecedores aptos a prestar serviços.' },
  execucao:     { uc:'UC05', title:'Acompanhar Execução do Serviço', desc:'Registre o andamento e a conclusão dos serviços contratados.' },
};

function nowStr(){
  const d = new Date();
  return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
}

let seq = 3;
let state = {
  role: 'solicitante',
  tab: 'nova',
  detailId: null,
  fornecedores: [
    { id:1, nome:'TechFix Manutenção de TI Ltda', area:'Manutenção de equipamentos de TI', contato:'(79) 3242-1010' },
    { id:2, nome:'Sergipe Obras & Reformas ME',    area:'Engenharia e reformas prediais',   contato:'(79) 3243-5522' },
  ],
  solicitacoes: [
    {
      id:1, protocolo:'SC-2026-0001',
      titulo:'Manutenção preventiva dos servidores do datacenter',
      descricao:'Manutenção preventiva anual dos servidores e nobreaks do datacenter central, incluindo limpeza e troca de peças de desgaste.',
      solicitante:'Alex Fabiano — Secretaria de TI',
      status:'concluida', fornecedorId:1, prazo:'30 dias',
      historico:[
        { key:'aguardando_aprovacao', autor:'Alex Fabiano (Solicitante)', obs:'Solicitação registrada no sistema.', data:'02/08/2026 09:14' },
        { key:'aprovada', autor:'Karolina Poletto (Gestora)', obs:'Aprovado — serviço essencial para continuidade operacional.', data:'03/08/2026 14:02' },
        { key:'contratada', autor:'Setor de Licitações', obs:'Fornecedor TechFix Manutenção de TI Ltda selecionado. Prazo: 30 dias.', data:'05/08/2026 11:30' },
        { key:'em_execucao', autor:'Antony Gabriel (Fiscal)', obs:'Serviço iniciado conforme cronograma.', data:'06/08/2026 08:00' },
        { key:'concluida', autor:'Antony Gabriel (Fiscal)', obs:'Executado dentro do prazo, sem intercorrências.', data:'01/09/2026 17:20' },
      ],
    },
    {
      id:2, protocolo:'SC-2026-0002',
      titulo:'Reforma do telhado do prédio anexo',
      descricao:'Reforma emergencial do telhado do prédio anexo devido a infiltrações identificadas após as últimas chuvas.',
      solicitante:'Mariana Santos — Secretaria de Obras',
      status:'aguardando_aprovacao', fornecedorId:null, prazo:null,
      historico:[
        { key:'aguardando_aprovacao', autor:'Mariana Santos (Solicitante)', obs:'Solicitação registrada — prioridade alta devido a infiltrações.', data:'11/08/2026 10:45' },
      ],
    },
    {
      id:3, protocolo:'SC-2026-0003',
      titulo:'Serviço de jardinagem e paisagismo da praça central',
      descricao:'Contratação de serviço mensal de jardinagem e manutenção paisagística da praça central e áreas verdes adjacentes.',
      solicitante:'Alex Fabiano — Secretaria de Serviços Urbanos',
      status:'em_execucao', fornecedorId:2, prazo:'12 meses',
      historico:[
        { key:'aguardando_aprovacao', autor:'Alex Fabiano (Solicitante)', obs:'Solicitação registrada.', data:'20/07/2026 09:00' },
        { key:'aprovada', autor:'Karolina Poletto (Gestora)', obs:'Aprovado dentro do orçamento anual previsto.', data:'21/07/2026 16:10' },
        { key:'contratada', autor:'Setor de Licitações', obs:'Fornecedor Sergipe Obras & Reformas ME selecionado. Prazo: 12 meses.', data:'25/07/2026 13:00' },
        { key:'em_execucao', autor:'Antony Gabriel (Fiscal)', obs:'Primeira rodada de manutenção concluída conforme cronograma.', data:'01/08/2026 09:30' },
      ],
    },
    {
      id:4, protocolo:'SC-2026-0004',
      titulo:'Locação de veículos para transporte de servidores',
      descricao:'Locação de 3 veículos para transporte de servidores entre unidades administrativas.',
      solicitante:'Mariana Santos — Secretaria de Administração',
      status:'recusada', fornecedorId:null, prazo:null,
      historico:[
        { key:'aguardando_aprovacao', autor:'Mariana Santos (Solicitante)', obs:'Solicitação registrada.', data:'04/08/2026 08:20' },
        { key:'recusada', autor:'Karolina Poletto (Gestora)', obs:'Recusado — orçamento do trimestre já comprometido. Reavaliar no próximo ciclo.', data:'05/08/2026 15:40' },
      ],
    },
  ],
};

function proximoProtocolo(){
  seq += 1;
  return 'SC-2026-' + String(seq).padStart(4,'0');
}

/* =========================================================
   TOASTS
   ========================================================= */
function toast(msg){
  const wrap = document.getElementById('toast-wrap');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(()=>{ el.style.transition='opacity .3s'; el.style.opacity='0'; setTimeout(()=>el.remove(),300); }, 2600);
}

/* =========================================================
   AÇÕES (mutam o estado e re-renderizam)
   ========================================================= */
function criarSolicitacao(dados){
  const id = state.solicitacoes.length ? Math.max(...state.solicitacoes.map(s=>s.id))+1 : 1;
  state.solicitacoes.push({
    id, protocolo: proximoProtocolo(),
    titulo: dados.titulo, descricao: dados.descricao,
    solicitante: dados.solicitante,
    status:'aguardando_aprovacao', fornecedorId:null, prazo:null,
    historico:[{ key:'aguardando_aprovacao', autor: dados.solicitante + ' (Solicitante)', obs:'Solicitação registrada no sistema.', data: nowStr() }],
  });
  toast('Solicitação registrada e encaminhada ao gestor.');
  state.tab='consultar';
  render();
}

function decidirSolicitacao(id, aprovado, obs){
  const s = state.solicitacoes.find(x=>x.id===id);
  s.status = aprovado ? 'aprovada' : 'recusada';
  s.historico.push({ key:s.status, autor:'Gestor', obs: obs || (aprovado? 'Aprovado.' : 'Recusado.'), data: nowStr() });
  toast(aprovado ? 'Solicitação aprovada.' : 'Solicitação recusada.');
  render();
}

function cadastrarFornecedor(dados){
  const id = state.fornecedores.length ? Math.max(...state.fornecedores.map(f=>f.id))+1 : 1;
  state.fornecedores.push({ id, nome:dados.nome, area:dados.area, contato:dados.contato });
  toast('Fornecedor cadastrado com sucesso.');
  render();
}

function processarContratacao(id, fornecedorId, prazo){
  const s = state.solicitacoes.find(x=>x.id===id);
  const forn = state.fornecedores.find(f=>f.id===Number(fornecedorId));
  s.status='contratada';
  s.fornecedorId = forn.id;
  s.prazo = prazo;
  s.historico.push({ key:'contratada', autor:'Setor de Licitações', obs:`Fornecedor ${forn.nome} selecionado. Prazo: ${prazo}.`, data: nowStr() });
  toast('Contratação processada.');
  render();
}

function avancarExecucao(id, status, obs){
  const s = state.solicitacoes.find(x=>x.id===id);
  s.status = status;
  s.historico.push({ key:status, autor:'Fiscal', obs: obs, data: nowStr() });
  toast(status==='concluida' ? 'Serviço marcado como concluído.' : 'Execução iniciada.');
  render();
}

/* =========================================================
   HELPERS DE APRESENTAÇÃO
   ========================================================= */
function stageLabel(key){
  if(key==='recusada') return 'Recusada';
  const st = STAGES.find(s=>s.key===key);
  return st ? st.label : key;
}
function fornecedorNome(id){
  const f = state.fornecedores.find(x=>x.id===id);
  return f ? f.nome : '—';
}
function esc(str){
  const d = document.createElement('div'); d.textContent = str ?? ''; return d.innerHTML;
}

/* =========================================================
   RENDER: TIMELINE / MODAL (UC06 — reaproveitado em todas as visões)
   ========================================================= */
function abrirDetalhe(id){
  state.detailId = id;
  renderModal();
  document.getElementById('modalBack').classList.add('open');
}
function fecharDetalhe(){
  document.getElementById('modalBack').classList.remove('open');
}
function renderModal(){
  const s = state.solicitacoes.find(x=>x.id===state.detailId);
  if(!s) return;
  const passos = STAGES.filter(st => st.key!=='concluida' || true); // exibe todas as etapas na ordem canônica
  let seq = ['aguardando_aprovacao','aprovada','contratada','em_execucao','concluida'];
  if(s.status==='recusada') seq = ['aguardando_aprovacao','recusada'];

  const itens = seq.map(key=>{
    const h = s.historico.find(x=>x.key===key);
    const done = !!h;
    const rejected = key==='recusada';
    return `<li class="${done ? (rejected?'rejected':'done') : ''}">
      <span class="dot"></span>
      <p class="stage-label">${esc(stageLabel(key))}</p>
      ${done ? `<p class="stage-meta">${esc(h.autor)} · ${esc(h.data)}</p><p class="stage-obs">${esc(h.obs)}</p>` : `<p class="stage-meta" style="color:var(--ink-soft)">Ainda não realizada</p>`}
    </li>`;
  }).join('');

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-head">
      <div>
        <p class="protocolo mono">${esc(s.protocolo)}</p>
        <h3>${esc(s.titulo)}</h3>
      </div>
      <button onclick="fecharDetalhe()" aria-label="Fechar">×</button>
    </div>
    <div class="modal-body">
      <p style="font-size:13px;color:var(--ink-soft);margin:0 0 6px;">Solicitante: ${esc(s.solicitante)}</p>
      ${s.fornecedorId ? `<p style="font-size:13px;color:var(--ink-soft);margin:0 0 16px;">Fornecedor: ${esc(fornecedorNome(s.fornecedorId))} · Prazo: ${esc(s.prazo)}</p>` : `<div style="margin-bottom:16px;"></div>`}
      <ul class="timeline">${itens}</ul>
    </div>
  `;
}

/* =========================================================
   RENDER: CADA ABA
   ========================================================= */
function viewNova(){
  return `
    <form onsubmit="return handleNova(event)">
      <div class="card">
        <div class="field">
          <label for="f-titulo">Título da solicitação</label>
          <input type="text" id="f-titulo" required placeholder="Ex.: Manutenção do sistema de ar-condicionado">
        </div>
        <div class="field">
          <label for="f-desc">Descreva a necessidade</label>
          <textarea id="f-desc" required placeholder="Explique o problema, a urgência e o resultado esperado do serviço."></textarea>
        </div>
        <div class="field">
          <label for="f-solicitante">Seu nome e setor</label>
          <input type="text" id="f-solicitante" required placeholder="Ex.: Mariana Santos — Secretaria de Obras">
        </div>
        <button class="btn" type="submit">Registrar solicitação</button>
        <p class="hint">Um protocolo será gerado automaticamente e a solicitação seguirá para aprovação do gestor (UC02).</p>
      </div>
    </form>
  `;
}
function handleNova(ev){
  ev.preventDefault();
  criarSolicitacao({
    titulo: document.getElementById('f-titulo').value.trim(),
    descricao: document.getElementById('f-desc').value.trim(),
    solicitante: document.getElementById('f-solicitante').value.trim(),
  });
  return false;
}

function viewConsultar(){
  const lista = state.solicitacoes.slice().sort((a,b)=>b.id-a.id);
  if(!lista.length) return `<div class="empty">Nenhuma solicitação registrada ainda.</div>`;
  return lista.map(s=>`
    <div class="card req-card">
      <div class="top-row">
        <div>
          <p class="protocolo mono">${esc(s.protocolo)}</p>
          <h3>${esc(s.titulo)}</h3>
        </div>
        <span class="stamp ${s.status}">${esc(stageLabel(s.status))}</span>
      </div>
      <p class="meta">${esc(s.solicitante)}</p>
      <p class="desc">${esc(s.descricao)}</p>
      <div class="actions">
        <button class="btn secondary" onclick="abrirDetalhe(${s.id})">Ver linha do tempo</button>
      </div>
    </div>
  `).join('');
}

function viewAprovacoes(){
  const pendentes = state.solicitacoes.filter(s=>s.status==='aguardando_aprovacao');
  if(!pendentes.length) return `<div class="empty">Não há solicitações aguardando aprovação.</div>`;
  return pendentes.map(s=>`
    <div class="card req-card">
      <div class="top-row">
        <div>
          <p class="protocolo mono">${esc(s.protocolo)}</p>
          <h3>${esc(s.titulo)}</h3>
        </div>
        <span class="stamp ${s.status}">${esc(stageLabel(s.status))}</span>
      </div>
      <p class="meta">${esc(s.solicitante)}</p>
      <p class="desc">${esc(s.descricao)}</p>
      <div class="field" style="max-width:420px;">
        <label for="obs-${s.id}">Parecer (opcional)</label>
        <input type="text" id="obs-${s.id}" placeholder="Justificativa da decisão">
      </div>
      <div class="actions">
        <button class="btn" onclick="handleDecisao(${s.id}, true)">Aprovar</button>
        <button class="btn danger" onclick="handleDecisao(${s.id}, false)">Recusar</button>
        <button class="btn ghost" onclick="abrirDetalhe(${s.id})">Ver detalhes</button>
      </div>
    </div>
  `).join('');
}
function handleDecisao(id, aprovado){
  const obsEl = document.getElementById('obs-'+id);
  decidirSolicitacao(id, aprovado, obsEl ? obsEl.value.trim() : '');
}

function viewContratacao(){
  const aprovadas = state.solicitacoes.filter(s=>s.status==='aprovada');
  const opcoesFornecedor = f => `<option value="${f.id}">${esc(f.nome)} — ${esc(f.area)}</option>`;
  if(!aprovadas.length) return `<div class="empty">Não há solicitações aprovadas aguardando contratação.</div>`;
  return aprovadas.map(s=>`
    <div class="card req-card">
      <div class="top-row">
        <div>
          <p class="protocolo mono">${esc(s.protocolo)}</p>
          <h3>${esc(s.titulo)}</h3>
        </div>
        <span class="stamp ${s.status}">${esc(stageLabel(s.status))}</span>
      </div>
      <p class="meta">${esc(s.solicitante)}</p>
      <form onsubmit="return handleContratar(event, ${s.id})">
        <div class="row2">
          <div class="field">
            <label for="forn-${s.id}">Fornecedor</label>
            <select id="forn-${s.id}" required>
              <option value="" disabled selected>Selecione um fornecedor</option>
              ${state.fornecedores.map(opcoesFornecedor).join('')}
            </select>
          </div>
          <div class="field">
            <label for="prazo-${s.id}">Prazo de execução</label>
            <input type="text" id="prazo-${s.id}" required placeholder="Ex.: 45 dias">
          </div>
        </div>
        <div class="actions">
          <button class="btn" type="submit">Processar contratação</button>
          <button class="btn ghost" type="button" onclick="abrirDetalhe(${s.id})">Ver detalhes</button>
        </div>
      </form>
    </div>
  `).join('');
}
function handleContratar(ev, id){
  ev.preventDefault();
  const forn = document.getElementById('forn-'+id).value;
  const prazo = document.getElementById('prazo-'+id).value.trim();
  if(!forn){ toast('Selecione um fornecedor.'); return false; }
  processarContratacao(id, forn, prazo);
  return false;
}

function viewFornecedores(){
  return `
    <form onsubmit="return handleFornecedor(event)">
      <div class="card" style="margin-bottom:20px;">
        <div class="row2">
          <div class="field">
            <label for="ff-nome">Nome do fornecedor</label>
            <input type="text" id="ff-nome" required placeholder="Razão social">
          </div>
          <div class="field">
            <label for="ff-area">Área de atuação</label>
            <input type="text" id="ff-area" required placeholder="Ex.: Serviços de engenharia">
          </div>
        </div>
        <div class="field">
          <label for="ff-contato">Contato</label>
          <input type="text" id="ff-contato" required placeholder="Telefone ou e-mail">
        </div>
        <button class="btn" type="submit">Cadastrar fornecedor</button>
      </div>
    </form>
    <div class="grid-2">
      ${state.fornecedores.map(f=>`
        <div class="card">
          <h3 style="margin:0 0 6px;font-size:15px;">${esc(f.nome)}</h3>
          <p style="margin:0 0 4px;font-size:13px;color:var(--ink-soft);">${esc(f.area)}</p>
          <p class="mono" style="margin:0;font-size:12px;color:var(--blue-soft);">${esc(f.contato)}</p>
        </div>
      `).join('')}
    </div>
  `;
}
function handleFornecedor(ev){
  ev.preventDefault();
  cadastrarFornecedor({
    nome: document.getElementById('ff-nome').value.trim(),
    area: document.getElementById('ff-area').value.trim(),
    contato: document.getElementById('ff-contato').value.trim(),
  });
  document.getElementById('ff-nome').value='';
  document.getElementById('ff-area').value='';
  document.getElementById('ff-contato').value='';
  return false;
}

function viewExecucao(){
  const relevantes = state.solicitacoes.filter(s=>['contratada','em_execucao'].includes(s.status));
  if(!relevantes.length) return `<div class="empty">Não há contratações em execução no momento.</div>`;
  return relevantes.map(s=>`
    <div class="card req-card">
      <div class="top-row">
        <div>
          <p class="protocolo mono">${esc(s.protocolo)}</p>
          <h3>${esc(s.titulo)}</h3>
        </div>
        <span class="stamp ${s.status}">${esc(stageLabel(s.status))}</span>
      </div>
      <p class="meta">Fornecedor: ${esc(fornecedorNome(s.fornecedorId))} · Prazo: ${esc(s.prazo)}</p>
      <div class="field" style="max-width:420px;">
        <label for="fisc-${s.id}">Nota de acompanhamento</label>
        <input type="text" id="fisc-${s.id}" placeholder="Ex.: Serviço em dia com o cronograma">
      </div>
      <div class="actions">
        ${s.status==='contratada' ? `<button class="btn" onclick="handleExecucao(${s.id}, 'em_execucao')">Iniciar execução</button>` : ''}
        ${s.status==='em_execucao' ? `<button class="btn" onclick="handleExecucao(${s.id}, 'concluida')">Marcar como concluído</button>` : ''}
        <button class="btn ghost" onclick="abrirDetalhe(${s.id})">Ver detalhes</button>
      </div>
    </div>
  `).join('');
}
function handleExecucao(id, status){
  const obsEl = document.getElementById('fisc-'+id);
  const obsCustom = obsEl ? obsEl.value.trim() : '';
  const obs = obsCustom || (status==='em_execucao' ? 'Execução iniciada.' : 'Serviço concluído.');
  avancarExecucao(id, status, obs);
}

const VIEW_RENDERERS = {
  nova: viewNova, consultar: viewConsultar, aprovacoes: viewAprovacoes,
  contratacao: viewContratacao, fornecedores: viewFornecedores, execucao: viewExecucao,
};

/* =========================================================
   RENDER: APP SHELL
   ========================================================= */
function render(){
  const role = ROLES[state.role];
  if(!role.tabs.includes(state.tab)) state.tab = role.tabs[0];
  const tabInfo = TABS[state.tab];

  const pendentesAprov = state.solicitacoes.filter(s=>s.status==='aguardando_aprovacao').length;
  const pendentesContrat = state.solicitacoes.filter(s=>s.status==='aprovada').length;
  const pendentesExec = state.solicitacoes.filter(s=>['contratada','em_execucao'].includes(s.status)).length;
  const badgeFor = tab => ({ aprovacoes:pendentesAprov, contratacao:pendentesContrat, execucao:pendentesExec }[tab]) || 0;

  document.getElementById('app').innerHTML = `
    <header class="top">
      <div class="brand">
        <p class="eyebrow">Processo Unificado · Fase de Concepção</p>
        <h1>Portal de Contratação de Serviços</h1>
      </div>
      <div class="role-switch" role="tablist" aria-label="Selecionar papel de acesso">
        ${Object.entries(ROLES).map(([key,r])=>`
          <button class="${state.role===key?'active':''}" onclick="mudarPapel('${key}')">${esc(r.label)}</button>
        `).join('')}
      </div>
    </header>
    <div class="shell">
      <nav class="side">
        <p class="group-label">Casos de uso — ${esc(role.label)}</p>
        ${role.tabs.map(t=>`
          <button class="tab ${state.tab===t?'active':''}" onclick="mudarAba('${t}')">
            <span class="uc">${TABS[t].uc}</span>
            ${esc(TABS[t].title)}
            ${badgeFor(t) ? `<span class="badge">${badgeFor(t)}</span>` : ''}
          </button>
        `).join('')}
      </nav>
      <main class="view">
        <div class="view-head">
          <p class="uc-tag">${tabInfo.uc}</p>
          <h2>${esc(tabInfo.title)}</h2>
          <p>${esc(tabInfo.desc)}</p>
        </div>
        ${VIEW_RENDERERS[state.tab]()}
        <p class="checklist-note">Protótipo funcional — dados mantidos em memória durante a sessão do navegador (sem backend ou banco de dados).</p>
      </main>
    </div>
  `;
}
function mudarPapel(role){ state.role = role; state.tab = ROLES[role].tabs[0]; render(); }
function mudarAba(tab){ state.tab = tab; render(); }

render();
