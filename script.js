const yearNode = document.getElementById("year");
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const revealItems = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item, index) => {
  item.style.transitionDelay = `${index * 75}ms`;
  revealObserver.observe(item);
});

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme === "light" || storedTheme === "dark") {
  root.setAttribute("data-theme", storedTheme);
}

const syncThemeLabel = () => {
  if (!themeToggle) return;
  const current = root.getAttribute("data-theme") || "dark";
  themeToggle.textContent = current === "dark" ? "Dark" : "Light";
};

if (themeToggle) {
  syncThemeLabel();
  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
    syncThemeLabel();
  });
}

const roles = [
  "MERN Stack Developer",
  "Frontend Developer",
  "UI Full Stack Developer",
];

const typedRole = document.getElementById("typedRole");
if (typedRole) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const word = roles[roleIndex];

    if (!deleting) {
      charIndex += 1;
      typedRole.textContent = word.slice(0, charIndex);
      if (charIndex === word.length) {
        deleting = true;
        setTimeout(tick, 1100);
        return;
      }
    } else {
      charIndex -= 1;
      typedRole.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    const speed = deleting ? 40 : 90;
    setTimeout(tick, speed);
  };

  tick();
}

const tabButtons = document.querySelectorAll(".tab-btn");
const skillItems = document.querySelectorAll(".skill-grid li");

const filterSkills = (tab) => {
  skillItems.forEach((item) => {
    const skillType = item.getAttribute("data-skill");
    const shouldShow = tab === "all" || tab === skillType;
    item.classList.toggle("hide", !shouldShow);
  });
};

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    filterSkills(button.dataset.tab || "all");
  });
});
