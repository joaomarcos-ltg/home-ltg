const INDICE_LTG = [
  { titulo: "Implantação & Configuração de PABX VoIP", cat: "Empresas • Remoto & Presencial", preco: "A partir de R$ 199", url: "servicos.html", tags: "pabx voip asterisk issabel freepbx ramal ip ura tronco sip telefonia central telefonica" },
  { titulo: "Suporte Remoto Express (Windows & Linux)", cat: "Remoto • Brasil Todo", preco: "A partir de R$ 49", url: "servicos.html", tags: "suporte remoto anydesk lentidao virus impressora windows linux erro" },
  { titulo: "Restauração de Notebooks & PCs Antigos com Linux", cat: "Presencial • Raio 50 km", preco: "A partir de R$ 79", url: "servicos.html", tags: "notebook antigo lento restauracao linux mint zorin ubuntu computador travando" },
  { titulo: "Formatação Limpa, Backup & Otimização", cat: "Presencial • Raio 50 km", preco: "A partir de R$ 89", url: "servicos.html", tags: "formatacao backup windows 10 11 linux drivers otimizacao" },
  { titulo: "Limpeza Interna, Pasta Térmica & Upgrade SSD", cat: "Presencial • Raio 50 km", preco: "A partir de R$ 69", url: "servicos.html", tags: "limpeza interna pasta termica cooler aquecendo ssd memoria ram upgrade hardware" },
  { titulo: "Redes Locais, Wi-Fi & Compartilhamento", cat: "Remoto & Presencial", preco: "A partir de R$ 79", url: "servicos.html", tags: "rede wifi roteador mesh impressora compartilhada cabo" },
  { titulo: "E-mail Profissional (@suaempresa) & Google Workspace", cat: "Remoto • Brasil Todo", preco: "A partir de R$ 99", url: "servicos.html", tags: "email profissional dominio workspace spf dkim dmarc" },
  { titulo: "Criação de Sites Profissionais & Landing Pages", cat: "Web • Brasil Todo", preco: "Sob medida", url: "index.html#solucoes", tags: "site landing page pagina web vendas empresa vercel" },
  { titulo: "Cartão de Visita Digital Interativo", cat: "Web • Brasil Todo", preco: "Entrada", url: "index.html#solucoes", tags: "cartao digital visita link bio qr code whatsapp" },
  { titulo: "Central de Acesso Remoto (AnyDesk)", cat: "Atendimento Imediato", preco: "Gratuito para conectar", url: "index.html?suporte=1", tags: "acesso remoto anydesk baixar conectar codigo" }
];
document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("campo-busca-ltg");
  const box = document.getElementById("resultados-busca-ltg");
  if (!input || !box) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (!q) { box.classList.add("hidden"); box.innerHTML = ""; return; }
    const achados = INDICE_LTG.filter(i => (i.titulo + " " + i.tags + " " + i.cat).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q));
    box.classList.remove("hidden");
    box.innerHTML = achados.length ? achados.map(i => `<a href="${i.url}" class="flex items-center justify-between gap-3 p-3.5 hover:bg-slate-800/90 border-b border-slate-800 last:border-0 transition"><div><span class="text-[10px] font-bold uppercase text-cyan-400 block">${i.cat}</span><strong class="text-xs sm:text-sm text-white">${i.titulo}</strong></div><span class="text-xs font-extrabold text-emerald-400 shrink-0">${i.preco} →</span></a>`).join("") : `<div class="p-4 text-xs text-slate-400">Nenhum item encontrado para "<strong class="text-white">${input.value}</strong>". <a href="https://api.whatsapp.com/send?phone=5514996481365" target="_blank" class="text-emerald-400 underline ml-1">Consultar no WhatsApp</a></div>`;
  });
});
