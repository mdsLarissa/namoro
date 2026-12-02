/* =========================================================
   EDITE AQUI: seus momentos, fotos e legendas
   ========================================================= */
const momentos = [
  // ---------- pré ----------
  { ano: "Os Primórdios, beem no comecinho" },
  { data: "Algum dia/2022", foto: "fotos/foto 1.jpeg", legenda: "Mal sabiam que iam virar it couple" },
  { data: "Outro dia/2022", foto: "fotos/foto 2.jpeg", legenda: "A primeira vez que você disse 'casal', me iludi forte" },
  { data: "Um pouco mais pra frente/2022", foto: "fotos/foto 4.jpeg", legenda: "O primeiro te amo registrado (pq na vdd o primeiro foi meu)" },
  { data: "????/2022", foto: "fotos/foto 5.jpeg", legenda: "E a primeira musiquinha que você me dedicou, até onde vai a minha memória" },
  { data: "Na época que ninguém podia se falar", foto: "fotos/foto 6.jpeg", legenda: "Fall Guys e Fortnite construiram esse relacionamento" },

  // ---------- ANO 1 ----------
  { ano: "1º Ano" },
  { data: "Entre Janeiro e Etapa", foto: "fotos/foto 7.jpeg", legenda: "Quando o auge do amor era deitar uma na outra no fundo da sala." },
  { data: "Entre etapa e 2024", foto: "fotos/foto 8.jpeg", legenda: "A primeira versão da nossa casinha, antes da gente saber se existiria um dia." },
  { data: "21/12/2023", foto: "fotos/foto 9.jpeg", legenda: "Nosso primeiro aninho :D" },

  // ---------- ANO 2 ----------
  { ano: "2º Ano" },
  { data: "26/01/2024", foto: "fotos/foto 11.jpeg", legenda: "A primeira de muitas namoradas do seu pai que a gente aguentou." },
  { data: "26/02/2024", foto: "fotos/pinguim.jpeg", legenda: "Tiqtiqtchuai de aniversário." },

  // ---------- ANO 3 ----------
  { ano: "3º Ano" },
  { data: "29/03/2025", foto: "fotos/foto 12.jpeg", legenda: "Primeiro festival como casal, e você me usando de barranco." },
  { data: "14/09/2025", foto: "fotos/foto 13.jpeg", legenda: "O dia que a gente voltou real oficial :D" },
  { data: "12/10/2025", foto: "fotos/foto 10.jpeg", legenda: "Dormindo, porque ou a gente ta dormindo, ou comendo (apesar de eu não ter uma foto nossa comendo)" },
  { data: "31/10/2025", foto: "fotos/foto 14.jpeg", legenda: "Quase caí na mão por você, mas virou uma história incrível" },

  // ---------- ANO 4 ----------
  { ano: "4º Ano" },
  { data: "????/2026", foto: "fotos/foto 15.jpeg", legenda: "Uma das 1082 mil vezes no Anália, mas completamente diferentes do começo." },
  { data: "19/09/2025", foto: "fotos/foto 16.jpeg", legenda: "Peladas em Santos." },
  { data: "13/11/2025", foto: "fotos/foto 18.jpeg", legenda: "Licenssa, posso ficar na grade pufavor" },
  { data: "E hoje...", foto: "fotos/foto 19.jpeg", legenda: "Pra quem não tinha dinheiro pra comer, andar de uber pra onde quiser é um levante" },
];

const FOTO_FINAL = "fotos/final.jpg";
const mensagemFinal = "Diferentes, porém iguais. Passamos por várias casas, vários empregos e várias pessoas, mas continuamos sendo o lar e descanso uma da outra. Que no próximo ano tudo que a gente deseja se realize e que a gente comemore 5 anos na nossa casinha.<br><br>Te amo, mo. ♥";

const ROLAGEM_AUTOMATICA = false; // true = o site volta a rolar sozinho
const VELOCIDADE_AUTO = 95;       // pixels por segundo (só vale se a automática estiver ligada)
const PAUSA_APOS_MEXER = 350;     // ms que a automática espera depois que você mexe
const VELOCIDADE_DIGITACAO = 60;  // ms por letra

/* =========================================================
   ELEMENTOS
   ========================================================= */
const musica = document.getElementById("musica");
const intro = document.getElementById("intro");
const timeline = document.getElementById("timeline");
const btnSom = document.getElementById("btn-som");
const btnAuto = document.getElementById("btn-auto");
const textoFinal = document.getElementById("texto-final");

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/* =========================================================
   CORAÇÕES NA INTRODUÇÃO (rastro do mouse / toque no celular)
   ========================================================= */
let introAtiva = true;
let ultimoX = 0;
let ultimoY = 0;

