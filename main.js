// ===== Configuração (edite aqui) =====
const WHATSAPP_NUMBER = "5541987591078"; // +55 41 98759-1078
const MESSAGES = {
  hero:  "Oi Cristiano! Vi seu site e quero começar a treinar com você. 💪",
  steps: "Oi Cristiano! Quero dar o primeiro passo. Como funciona o acompanhamento?",
  final: "Oi Cristiano! Vim pelo site e quero montar meu plano de treino.",
  float: "Oi Cristiano! Vim pelo site e quero saber mais sobre o acompanhamento.",
};

// Links do WhatsApp com mensagem pronta
document.querySelectorAll(".js-wa").forEach((el) => {
  const text = MESSAGES[el.dataset.msg] || MESSAGES.float;
  el.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  el.target = "_blank";
  el.rel = "noopener";
});

// Fotos: se assets/hero.jpg / about.jpg existirem, esconde o placeholder
[["hero-photo", "assets/hero.jpg"], ["about-photo", "assets/about.jpg"]].forEach(([cls, src]) => {
  const box = document.querySelector("." + cls);
  if (!box) return;
  const img = new Image();
  img.onload = () => box.classList.add("has-photo");
  img.src = src;
});

// Topbar com fundo ao rolar + botão flutuante aparece depois do hero
const topbar = document.querySelector(".topbar");
const float = document.querySelector(".wa-float");
const onScroll = () => {
  const y = window.scrollY;
  topbar.classList.toggle("is-scrolled", y > 20);
  float.classList.toggle("is-visible", y > window.innerHeight * 0.6);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Animação de entrada
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
} else {
  document.documentElement.classList.add("no-js");
}

document.getElementById("year").textContent = new Date().getFullYear();
