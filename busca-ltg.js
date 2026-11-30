const BASE_LTG = "https://legiaotecnica.com.br/";
const INDICE_LTG = [
  { titulo: "Implantação & Configuração de PABX VoIP", cat: "Empresas • Remoto & Presencial", preco: "A partir de R$ 199", url: BASE_LTG + "servicos.html", tags: "pabx voip asterisk issabel freepbx ramal ip ura tronco sip telefonia central telefonica" },
  { titulo: "Suporte Remoto Express (Windows & Linux)", cat: "Remoto • Brasil Todo", preco: "A partir de R$ 49", url: BASE_LTG + "servicos.html", tags: "suporte remoto anydesk lentidao virus impressora windows linux erro" },
  { titulo: "Restauração de Notebooks & PCs Antigos com Linux", cat: "Presencial • Raio 50 km", preco: "A partir de R$ 79", url: BASE_LTG + "servicos.html", tags: "notebook antigo lento restauracao linux mint zorin ubuntu computador travando" },
  { titulo: "Formatação Limpa, Backup & Otimização", cat: "Presencial • Raio 50 km", preco: "A partir de R$ 89", url: BASE_LTG + "servicos.html", tags: "formatacao backup windows 10 11 linux drivers otimizacao" },
  { titulo: "Limpeza Interna, Pasta Térmica & Upgrade SSD", cat: "Presencial • Raio 50 km", preco: "A partir de R$ 69", url: BASE_LTG + "servicos.html", tags: "limpeza interna pasta termica cooler aquecendo ssd memoria ram upgrade hardware" },
  { titulo: "Redes Locais, Wi-Fi & Compartilhamento", cat: "Remoto & Presencial", preco: "A partir de R$ 79", url: BASE_LTG + "servicos.html", tags: "rede wifi roteador mesh impressora compartilhada cabo" },
  { titulo: "E-mail Profissional (@suaempresa) & Google Workspace", cat: "Remoto • Brasil Todo", preco: "A partir de R$ 99", url: BASE_LTG + "servicos.html", tags: "email profissional dominio workspace spf dkim dmarc" },
  { titulo: "Portal Elétrica & Automação", cat: "Subdomínio • Instalações & Projetos", preco: "Acessar Portal", url: "https://eletrica.legiaotecnica.com.br", tags: "eletrica quadro disjuntor tomada iluminacao automacao residencial industrial" },
  { titulo: "Portal Eletrônica & Manutenção de Placas", cat: "Subdomínio • Bancada Técnica", preco: "Acessar Portal", url: "https://eletronica.legiaotecnica.com.br", tags: "eletronica placa circuito reparo fonte nobreak solda componente" },
  { titulo: "Portal Informática & Infraestrutura", cat: "Subdomínio • TI Corporativa & Residencial", preco: "Acessar Portal", url: "https://informatica.legiaotecnica.com.br", tags: "informatica computador servidor backup rede ti" },
  { titulo: "Portal Cibersegurança & Proteção Digital", cat: "Subdomínio • Segurança da Informação", preco: "Acessar Portal", url: "https://seguranca.legiaotecnica.com.br", tags: "ciberseguranca seguranca firewall lgpd antivirus ransomware" },
  { titulo: "Criação de Sites Profissionais & Landing Pages", cat: "Web • Brasil Todo", preco: "Sob medida", url: "https://sites.legiaotecnica.com.br", tags: "site landing page pagina web vendas empresa vercel" },
  { titulo: "Cartão de Visita Digital Interativo", cat: "Web • Brasil Todo", preco: "Ver Modelos", url: BASE_LTG + "modelos-cartoes.html", tags: "cartao digital visita link bio qr code whatsapp nfc" },
  { titulo: "Portfólio & Cases Reais LTG", cat: "Projetos Entregues", preco: "Ver Portfólio", url: BASE_LTG + "portfolio.html", tags: "portfolio cases clientes projetos realizados" },
  { titulo: "Central de Mini Apps Legião Técnica", cat: "Ferramentas & Utilitários", preco: "Acessar Apps", url: "https://apps.legiaotecnica.com.br", tags: "apps mini aplicativos ferramentas calculadoras" },
  { titulo: "Central de Acesso Remoto (AnyDesk)", cat: "Atendimento Imediato", preco: "Conectar Agora", url: BASE_LTG + "index.html?suporte=1", tags: "acesso remoto anydesk baixar conectar codigo" }
];
document.addEventListener("DOMContentLoaded", () => {
  let input = document.getElementById("campo-busca-ltg");
  let box = document.getElementById("resultados-busca-ltg");
  if (!input) {
    const hdr = document.querySelector("header");
    if (hdr) {
      const wrap = document.createElement("div");
      wrap.className = "max-w-2xl mx-auto px-4 pt-5 relative z-30";
      wrap.innerHTML = '<div class="relative"><i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-cyan-400 text-sm"></i><input id="campo-busca-ltg" type="search" placeholder="Busque em todo o portal: PABX VoIP, Linux, Elétrica, Eletrônica, Sites, Cartões..." class="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-900/95 border border-cyan-500/40 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-cyan-400 shadow-lg"/></div><div id="resultados-busca-ltg" class="hidden mt-2 bg-[#0B1D3A] border border-cyan-500/40 rounded-2xl shadow-2xl overflow-hidden"></div>';
      hdr.insertAdjacentElement("afterend", wrap);
      input = document.getElementById("campo-busca-ltg");
      box = document.getElementById("resultados-busca-ltg");
    }
  }
  if (!input || !box) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (!q) { box.classList.add("hidden"); box.innerHTML = ""; return; }
    const achados = INDICE_LTG.filter(i => (i.titulo + " " + i.tags + " " + i.cat).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q));
    box.classList.remove("hidden");
    box.innerHTML = achados.length ? achados.map(i => `<a href="${i.url}" class="flex items-center justify-between gap-3 p-3.5 hover:bg-slate-800/90 border-b border-slate-800 last:border-0 transition"><div><span class="text-[10px] font-bold uppercase text-cyan-400 block">${i.cat}</span><strong class="text-xs sm:text-sm text-white">${i.titulo}</strong></div><span class="text-xs font-extrabold text-emerald-400 shrink-0">${i.preco} →</span></a>`).join("") : `<div class="p-4 text-xs text-slate-400">Nenhum item encontrado para "<strong class="text-white">${input.value}</strong>". <a href="https://api.whatsapp.com/send?phone=5514996481365" target="_blank" class="text-emerald-400 underline ml-1">Consultar no WhatsApp</a></div>`;
  });
});