const CORES_CORACAO = ["#ff4d6d", "#ff758f", "#ff8fa3", "#e5383b", "#ffb3c1"];

function criarCoracao(x, y) {
  const c = document.createElement("span");
  c.className = "coracao";
  c.textContent = "♥";
  c.style.left = x + "px";
  c.style.top = y + "px";
  c.style.color = CORES_CORACAO[Math.floor(Math.random() * CORES_CORACAO.length)];
  c.style.setProperty("--s", 12 + Math.random() * 16 + "px");
  c.style.setProperty("--dx", Math.random() * 60 - 30 + "px");
  c.style.setProperty("--dy", 50 + Math.random() * 70 + "px");
  c.style.setProperty("--d", 1.1 + Math.random() * 0.9 + "s");
  c.style.setProperty("--r", Math.random() * 40 - 20 + "deg");
  document.body.appendChild(c);
  c.addEventListener("animationend", () => c.remove());
}

// rastro: um coração a cada ~26px de movimento
window.addEventListener("pointermove", (e) => {
  if (!introAtiva) return;
  if (Math.hypot(e.clientX - ultimoX, e.clientY - ultimoY) < 26) return;
  ultimoX = e.clientX;
  ultimoY = e.clientY;
  criarCoracao(e.clientX, e.clientY);
});

// clique ou toque: um grupo de corações
window.addEventListener("pointerdown", (e) => {
  if (!introAtiva) return;
  ultimoX = e.clientX;
  ultimoY = e.clientY;
  for (let i = 0; i < 6; i++) {
    criarCoracao(e.clientX + (Math.random() * 28 - 14), e.clientY + (Math.random() * 28 - 14));
  }
});

/* =========================================================
   TELAS DA INTRODUÇÃO
   ========================================================= */
function mostrarTela(id) {
  document.querySelectorAll(".tela").forEach((t) => t.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativa");
}

document.getElementById("sim1").addEventListener("click", () => {
  musica.volume = 0.6;
  musica.play().catch(() => {});
  mostrarTela("tela2");
});

document.getElementById("sim2").addEventListener("click", async () => {
  mostrarTela("tela3");
  await sleep(700);

  textoFinal.textContent = "Aaah bom....";
  textoFinal.classList.add("visivel");
  await sleep(2200);
  textoFinal.classList.remove("visivel");
  await sleep(1200);

  textoFinal.textContent = "Sendo assim, feliz 4 anos pra nós, mo!";
  textoFinal.classList.add("visivel");
  await sleep(3500);
  textoFinal.classList.remove("visivel");
  await sleep(1200);

  iniciarTimeline();
});

/* =========================================================
   BOTÃO "NÃO" FUGITIVO
   ========================================================= */
function fugir(btn) {
  if (!btn.dataset.fugiu) {
    const r = btn.getBoundingClientRect();
    const espaco = document.createElement("span");
    espaco.style.width = r.width + "px";
    espaco.style.height = r.height + "px";
    espaco.style.display = "inline-block";
    btn.parentNode.insertBefore(espaco, btn);

    btn.style.position = "fixed";
    btn.style.left = r.left + "px";
    btn.style.top = r.top + "px";
    btn.dataset.fugiu = "1";
    btn.getBoundingClientRect();
  }

  const margem = 20;
  const w = btn.offsetWidth;
  const h = btn.offsetHeight;
  const atualX = parseFloat(btn.style.left);
  const atualY = parseFloat(btn.style.top);

  let x, y, tentativas = 0;
  do {
    x = margem + Math.random() * (window.innerWidth - w - margem * 2);
    y = margem + Math.random() * (window.innerHeight - h - margem * 2);
    tentativas++;
  } while (Math.hypot(x - atualX, y - atualY) < 150 && tentativas < 20);

  btn.style.left = x + "px";
  btn.style.top = y + "px";
}

document.querySelectorAll(".fugitivo").forEach((btn) => {
  btn.addEventListener("mouseenter", () => fugir(btn));
  btn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    fugir(btn);
  }, { passive: false });
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    fugir(btn);
  });
});

/* =========================================================
   LINHA DO TEMPO
   ========================================================= */
let corpo, linha;

