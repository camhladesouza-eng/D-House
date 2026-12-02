// ==========================================
// D'HOUSE MÓVEIS & PLANEJADOS
// Funcionalidades do site
// ==========================================

// Menu mobile
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("active");
    menuButton.classList.toggle("active");
  });
}

// Fechar menu ao clicar em um link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation?.classList.remove("active");
    menuButton?.classList.remove("active");
  });
});

// Cabeçalho com efeito ao rolar a página
const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  if (header) {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
});

// Ano automático no rodapé
const yearElement = document.querySelector("#current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Animação de entrada das seções
const animatedElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  animatedElements.forEach((element) => observer.observe(element));
} else {
  animatedElements.forEach((element) => element.classList.add("visible"));
}

// WhatsApp
// Substitua pelo número oficial da empresa.
// Use DDI + DDD + número, somente números.
// Exemplo de formato: 5538999999999
const WHATSAPP_NUMBER = "SEU_WHATSAPP_AQUI";

document.querySelectorAll("[data-whatsapp]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();

    if (!/^\d{12,13}$/.test(WHATSAPP_NUMBER)) {
      alert("Configure o número oficial do WhatsApp no arquivo script.js.");
      return;
    }

    const message = encodeURIComponent(
      "Olá! Conheci a D'HOUSE pelo site e gostaria de solicitar um atendimento."
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
});

// Formulário de contato
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.querySelector('[name="name"]')?.value.trim();
    const phone = contactForm.querySelector('[name="phone"]')?.value.trim();
    const subject = contactForm.querySelector('[name="subject"]')?.value.trim();

    if (!name || !phone) {
      alert("Preencha seu nome e telefone.");
      return;
    }

    if (!/^\d{12,13}$/.test(WHATSAPP_NUMBER)) {
      alert("Configure o WhatsApp oficial da empresa no script.js.");
      return;
    }

    const message = encodeURIComponent(
      `Olá! Meu nome é ${name}.\nTelefone: ${phone}\nInteresse: ${subject || "Gostaria de informações sobre os produtos da D'HOUSE."}`
    );

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  });
}
