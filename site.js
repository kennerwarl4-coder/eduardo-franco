/* Funcionamento do site. Para trocar textos, use o arquivo conteudo.js. */
(function () {
  "use strict";
  const C = CONTEUDO;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const avisos = [];

  // Cria elementos usando sempre texto puro
  function el(tag, props, ...filhos) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === "") continue;
      if (k === "class") n.className = v; else n.setAttribute(k, v);
    }
    n.append(...filhos.filter((f) => f !== null && f !== undefined));
    return n;
  }

  /* ---------- Projetos ---------- */
  // Quebra o nome em linhas curtas; cada linha é esticada até a largura do cartaz
  function linhas(t) {
    const r = [];
    for (const p of t.split(" ")) {
      const u = r[r.length - 1];
      if (u && (u.length <= 3 || (u + " " + p).length <= 10)) r[r.length - 1] = u + " " + p; else r.push(p);
    }
    return r;
  }
  function montarObra(p) {
    const cartaz = el("div", { class: "cartaz" + (p.recorte ? " com-recorte" : "") + (p.encosta === "esquerda" ? " encosta" : p.encosta === "direita" ? " direita" : "") },
      el("p", { class: "etiqueta" }, el("span", {}, p.tipo || ""), el("span", { class: "seta", "aria-hidden": "true" })),
      el("h3", { "aria-label": p.titulo }, ...linhas(p.titulo).map((l) => el("span", { "aria-hidden": "true" }, l))),
      p.recorte ? el("img", { src: p.recorte, alt: "Arte do projeto " + p.titulo, loading: "lazy", decoding: "async" }) : null);
    cartaz.style.setProperty("--cor", p.cor || "#1B2BFF");
    cartaz.style.setProperty("--letra", p.letra || "#FFFFFF");
    return el("a", { class: "obra", href: p.link, rel: "noopener" }, cartaz,
      el("div", { class: "obra-info" }, el("p", { class: "resumo" }, p.texto), p.observacao ? el("p", { class: "obs" }, p.observacao) : null,
        el("span", { class: "abrir" }, "Abrir a página")));
  }
  const montarLinha = (p) => el("a", { href: p.link, rel: "noopener" }, el("b", {}, p.titulo), el("span", {}, p.texto));
  function mostrar(id, nos) {
    const s = $("#" + id);
    if (!nos.length) { s.remove(); return; }
    s.append(...nos); s.hidden = false;
  }
  const projetos = (C.projetos || []).filter((p) => p.link);
  const grandes = projetos.filter((p) => p.destaque), outros = projetos.filter((p) => !grandes.includes(p));
  mostrar("projetos", projetos.length ? [el("div", { class: "largura" },
    el("h2", {}, "Projetos ", el("b", {}, "no ar")),
    grandes.length ? el("div", { class: "grade" }, ...grandes.map(montarObra)) : null,
    outros.length ? el("div", { class: "mais" }, ...outros.map(montarLinha)) : null)] : []);
  if (!$("#projetos")) $$('a[href="#projetos"]').forEach((a) => a.remove());

  // Ajusta o nome ao cartaz: cada linha ocupa a largura, sem passar da altura
  const cartazes = $$(".cartaz");
  function ajustar(c) {
    const h = $("h3", c), vs = [...h.children], largo = c.offsetWidth > c.offsetHeight * 1.35;
    const W = h.clientWidth, teto = c.offsetHeight * (largo ? 0.8 : c.classList.contains("com-recorte") ? 0.45 : 0.78);
    const t = vs.map((v) => { v.style.fontSize = "100px"; return 100 * W / v.getBoundingClientRect().width; });
    const k = Math.min(1, teto / t.reduce((a, b) => a + b, 0));
    vs.forEach((v, i) => { v.style.fontSize = (t[i] * k * 0.995).toFixed(1) + "px"; });
    // o produto sobe até encostar no nome, sem esconder as letras
    c.style.setProperty("--alto", Math.round(c.offsetHeight - h.offsetTop - h.offsetHeight + 0.14 * t[t.length - 1] * k) + "px");
  }
  const ajustarTudo = () => cartazes.forEach(ajustar);
  ajustarTudo();
  if (document.fonts) document.fonts.load('100px "Anton"').then(ajustarTudo, () => {});
  addEventListener("resize", ajustarTudo);

  // "Começo leve, final em negrito": a vírgula separa as duas partes
  function titulo(t) {
    const i = t.indexOf(", ");
    return i < 0 ? el("h2", {}, el("b", {}, t)) : el("h2", {}, t.slice(0, i + 2), el("b", {}, t.slice(i + 2)));
  }

  /* ---------- Resultados: só com origem, periodo e ressalva ---------- */
  const reais = (n) => "R$ " + n.toFixed(2).replace(".", ",");
  mostrar("resultados", (C.resultados || []).filter((r) => {
    const falta = ["origem", "periodo", "ressalva"].filter((c) => !String(r[c] || "").trim());
    if (!(r.anuncio > 0)) falta.push("anuncio");
    if (!(r.vendas > 0)) falta.push("vendas");
    if (falta.length) avisos.push(`O resultado "${r.titulo || "sem título"}" não aparece no site. Falta: ${falta.join(", ")}.`);
    return !falta.length;
  }).map((r) => {
    const maior = Math.max(r.anuncio, r.vendas);
    const barra = (valor, nome, classe) => {
      const b = el("div", { class: "barra " + classe }, el("i", {}), el("p", {}, el("b", {}, reais(valor)), " " + nome));
      b.style.width = (valor / maior) * 100 + "%";
      return b;
    };
    return el("div", { class: "largura" },
      el("div", { class: "resultado-texto" },
        titulo(r.titulo),
        el("p", { class: "apoio" }, r.origem),
        r.textoFinal ? el("p", {}, r.textoFinal) : null),
      el("div", { class: "quadro" },
        barra(r.anuncio, "em anúncio", "gasto"), barra(r.vendas, "em vendas", "venda"),
        el("p", { class: "ressalva" }, `${r.periodo} ${r.ressalva}`),
        r.imagem ? el("img", { class: "print", src: r.imagem, alt: r.descricaoDaImagem || "Imagem do resultado", loading: "lazy" }) : null));
  }));

  /* ---------- Clientes: só com autorizado: true ---------- */
  const clientes = (C.clientes || []).filter((c) => c.autorizado === true && c.nome && c.frase);
  mostrar("clientes", clientes.length ? [el("div", { class: "largura" }, el("h2", {}, el("b", {}, "Clientes")),
    ...clientes.map((c) => el("figure", { class: "cliente" },
      c.imagem ? el("img", { src: c.imagem, alt: "", width: 96, height: 96, loading: "lazy" }) : null,
      el("blockquote", {}, c.frase),
      el("figcaption", {}, c.link ? el("a", { href: c.link, rel: "noopener" }, c.nome) : c.nome, c.vende ? ", " + c.vende : ""))))] : []);

  /* ---------- Dúvidas ---------- */
  mostrar("duvidas", (C.duvidas || []).length ? [el("div", { class: "largura" }, el("h2", {}, el("b", {}, "Dúvidas")),
    el("div", { class: "perguntas" }, ...C.duvidas.map((d) => el("details", {}, el("summary", {}, d.pergunta), el("p", {}, d.resposta)))))] : []);

  /* ---------- Instagram e WhatsApp ---------- */
  const usuario = String(C.instagram || "").replace(/^@/, "").trim();
  if (usuario) { $("#insta").href = "https://www.instagram.com/" + usuario + "/"; $("#insta").textContent = "@" + usuario; }
  else $("#insta").parentNode.remove();
  if (!/^55\d{10,11}$/.test(C.whatsapp)) avisos.push("Confira o WhatsApp no conteudo.js: 55 + DDD + número, só números.");
  const linkWhats = (texto) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(texto)}`;

  /* ---------- Encontre os 5 erros ---------- */
  $("#demonstracao").hidden = C.mostrarDemonstracao !== true;
  const PONTOS = {
    topo: { nota: "Já passou. Parece loja abandonada.", depois: "Kit completo com 10 moldes" },
    preco: { nota: "Quem precisa perguntar costuma desistir.", depois: "R$ 47" },
    compra: { nota: "O produto é digital. Não acaba.", depois: "Comprar agora" },
    moldes: { nota: "A cliente queria ver e encontrou um erro.", depois: "Ver os 10 moldes" },
    whats: { nota: "Sem o 55, pode não abrir.", depois: "wa.me/5511999999999" },
  };
  const loja = $("#loja"), voz = $("#voz"), recado = $("#recado"), total = Object.keys(PONTOS).length;
  let achados = 0;

  function falar(t) { voz.textContent = ""; requestAnimationFrame(() => { voz.textContent = t; }); }
  function corrigir(caixa, p) {
    const alvo = $(".alvo", caixa);
    alvo.textContent = p.depois;
    caixa.classList.add("certo");
  }
  function achar(caixa, emLote) {
    const p = PONTOS[caixa.dataset.ponto];
    const fala = `${p.nota} Corrigido: ${p.depois}.`;
    if (caixa.dataset.achado) { if (!emLote) falar(fala); return; }
    caixa.dataset.achado = "1";
    const alvo = $(".alvo", caixa);
    const antes = ($("small", alvo) || alvo).textContent;
    caixa.classList.add("achado");
    caixa.append(el("p", { class: "nota" }, el("s", {}, antes), el("b", {}, p.nota)));
    achados++;
    $("#conta").textContent = `${achados} de ${total}`;
    recado.textContent = "";
    if (!emLote) falar(`${achados} de ${total}. ${fala}`);
    setTimeout(() => corrigir(caixa, p), semMovimento ? 0 : 1500);
    if (achados === total) setTimeout(terminar, semMovimento ? 0 : 2100);
  }
  function terminar() {
    const tinhaFoco = document.activeElement === $("#mostrar");
    $("#placar").classList.add("pronto");
    $("#mostrar").hidden = true;
    $("#final").hidden = false;
    if (tinhaFoco) $("#final").focus({ preventScroll: true });
  }
  loja.addEventListener("click", (e) => {
    const b = e.target.closest(".ponto button");
    if (b) return achar(b.parentNode);
    if (e.target.closest(".nota") || achados === total) return;
    const t = "Esse está bom. Tente outro ponto.";
    recado.textContent = t; falar(t);
  });
  $("#mostrar").addEventListener("click", () => {
    const faltam = $$(".ponto", loja).filter((c) => !c.dataset.achado);
    falar(faltam.map((c) => { const p = PONTOS[c.dataset.ponto]; return `${p.nota} Corrigido: ${p.depois}.`; }).join(" "));
    faltam.forEach((c, i) => setTimeout(() => achar(c, true), semMovimento ? 0 : i * 350));
  });

  /* ---------- Formulário ---------- */
  const form = $("#form");
  function lerPerfil(v) {
    v = v.trim().replace(/\s+/g, "");
    const link = v.match(/instagram\.com\/([^/?#]+)/i);
    const nome = (link ? link[1] : v).replace(/^@+/, "").replace(/\/+$/, "");
    return /^[a-z0-9._]{1,30}$/i.test(nome) ? nome : null;
  }
  const limpo = (v) => v.trim().replace(/\s+/g, " ");
  const REGRAS = {
    nome: (v) => limpo(v) ? "" : "Escreva o seu nome.",
    perfil: (v) => !v.trim() ? "Escreva o seu @ do Instagram." : lerPerfil(v) ? "" : "Confira o seu @. Exemplo: @seuperfil",
    produto: (v) => limpo(v) ? "" : "Escreva o que você vende.",
  };
  function conferir(nome) {
    const campo = form.elements[nome], msg = REGRAS[nome](campo.value);
    $("#e-" + nome).textContent = msg;
    if (msg) campo.setAttribute("aria-invalid", "true"); else campo.removeAttribute("aria-invalid");
    return !msg;
  }
  form.addEventListener("input", (e) => { if (e.target.hasAttribute("aria-invalid")) conferir(e.target.name); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const erros = Object.keys(REGRAS).filter((n) => !conferir(n));
    if (erros.length) return form.elements[erros[0]].focus();
    const f = form.elements;
    const produto = limpo(f.produto.value).replace(/[.!]+$/, "");
    const texto = `Olá, Eduardo! Meu nome é ${limpo(f.nome.value)}. Vendo ${produto} e meu perfil é @${lerPerfil(f.perfil.value)}. Gostaria de um diagnóstico.`;
    if (window.fbq) window.fbq("track", "Contact");
    // Na mesma aba: o navegador do Instagram costuma bloquear janelas novas
    window.location.href = linkWhats(texto);
  });

  /* ---------- Movimento: profundidade na foto e peças que entram ---------- */
  const cenario = $("#cenario");
  if (!semMovimento) {
    let x = 0, y = 0, pedido = false;
    const quadro = () => {
      pedido = false;
      cenario.style.setProperty("--x", x.toFixed(3));
      cenario.style.setProperty("--y", y.toFixed(3));
      cenario.style.setProperty("--rola", Math.min(1, Math.max(0, scrollY / 600)).toFixed(3));
    };
    const agendar = () => { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } };
    addEventListener("scroll", () => { if (scrollY < 700) agendar(); }, { passive: true });
    if (matchMedia("(hover: hover)").matches) $("#abertura").addEventListener("pointermove", (e) => {
      x = (e.clientX / innerWidth) * 2 - 1; y = (e.clientY / innerHeight) * 2 - 1; agendar();
    });
  }
  const ver = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); ver.unobserve(e.target); } }), { threshold: 0.3 });
  $$(".quadro, .cartaz").forEach((q) => ver.observe(q));

  /* ---------- Botão fixo ---------- */
  const fixo = $("#fixo"), naTela = new Set();
  const zona = new IntersectionObserver((es) => {
    es.forEach((e) => e.isIntersecting ? naTela.add(e.target) : naTela.delete(e.target));
    fixo.classList.toggle("aparece", !naTela.size);
  });
  ["#abertura", "#demonstracao", "#diagnostico", "#rodape"].forEach((s) => zona.observe($(s)));

  /* ---------- Pixel da Meta: só com ID e só depois do aceite ---------- */
  const pixel = String(C.pixelMeta || "").trim();
  if (/^\d+$/.test(pixel)) {
    const guardar = (v) => { try { localStorage.setItem("medicao", v); } catch (_) { /* navegador sem armazenamento */ } };
    const ler = () => { try { return localStorage.getItem("medicao"); } catch (_) { return null; } };
    const carregar = () => {
      const f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      window._fbq = f; f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
      document.head.append(el("script", { src: "https://connect.facebook.net/en_US/fbevents.js", async: "async" }));
      f("init", pixel); f("track", "PageView");
    };
    if (ler() === "sim") carregar();
    else if (ler() !== "nao") {
      const sim = el("button", { type: "button", class: "botao azul-b" }, "Aceitar");
      const nao = el("button", { type: "button", class: "botao contorno" }, "Recusar");
      const caixa = el("div", { class: "aceite", role: "region", "aria-label": "Aviso de medição" },
        el("p", {}, "Posso medir as visitas para melhorar meus anúncios? Os dados vão para a Meta."), el("div", {}, sim, nao));
      const fim = (v) => { guardar(v); caixa.remove(); document.body.classList.remove("com-aceite"); if (v === "sim") carregar(); };
      sim.onclick = () => fim("sim"); nao.onclick = () => fim("nao");
      document.body.classList.add("com-aceite"); document.body.append(caixa);
    }
  }

  /* ---------- Avisos para o Eduardo (só no computador dele) ---------- */
  avisos.forEach((a) => console.warn("[site] " + a));
  if (avisos.length && (location.protocol === "file:" || location.hostname === "localhost")) {
    document.body.prepend(el("p", { class: "aviso-dono" }, "Aviso só para você: " + avisos.join(" ")));
  }
})();