function construirTimeline() {
  corpo = document.createElement("div");
  corpo.className = "corpo";
  corpo.innerHTML = `<div class="linha-central"></div>`;
  linha = corpo.firstElementChild;

  let lado = 0; // alterna esquerda / direita

  momentos.forEach((m) => {
    if (m.ano) {
      const h = document.createElement("h2");
      h.className = "ano reveal";
      h.innerHTML = `<span></span>`;
      h.firstElementChild.textContent = m.ano;
      corpo.appendChild(h);
      return;
    }

    const item = document.createElement("article");
    item.className = "item reveal " + (lado % 2 === 0 ? "esq" : "dir");
    lado++;
    item.innerHTML = `
      <div class="tick"></div>
      <div class="bloco">
        <img alt="" loading="lazy">
        <span class="data"></span>
        <p class="legenda"></p>
      </div>`;

    // aviso no Console (F12) se alguma foto não carregar
    const img = item.querySelector("img");
    img.onerror = () => console.warn("Foto não encontrada:", m.foto);
    img.src = encodeURI(m.foto);

    item.querySelector(".data").textContent = m.data || "";
    item.querySelector(".legenda").dataset.texto = m.legenda || "";
    corpo.appendChild(item);
  });

  timeline.appendChild(corpo);

  // cena final: foto com degradê da cor do site
  const fim = document.createElement("section");
  fim.className = "cena-final";
  fim.innerHTML = `
    <img class="final-img" alt="">
    <div class="final-degrade"></div>
    <div class="final-vinheta"></div>
    <p class="final-texto reveal">${mensagemFinal}</p>`;
  const imgFinal = fim.querySelector(".final-img");
  imgFinal.onerror = () => console.warn("Foto não encontrada:", FOTO_FINAL);
  imgFinal.src = encodeURI(FOTO_FINAL);
  timeline.appendChild(fim);
}

async function digitar(el) {
  const texto = el.dataset.texto || "";
  el.classList.add("digitando");
  for (let i = 0; i < texto.length; i++) {
    el.textContent += texto[i];
    await sleep(VELOCIDADE_DIGITACAO);
  }
  el.classList.remove("digitando");
}

function observarElementos() {
  const obs = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const el = entrada.target;
        el.classList.add("visivel");

        const legenda = el.querySelector(".legenda");
        if (legenda && !legenda.dataset.digitado) {
          legenda.dataset.digitado = "1";
          setTimeout(() => digitar(legenda), 350);
        }
        obs.unobserve(el);
      });
    },
    { threshold: 0.3, rootMargin: "0px 0px -8% 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
}

/* ---------- linha central desenhada conforme a rolagem ---------- */
function atualizarVisual() {
  if (!corpo) return;
  const vh = window.innerHeight;
  const p = clamp((window.scrollY + vh * 0.7 - corpo.offsetTop) / corpo.offsetHeight);
  linha.style.transform = `scaleY(${p})`;
}

window.addEventListener("scroll", atualizarVisual, { passive: true });
window.addEventListener("resize", atualizarVisual);

/* ---------- rolagem automática (opcional, soma com a rolagem manual) ---------- */
let auto = true;
let acumulado = 0;
let ultimo = 0;
let pausadoAte = 0;
let tocando = false;

function pausarTemporariamente() {
  pausadoAte = performance.now() + PAUSA_APOS_MEXER;
}

function passo(t) {
  const dt = Math.min((t - ultimo) / 1000, 0.1);
  ultimo = t;

  if (auto && !tocando && t > pausadoAte) {
    acumulado += VELOCIDADE_AUTO * dt;
    const inteiro = Math.floor(acumulado);
    if (inteiro >= 1) {
      window.scrollBy(0, inteiro);
      acumulado -= inteiro;
    }
  }

  requestAnimationFrame(passo);
}

function ligarRolagemAutomatica() {
  ["wheel", "keydown"].forEach((ev) =>
    window.addEventListener(ev, pausarTemporariamente, { passive: true })
  );
  window.addEventListener("touchstart", () => { tocando = true; }, { passive: true });
  ["touchend", "touchcancel"].forEach((ev) =>
    window.addEventListener(ev, () => {
      tocando = false;
      pausarTemporariamente();
    }, { passive: true })
  );

  btnAuto.addEventListener("click", () => {
    auto = !auto;
    btnAuto.textContent = auto ? "⏸" : "▶";
    btnAuto.classList.toggle("mudo", !auto);
  });

  btnAuto.classList.remove("escondido");
  pausadoAte = performance.now() + 1500;
  ultimo = performance.now();
  requestAnimationFrame(passo);
}

/* ---------- início da linha do tempo ---------- */
function iniciarTimeline() {
  introAtiva = false; // para os corações

  construirTimeline();
  timeline.classList.remove("escondido");
  btnSom.classList.remove("escondido");
  window.scrollTo(0, 0);

  intro.classList.add("some");
  document.body.classList.remove("travado");
  setTimeout(() => intro.remove(), 1200);

  observarElementos();
  atualizarVisual();

  if (ROLAGEM_AUTOMATICA) ligarRolagemAutomatica();
}

/* =========================================================
   BOTÃO DE SOM
   ========================================================= */
btnSom.addEventListener("click", () => {
  if (musica.paused) {
    musica.play();
    btnSom.classList.remove("mudo");
  } else {
    musica.pause();
    btnSom.classList.add("mudo");
  }
});