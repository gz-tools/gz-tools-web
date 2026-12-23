// Lo que hace que la web parezca viva: los ojos siguen al puntero y los pájaros y el huevo contestan.
const calma = matchMedia("(prefers-reduced-motion: reduce)");
const pupilas = [...document.querySelectorAll(".pupila")].map((g) => ({ g, x: +g.dataset.x, y: +g.dataset.y, r: +g.dataset.r }));

// Las animaciones que no se ven, se paran.
const visibles = new Set();
const ojeador = new IntersectionObserver((es) => {
  for (const e of es) {
    e.target.classList.toggle("fuera", !e.isIntersecting);
    e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target);
  }
}, { rootMargin: "80px" });
document.querySelectorAll(".vivo").forEach((n) => ojeador.observe(n));

let punto = null, pedido = 0;
function mira() {
  pedido = 0;
  for (const { g, x, y, r } of pupilas) {
    const vivo = g.closest(".vivo");
    if (vivo && !visibles.has(vivo)) continue;
    // Del puntero a las coordenadas del dibujo, tenga los giros y volteos que tenga.
    const m = g.parentNode.getScreenCTM();
    if (!m || !m.a && !m.b) continue;
    const p = new DOMPoint(punto.x, punto.y).matrixTransform(m.inverse());
    const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160) * r / d;
    g.setAttribute("transform", `translate(${(dx * k).toFixed(1)} ${(dy * k).toFixed(1)})`);
  }
}
addEventListener("pointermove", (e) => {
  punto = { x: e.clientX, y: e.clientY };
  pedido ||= requestAnimationFrame(mira);
}, { passive: true });

function plumas(boton, colores) {
  if (calma.matches || document.getElementsByClassName("plumita").length > 6) return; // tocando muy rápido no se amontonan
  const c = boton.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const p = document.createElement("i");
    p.className = "plumita";
    p.style.background = colores[i % colores.length];
    p.style.left = `${c.left + scrollX + c.width / 2}px`;
    p.style.top = `${c.top + scrollY + c.height / 2}px`;
    document.body.append(p);
    const dx = (i - 2.5) * 38 + Math.random() * 24, giro = Math.random() * 360;
    p.animate([
      { transform: `translate(-50%,-50%) rotate(${giro}deg) scale(.4)`, opacity: 1, easing: "cubic-bezier(.1,.8,.4,1)" },
      { transform: `translate(${dx}px,${-50 - Math.random() * 50}px) rotate(${giro + 90}deg) scale(1)`, opacity: 1, offset: 0.3, easing: "ease-in-out" },
      { transform: `translate(${dx * 0.6}px,40px) rotate(${giro + 20}deg) scale(1)`, opacity: 1, offset: 0.7, easing: "ease-in-out" },
      { transform: `translate(${dx * 1.1}px,120px) rotate(${giro + 130}deg) scale(1)`, opacity: 0 },
    ], { duration: 1700 }).finished.finally(() => p.remove());
  }
}

document.querySelectorAll("[data-frases]").forEach((b) => {
  const dice = b.querySelector(".dice");
  const abre = +(b.dataset.abre ?? 0);
  let n = 0, t = 0;
  b.addEventListener("click", () => {
    const frases = JSON.parse(b.dataset.frases); // aquí dentro: cambian con el idioma
    // El huevo: cada toque lo raja un poco más y, desde la frase `abre`, ya está roto y no vuelve atrás.
    const paso = Math.min(n, abre);
    dice.textContent = document.getElementById("voz").textContent = frases[paso + (n - paso) % (frases.length - abre)];
    b.dataset.toque = paso;
    n++;
    b.classList.remove("habla");
    void b.offsetWidth; // reinicia el salto aunque se toque muy seguido
    b.classList.add("habla");
    clearTimeout(t);
    t = setTimeout(() => b.classList.remove("habla"), 2200);
    if (b.dataset.plumas && paso === abre) plumas(b, b.dataset.plumas.split(","));
  });
});
