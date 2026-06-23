const skills = [
  "Python",
  "Machine Learning",
  "Data Structures & Algorithms",
  "JavaScript",
  "Node.js",
  "Express.js",
  "Prompt Engineering",
  "Gemini API",
  "NLP"
];

const typingText = document.querySelector("#typingText");
const cursorDelay = 95;
let skillIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = skills[skillIndex];
  typingText.textContent = current.slice(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex += 1;
    setTimeout(typeLoop, cursorDelay);
    return;
  }

  if (!deleting && charIndex === current.length) {
    deleting = true;
    setTimeout(typeLoop, 1200);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(typeLoop, 45);
    return;
  }

  deleting = false;
  skillIndex = (skillIndex + 1) % skills.length;
  setTimeout(typeLoop, 260);
}

typeLoop();

const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-links");

function updateScrollState() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progressWidth = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  progress.style.width = `${progressWidth}%`;
  header.classList.toggle("scrolled", window.scrollY > 12);
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });

sections.forEach((section) => navObserver.observe(section));

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = encodeURIComponent(data.get("name").trim());
  const email = encodeURIComponent(data.get("email").trim());
  const message = encodeURIComponent(data.get("message").trim());
  const subject = `Portfolio message from ${name}`;
  const body = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;

  window.location.href = `mailto:rahuldas1259466072@gmail.com?subject=${subject}&body=${body}`;
  formStatus.textContent = "Opening your email app with the message ready to send.";
  contactForm.reset();
});

document.querySelector("#year").textContent = new Date().getFullYear();
