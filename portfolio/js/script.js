/* =====================================================================
   script.js — monta o site a partir de js/dados.js
   ---------------------------------------------------------------------
   Normalmente você NÃO precisa editar este arquivo: para mudar textos,
   projetos, cursos etc., edite js/dados.js.
   Edite aqui só se quiser mudar COMO um item é exibido (o HTML de um
   card, por exemplo). Cada seção tem uma função "renderizar..." própria.
   ===================================================================== */

(() => {
  const D = PORTFOLIO;               // atalho para os dados
  const $ = (id) => document.getElementById(id);

  /* Escapa texto antes de colocar no HTML (evita quebrar a página
     se algum texto tiver <, > ou &). */
  const esc = (t = "") =>
    String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Esconde uma seção (e o item dela no menu) quando a lista está vazia. */
  function esconderSeVazio(lista, idSecao) {
    if (lista && lista.length) return false;
    const secao = $(idSecao);
    if (secao) secao.hidden = true;
    const linkMenu = document.querySelector(`[data-secao="${idSecao}"]`);
    if (linkMenu) linkMenu.parentElement.hidden = true;
    return true;
  }

  /* ---------------- Perfil / topo ---------------- */
  function renderizarPerfil() {
    const p = D.perfil;
    $("logo").innerHTML = `${esc(p.marca)}<span>${esc(p.marcaDestaque)}</span>`;
    $("heroNome").textContent = p.nomeCurto;
    $("heroResumo").textContent = p.resumo;
    $("heroResumoEn").textContent = p.resumoIngles || "";
    if (!p.resumoIngles) $("heroResumoEn").hidden = true;

    $("heroFoto").src = p.fotoTopo;
    $("sobreFoto").src = p.fotoSobre;

    const botaoCV = $("botaoCurriculo");
    if (p.curriculoPdf) botaoCV.href = p.curriculoPdf;
    else botaoCV.hidden = true;

    $("sobreNome").textContent = p.nome;
    $("sobreTexto").innerHTML = p.sobre.map((par) => `<p>${esc(par)}</p>`).join("");
    $("rodapeNome").textContent = p.nome;
    $("ano").textContent = new Date().getFullYear();
  }

  /* Lista de contatos/redes. Cada item só aparece se o campo estiver preenchido. */
  function itensDeContato() {
    const c = D.contato;
    return [
      c.email       && { icone: "fa-solid fa-envelope", rotulo: c.email, link: `mailto:${c.email}`, nome: "E-mail" },
      c.whatsapp    && { icone: "fa-brands fa-whatsapp", rotulo: c.whatsappExibicao || c.whatsapp, link: `https://wa.me/${c.whatsapp}`, nome: "WhatsApp" },
      c.linkedin    && { icone: "fa-brands fa-linkedin", rotulo: "LinkedIn", link: c.linkedin, nome: "LinkedIn" },
      c.github      && { icone: "fa-brands fa-github", rotulo: "GitHub", link: c.github, nome: "GitHub" },
      c.lattes      && { icone: "fa-solid fa-graduation-cap", rotulo: "Currículo Lattes", link: c.lattes, nome: "Lattes" },
      c.instagram   && { icone: "fa-brands fa-instagram", rotulo: "Instagram", link: c.instagram, nome: "Instagram" },
      c.localizacao && { icone: "fa-solid fa-location-dot", rotulo: c.localizacao, link: "", nome: "Localização" },
    ].filter(Boolean);
  }

  function renderizarContato() {
    const itens = itensDeContato();
    const externo = (url) => (url.startsWith("http") ? ' target="_blank" rel="noopener"' : "");

    // Ícones redondos no topo (sem a localização)
    $("heroRedes").innerHTML = itens
      .filter((i) => i.link)
      .map((i) => `<li><a href="${esc(i.link)}"${externo(i.link)} aria-label="${esc(i.nome)}" title="${esc(i.nome)}"><i class="${esc(i.icone)}"></i></a></li>`)
      .join("");

    // Cartões na seção Contato
    $("listaContato").innerHTML = itens
      .map((i) => {
        const conteudo = `<i class="${esc(i.icone)}"></i><span><small>${esc(i.nome)}</small>${esc(i.rotulo)}</span>`;
        return i.link
          ? `<li><a href="${esc(i.link)}"${externo(i.link)}>${conteudo}</a></li>`
          : `<li><div>${conteudo}</div></li>`;
      })
      .join("");

    // Informações rápidas na seção Sobre
    $("sobreInfos").innerHTML = itens
      .filter((i) => ["Localização", "E-mail", "Lattes"].includes(i.nome))
      .map((i) =>
        i.link
          ? `<li><i class="${esc(i.icone)}"></i><a href="${esc(i.link)}"${externo(i.link)}>${esc(i.rotulo)}</a></li>`
          : `<li><i class="${esc(i.icone)}"></i>${esc(i.rotulo)}</li>`
      )
      .join("");
  }

  /* ---------------- Efeito de digitação no topo ---------------- */
  function iniciarDigitacao() {
    const alvo = $("digitando");
    const frases = D.perfil.cargos || [];
    if (!frases.length) return;

    // Quem prefere menos animação vê só a primeira frase, parada.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      alvo.textContent = frases[0];
      return;
    }

    let frase = 0, letra = 0, apagando = false;
    (function passo() {
      const texto = frases[frase];
      letra += apagando ? -1 : 1;
      alvo.textContent = texto.slice(0, letra);

      let espera = apagando ? 35 : 75;                         // velocidade (ms por letra)
      if (!apagando && letra === texto.length) { espera = 1800; apagando = true; }   // pausa com a frase completa
      else if (apagando && letra === 0) { apagando = false; frase = (frase + 1) % frases.length; espera = 400; }
      setTimeout(passo, espera);
    })();
  }

  /* ---------------- Destaques, áreas, habilidades, idiomas ---------------- */
  function renderizarDestaques() {
    if (esconderSeVazio(D.destaques, "destaques")) return;
    $("listaDestaques").innerHTML = D.destaques
      .map((d) => `<li><strong>${esc(d.numero)}</strong><span>${esc(d.texto)}</span></li>`)
      .join("");
  }

  function renderizarAreas() {
    $("listaAreas").innerHTML = (D.areas || [])
      .map((a) => `<li class="card"><i class="${esc(a.icone)}"></i><h4>${esc(a.titulo)}</h4><p>${esc(a.descricao)}</p></li>`)
      .join("");
  }

  function renderizarHabilidades() {
    $("listaHabilidades").innerHTML = (D.habilidades || [])
      .map((g) => `<div class="habilidade-grupo"><h4>${esc(g.grupo)}</h4><ul class="tags">${g.itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`)
      .join("");
  }

  function renderizarIdiomas() {
    if (!D.idiomas || !D.idiomas.length) return;
    $("idiomas").innerHTML =
      `<h4>Idiomas</h4>` +
      D.idiomas
        .map((i) => {
          const bolinhas = [1, 2, 3, 4, 5].map((n) => `<span class="${n <= i.nivel ? "cheia" : ""}"></span>`).join("");
          return `<div class="idioma"><span>${esc(i.idioma)}</span><span class="nivel" aria-label="${esc(i.rotulo)}" title="${esc(i.rotulo)}">${bolinhas}</span><small>${esc(i.rotulo)}</small></div>`;
        })
        .join("");
  }

  /* ---------------- Linha do tempo (experiência e formação) ---------------- */
  function itemLinhaTempo(periodo, titulo, subtitulo, descricao) {
    return `<li>
      <span class="periodo mono">${esc(periodo)}</span>
      <h4>${esc(titulo)}</h4>
      <p class="local">${esc(subtitulo)}</p>
      ${descricao ? `<p>${esc(descricao)}</p>` : ""}
    </li>`;
  }

  function renderizarTrajetoria() {
    if (!D.experiencias.length && !D.formacao.length) return esconderSeVazio([], "experiencia");
    $("listaExperiencias").innerHTML = D.experiencias.map((e) => itemLinhaTempo(e.periodo, e.cargo, e.local, e.descricao)).join("");
    $("listaFormacao").innerHTML = D.formacao.map((f) => itemLinhaTempo(f.periodo, f.curso, f.instituicao, f.descricao)).join("");
  }

  /* ---------------- Projetos (com filtro por categoria) ---------------- */
  function renderizarProjetos() {
    if (esconderSeVazio(D.projetos, "projetos")) return;

    const classeStatus = (s = "") =>
      s.toLowerCase().startsWith("conclu") ? "status-ok" : s.toLowerCase().includes("andamento") ? "status-andamento" : "status-ideia";

    $("listaProjetos").innerHTML = D.projetos
      .map((p) => {
        const capa = p.imagem
          ? `<img src="${esc(p.imagem)}" alt="Imagem do projeto ${esc(p.titulo)}" loading="lazy">`
          : `<i class="${esc(p.icone || "fa-solid fa-code")}" aria-hidden="true"></i>`;
        const links = [
          p.repositorio && `<a href="${esc(p.repositorio)}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Código</a>`,
          p.demo && `<a href="${esc(p.demo)}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Ver online</a>`,
        ].filter(Boolean).join("");
        return `<li class="projeto card" data-categoria="${esc(p.categoria)}">
          <div class="projeto-capa">${capa}</div>
          <div class="projeto-corpo">
            <div class="projeto-meta">
              <span class="status ${classeStatus(p.status)}">${esc(p.status)}</span>
              <span class="mono">${esc(p.ano)}</span>
            </div>
            <h4>${esc(p.titulo)}</h4>
            <p>${esc(p.descricao)}</p>
            <ul class="tags">${(p.tecnologias || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
            ${links ? `<div class="projeto-links">${links}</div>` : ""}
          </div>
        </li>`;
      })
      .join("");

    // Botões de filtro: "Todos" + uma categoria por projeto (sem repetir)
    const categorias = ["Todos", ...new Set(D.projetos.map((p) => p.categoria).filter(Boolean))];
    if (categorias.length <= 2) return; // com uma categoria só, filtro não faz sentido
    const filtros = $("filtrosProjetos");
    filtros.innerHTML = categorias
      .map((c, i) => `<button type="button" class="filtro${i === 0 ? " ativo" : ""}" data-filtro="${esc(c)}" aria-pressed="${i === 0}">${esc(c)}</button>`)
      .join("");
    filtros.addEventListener("click", (ev) => {
      const botao = ev.target.closest("button");
      if (!botao) return;
      filtros.querySelectorAll("button").forEach((b) => { b.classList.toggle("ativo", b === botao); b.setAttribute("aria-pressed", b === botao); });
      const escolhido = botao.dataset.filtro;
      document.querySelectorAll("#listaProjetos .projeto").forEach((card) => {
        card.hidden = escolhido !== "Todos" && card.dataset.categoria !== escolhido;
      });
    });
  }

  /* ---------------- Publicações, cursos, eventos ---------------- */
  function renderizarPublicacoes() {
    if (esconderSeVazio(D.publicacoes, "publicacoes")) return;
    $("listaPublicacoes").innerHTML = D.publicacoes
      .map((p) => `<li class="card publicacao">
        <i class="fa-solid fa-file-lines" aria-hidden="true"></i>
        <div>
          <span class="mono">${esc(p.ano)}</span>
          <h4>${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.titulo)}</a>` : esc(p.titulo)}</h4>
          <p>${esc(p.autores)}</p>
          <p class="local">${esc(p.veiculo)}</p>
        </div>
      </li>`)
      .join("");
  }

  function renderizarCursos() {
    if (esconderSeVazio(D.cursos, "cursos")) return;
    $("listaCursos").innerHTML = D.cursos
      .map((c) => `<li class="card curso">
        <i class="fa-solid fa-certificate" aria-hidden="true"></i>
        <h4>${esc(c.titulo)}</h4>
        <p class="local">${esc(c.instituicao)}${c.cargaHoraria ? ` · ${esc(c.cargaHoraria)}` : ""}</p>
        <span class="mono">${esc(c.ano)}</span>
        ${c.certificado ? `<a href="${esc(c.certificado)}" target="_blank" rel="noopener">Ver certificado <i class="fa-solid fa-arrow-right"></i></a>` : ""}
      </li>`)
      .join("");
  }

  function renderizarEventos() {
    if (esconderSeVazio(D.eventos, "eventos")) return;
    $("listaEventos").innerHTML = D.eventos
      .map((e) => `<li>
        <span class="mono">${esc(e.ano)}</span>
        <div><h4>${esc(e.nome)}</h4>${e.detalhe ? `<p>${esc(e.detalhe)}</p>` : ""}</div>
        <span class="etiqueta">${esc(e.tipo)}</span>
      </li>`)
      .join("");
  }

  /* ---------------- Interações: menu, cabeçalho, animações ---------------- */
  function iniciarInteracoes() {
    const botao = $("botaoMenu");
    const menu = $("menu");
    const icone = botao.querySelector("i");

    const fecharMenu = () => {
      menu.classList.remove("aberto");
      botao.setAttribute("aria-expanded", "false");
      icone.className = "fa-solid fa-bars";
    };
    botao.addEventListener("click", () => {
      const aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", aberto);
      icone.className = aberto ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) fecharMenu(); });

    // Cabeçalho ganha fundo ao rolar a página
    const cabecalho = $("cabecalho");
    const aoRolar = () => cabecalho.classList.toggle("rolado", window.scrollY > 20);
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();

    // Destaca no menu a seção que está na tela
    const links = [...menu.querySelectorAll("a[data-secao]")];
    const observadorMenu = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("ativo", l.dataset.secao === en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => observadorMenu.observe(s));

    // Animação de "aparecer" ao rolar
    const observadorAnim = new IntersectionObserver((entradas, obs) => {
      entradas.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".secao-titulo, .card, .linha-tempo li, .eventos li, .sobre-grade, .habilidade-grupo")
      .forEach((el) => { el.classList.add("revelar"); observadorAnim.observe(el); });
  }

  /* Numera as seções visíveis (01., 02., ...) — se uma seção some, a numeração se ajusta sozinha */
  function numerarSecoes() {
    [...document.querySelectorAll("main section:not([hidden]) .numero-secao")]
      .forEach((el, i) => { el.textContent = String(i + 1).padStart(2, "0") + "."; });
  }

  /* ---------------- Liga tudo ---------------- */
  renderizarPerfil();
  renderizarContato();
  renderizarDestaques();
  renderizarAreas();
  renderizarHabilidades();
  renderizarIdiomas();
  renderizarTrajetoria();
  renderizarProjetos();
  renderizarPublicacoes();
  renderizarCursos();
  renderizarEventos();
  numerarSecoes();
  iniciarInteracoes();
  iniciarDigitacao();
})();
