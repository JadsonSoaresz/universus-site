/* univerSUS — comportamento da interface (sem dependências) */

/**
 * Destino das solicitações de demonstração (URL HTTPS de um CRM/webhook que
 * aceite POST JSON). Enquanto vazio, o formulário fica desabilitado e exibe o aviso
 * de indisponibilidade; nenhum dado é transmitido.
 */
const ENDPOINT_CONTATO = "";

(function () {
  "use strict";

  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ponteiroFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* Ano dos direitos */
  document.querySelectorAll("[data-ano]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* Entrada do título do hero */
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("carregado")));

  /* Animações SVG (SMIL) param quando o usuário prefere menos movimento */
  if (reduzir) document.querySelectorAll("svg").forEach((s) => s.pauseAnimations && s.pauseAnimations());

  /* ---------- revelação ao rolar ---------- */
  const revelaveis = document.querySelectorAll("[data-revelar], .fluxo__etapas li");
  const marcar = (el) => {
    el.classList.add("visivel");
    el.addEventListener("transitionend", () => el.classList.add("revelado"), { once: true });
  };
  if (reduzir || !("IntersectionObserver" in window)) {
    revelaveis.forEach(marcar);
  } else {
    const obs = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            marcar(e.target);
            obs.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    revelaveis.forEach((el) => obs.observe(el));
  }

  /* ---------- progresso de leitura e cabeçalho ---------- */
  const barra = document.querySelector("[data-progresso]");
  const cab = document.querySelector("[data-cabecalho]");
  let pedido = false;
  const aoRolar = () => {
    pedido = false;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    if (barra) barra.style.setProperty("--p", max > 0 ? (h.scrollTop / max).toFixed(4) : 0);
    if (cab) cab.classList.toggle("rolado", h.scrollTop > 12);
  };
  window.addEventListener("scroll", () => {
    if (!pedido) {
      pedido = true;
      requestAnimationFrame(aoRolar);
    }
  }, { passive: true });
  aoRolar();

  /* ---------- holofote, paralaxe e inclinação (somente mouse) ---------- */
  if (ponteiroFino && !reduzir) {
    document.querySelectorAll("[data-holofote]").forEach((sec) => {
      sec.addEventListener("pointermove", (e) => {
        const r = sec.getBoundingClientRect();
        sec.style.setProperty("--mx", `${e.clientX - r.left}px`);
        sec.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });

    const mapa = document.querySelector("[data-mapa]");
    const hero = document.querySelector(".hero");
    if (mapa && hero) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        mapa.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        mapa.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
      hero.addEventListener("pointerleave", () => {
        mapa.style.setProperty("--px", 0);
        mapa.style.setProperty("--py", 0);
      });
    }

    document.querySelectorAll("[data-inclinar]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", `${(x * 8).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(-y * 8).toFixed(2)}deg`);
      });
      el.addEventListener("pointerleave", () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* ---------- menu móvel ---------- */
  const alternar = document.querySelector(".nav__alternar");
  const menu = document.getElementById("menu-movel");
  if (alternar && menu) {
    const fechar = (devolverFoco) => {
      alternar.setAttribute("aria-expanded", "false");
      menu.hidden = true;
      if (devolverFoco) alternar.focus();
    };
    alternar.addEventListener("click", () => {
      const aberto = alternar.getAttribute("aria-expanded") === "true";
      alternar.setAttribute("aria-expanded", String(!aberto));
      menu.hidden = aberto;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) fechar(true);
    });
    window.matchMedia("(min-width: 961px)").addEventListener("change", (m) => m.matches && fechar(false));
  }

  /* ---------- ecossistema ---------- */
  document.querySelectorAll("[data-ecossistema]").forEach((eco) => {
    const botoes = [...eco.querySelectorAll("[data-dimensao]")];
    const raios = eco.querySelectorAll("[data-raio]");
    const retorno = eco.querySelector("[data-retorno]");
    const painel = eco.querySelector("[data-painel]");
    const rotulo = eco.querySelector("[data-painel-rotulo]");
    const titulo = eco.querySelector("[data-painel-titulo]");
    const texto = eco.querySelector("[data-painel-texto]");

    const mostrar = (btn) => {
      const idx = btn ? botoes.indexOf(btn) : -1;
      botoes.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      raios.forEach((r, i) => r.classList.toggle("ativo", i === idx));
      retorno.setAttribute("aria-pressed", String(!btn));
      const fonte = btn || retorno;
      const aplicar = () => {
        rotulo.textContent = btn ? painel.dataset.rotuloSelecionada : painel.dataset.rotuloGeral;
        titulo.textContent = fonte.dataset.titulo;
        texto.textContent = fonte.dataset.texto;
        painel.classList.remove("trocando");
      };
      if (reduzir) aplicar();
      else {
        painel.classList.add("trocando");
        setTimeout(aplicar, 180);
      }
      // Em telas estreitas, garante que o painel fique visível abaixo do cabeçalho fixo.
      if (btn && window.matchMedia("(max-width: 900px)").matches) {
        const r = painel.getBoundingClientRect();
        if (r.top < 90 || r.bottom > window.innerHeight) painel.scrollIntoView({ block: "nearest", behavior: reduzir ? "auto" : "smooth" });
      }
    };
    botoes.forEach((b) =>
      b.addEventListener("click", () => mostrar(b.getAttribute("aria-pressed") === "true" ? null : b)),
    );
    retorno.addEventListener("click", () => mostrar(null));
  });

  /* ---------- explorador de soluções (abas) ---------- */
  document.querySelectorAll("[data-abas]").forEach((grupo) => {
    const abas = [...grupo.querySelectorAll('[role="tab"]')];
    const selecionar = (aba, focar) => {
      abas.forEach((a) => {
        const sel = a === aba;
        a.setAttribute("aria-selected", String(sel));
        a.tabIndex = sel ? 0 : -1;
        const p = document.getElementById(a.getAttribute("aria-controls"));
        if (sel) p.removeAttribute("data-oculto");
        else p.setAttribute("data-oculto", "");
      });
      if (focar) aba.focus();
    };
    abas.forEach((a, i) => {
      a.addEventListener("click", () => selecionar(a, false));
      a.addEventListener("keydown", (e) => {
        const mapaTeclas = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        if (e.key in mapaTeclas) {
          e.preventDefault();
          selecionar(abas[(i + mapaTeclas[e.key] + abas.length) % abas.length], true);
        } else if (e.key === "Home") {
          e.preventDefault();
          selecionar(abas[0], true);
        } else if (e.key === "End") {
          e.preventDefault();
          selecionar(abas[abas.length - 1], true);
        }
      });
    });
  });

  /* ---------- ciclo de valor: destaque que percorre as etapas (decorativo) ---------- */
  if (!reduzir && "IntersectionObserver" in window) {
    document.querySelectorAll("[data-fluxo]").forEach((fluxo) => {
      const etapas = fluxo.querySelectorAll(".fluxo__etapas li");
      let atual = -1;
      let timer = null;
      const passo = () => {
        etapas.forEach((e) => e.classList.remove("ativo"));
        atual = (atual + 1) % etapas.length;
        etapas[atual].classList.add("ativo");
      };
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !timer) {
          setTimeout(passo, 900);
          timer = setInterval(passo, 1700);
        } else if (!e.isIntersecting && timer) {
          clearInterval(timer);
          timer = null;
        }
      }, { threshold: 0.3 }).observe(fluxo);
    });
  }

  /* ---------- seletor de segmentos ---------- */
  const seletor = document.querySelector("[data-seletor-segmento]");
  if (seletor) {
    const vazio = document.querySelector("[data-seg-vazio]");
    const paineis = document.querySelectorAll("[data-seg]");
    const chips = document.querySelectorAll("[data-chip]");
    const atualizar = () => {
      const v = seletor.value;
      vazio.hidden = !!v;
      paineis.forEach((p) => (p.hidden = p.dataset.seg !== v));
      chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.chip === v)));
    };
    seletor.addEventListener("change", atualizar);
    chips.forEach((c) =>
      c.addEventListener("click", () => {
        seletor.value = c.getAttribute("aria-pressed") === "true" ? "" : c.dataset.chip;
        atualizar();
      }),
    );
    const inicial = new URLSearchParams(location.search).get("segmento");
    if (inicial && [...seletor.options].some((o) => o.value === inicial)) seletor.value = inicial;
    atualizar();
  }

  /* ---------- formulário de demonstração ---------- */
  const form = document.querySelector("[data-formulario]");
  if (!form) return;

  const $ = (sel) => form.querySelector(sel);
  const envioDisponivel = /^https:\/\//i.test(ENDPOINT_CONTATO);
  // Sem canal configurado: aviso visível e campos desabilitados (estado padrão do HTML).
  // Com canal: retira o aviso, habilita os campos e publica as etapas do atendimento.
  if (envioDisponivel) {
    $("[data-indisponivel]").hidden = true;
    $("[data-campos]").disabled = false;
    const etapas = document.querySelector("[data-etapas]");
    if (etapas) etapas.hidden = false;
  }

  // Pré-seleção por URL (?segmento=, ?interesse=) — somente valores válidos, sempre editáveis.
  const params = new URLSearchParams(location.search);
  ["segmento", "interesse"].forEach((nome) => {
    const v = params.get(nome);
    const campo = form.elements[nome];
    if (v && campo && [...campo.options].some((o) => o.value === v)) campo.value = v;
  });

  // Contador da mensagem
  const msg = form.elements.mensagem;
  const contador = $("[data-contador]");
  msg.addEventListener("input", () => (contador.textContent = msg.value.length.toLocaleString("pt-BR")));

  const ROTULOS = {
    nome: "Nome completo",
    cargo: "Cargo ou função",
    instituicao: "Nome da instituição",
    email: "E-mail profissional",
    telefone: "Telefone ou WhatsApp",
    segmento: "Tipo de instituição",
    municipio: "Município da instituição",
    uf: "UF da instituição",
    mensagem: "Mensagem",
    ciencia: "Ciência",
  };
  const ORDEM = ["nome", "cargo", "instituicao", "email", "telefone", "segmento", "municipio", "uf", "interesse", "mensagem", "ciencia"];
  const limpar = (s) => s.normalize("NFC").replace(/\s+/g, " ").trim();

  function validar() {
    const erros = {};
    const val = (n) => limpar(form.elements[n].value);
    const VAZIO = "Preencha este campo para continuar.";
    // A obrigatoriedade segue o atributo required do HTML (rótulo e validação coincidem).
    const obrig = (n) => form.elements[n].required;
    ["nome", "cargo", "instituicao", "municipio"].forEach((n) => {
      if (obrig(n) && val(n).length < 2) erros[n] = VAZIO;
    });
    const email = val("email");
    if (!email) erros.email = VAZIO;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) erros.email = "Informe um endereço de e-mail válido.";
    const tel = val("telefone");
    const digitos = tel.replace(/\D/g, "");
    if (!tel) { if (obrig("telefone")) erros.telefone = VAZIO; }
    else if (digitos.length < 10 || digitos.length > 13) erros.telefone = "Informe um telefone válido com DDD.";
    if (!form.elements.segmento.value) erros.segmento = "Selecione o tipo de instituição.";
    if (obrig("uf") && !form.elements.uf.value) erros.uf = VAZIO;
    if (form.elements.mensagem.value.length > 1500) erros.mensagem = "A mensagem pode ter até 1.500 caracteres.";
    if (!form.elements.ciencia.checked) erros.ciencia = "Leia a Política de Privacidade e confirme a ciência antes de enviar.";
    return erros;
  }

  function mostrarErros(erros, focar = true) {
    form.querySelectorAll(".erro").forEach((e) => e.remove());
    ORDEM.forEach((n) => {
      const campo = form.elements[n];
      if (!campo) return;
      const idErro = `${campo.id}-erro`;
      const descr = (campo.getAttribute("aria-describedby") || "").split(" ").filter((x) => x && x !== idErro);
      if (erros[n]) {
        campo.setAttribute("aria-invalid", "true");
        const p = document.createElement("p");
        p.className = "erro";
        p.id = idErro;
        p.textContent = erros[n];
        campo.parentElement.appendChild(p);
        descr.push(idErro);
      } else {
        campo.removeAttribute("aria-invalid");
      }
      if (descr.length) campo.setAttribute("aria-describedby", descr.join(" "));
      else campo.removeAttribute("aria-describedby");
    });

    const resumo = $("[data-resumo]");
    const lista = $("[data-resumo-lista]");
    const chaves = ORDEM.filter((n) => erros[n]);
    lista.innerHTML = "";
    if (!chaves.length) {
      resumo.hidden = true;
      return;
    }
    chaves.forEach((n) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${form.elements[n].id}`;
      a.textContent = `${ROTULOS[n]}: ${erros[n]}`;
      a.addEventListener("click", (e) => {
        e.preventDefault();
        form.elements[n].focus();
      });
      li.appendChild(a);
      lista.appendChild(li);
    });
    resumo.hidden = false;
    if (focar) resumo.focus();
  }

  // Revalida o campo ao sair dele, depois da primeira tentativa de envio.
  let tentou = false;
  form.addEventListener("change", () => tentou && mostrarErrosSilencioso());
  function mostrarErrosSilencioso() {
    mostrarErros(validar(), false);
  }

  const status = $("[data-status]");
  const botaoEnviar = $("[data-enviar]");
  let requestId = null;
  let enviando = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (enviando) return;
    tentou = true;
    status.textContent = "";
    status.classList.remove("status--erro");

    const erros = validar();
    mostrarErros(erros);
    if (Object.keys(erros).length) return;

    if (form.elements.website.value) return; // anti-robô

    if (!envioDisponivel) {
      status.textContent = "O envio de solicitações está temporariamente indisponível.";
      status.focus();
      return;
    }

    const dados = {};
    ORDEM.forEach((n) => {
      const c = form.elements[n];
      dados[n] = c.type === "checkbox" ? c.checked : n === "mensagem" ? c.value.trim() : limpar(c.value);
    });
    requestId = requestId || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));

    enviando = true;
    botaoEnviar.setAttribute("aria-busy", "true");
    botaoEnviar.firstElementChild.textContent = "Enviando sua solicitação…";
    try {
      const resp = await fetch(ENDPOINT_CONTATO, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": requestId },
        body: JSON.stringify({ tipo: "solicitacao-demonstracao", origem: "site-universus", requestId, dados }),
      });
      if (!resp.ok) throw new Error(String(resp.status));
      form.hidden = true;
      const sucesso = document.querySelector("[data-sucesso]");
      sucesso.hidden = false;
      sucesso.querySelector("h3").focus();
    } catch {
      status.classList.add("status--erro");
      status.textContent = "Não foi possível enviar sua solicitação. Tente novamente mais tarde.";
      status.focus();
    } finally {
      enviando = false;
      botaoEnviar.removeAttribute("aria-busy");
      botaoEnviar.firstElementChild.textContent = "Enviar solicitação";
    }
  });
})();
