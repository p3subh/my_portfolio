(() => {
  const ROLES = [
    "Data Scientist",
    "MERN Stack Developer",
    "Software Engineer",
  ];

  const TYPING_MS = 75;
  const DELETE_MS = 50;
  const PAUSE_MS = 1500;

  function findHeroRoleHeading() {
    const top = document.getElementById("top");
    if (!top) {
      return null;
    }
    const h2 = top.querySelector("h2:first-of-type");
    if (!h2 || h2.dataset.portfolioRoleTyper === "1") {
      return null;
    }
    if (!h2.classList.contains("text-4xl")) {
      return null;
    }
    if (h2.className.includes("#80978F")) {
      return null;
    }
    return h2;
  }

  function mountTyper(heading) {
    heading.dataset.portfolioRoleTyper = "1";
    heading.textContent = "";

    const textSpan = document.createElement("span");
    textSpan.className = "portfolio-role-typer-text";
    const cursorSpan = document.createElement("span");
    cursorSpan.className = "portfolio-role-cursor";
    cursorSpan.setAttribute("aria-hidden", "true");
    cursorSpan.textContent = "|";

    heading.appendChild(textSpan);
    heading.appendChild(cursorSpan);

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timerId = 0;

    const clearTimer = () => {
      if (timerId) {
        clearTimeout(timerId);
        timerId = 0;
      }
    };

    const tick = () => {
      const word = ROLES[roleIndex];

      if (!deleting) {
        charIndex += 1;
        textSpan.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          timerId = window.setTimeout(tick, PAUSE_MS);
          return;
        }
      } else {
        charIndex -= 1;
        textSpan.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % ROLES.length;
        }
      }

      const speed = deleting ? DELETE_MS : TYPING_MS;
      timerId = window.setTimeout(tick, speed);
    };

    tick();

    const mo = new MutationObserver(() => {
      if (!heading.isConnected || heading.dataset.portfolioRoleTyper !== "1") {
        return;
      }
      if (heading.contains(textSpan) && heading.contains(cursorSpan)) {
        return;
      }
      clearTimer();
      mo.disconnect();
      delete heading.dataset.portfolioRoleTyper;
      mountTyper(heading);
    });

    mo.observe(heading, { childList: true, subtree: false });
  }

  function tryInit() {
    const el = findHeroRoleHeading();
    if (el) {
      mountTyper(el);
      return true;
    }
    return false;
  }

  function start() {
    if (tryInit()) {
      return;
    }

    const root = document.getElementById("root");
    if (!root) {
      return;
    }

    const mo = new MutationObserver(() => {
      if (tryInit()) {
        mo.disconnect();
      }
    });

    mo.observe(root, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
