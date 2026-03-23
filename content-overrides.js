(() => {
  const ROLE_FROM = /\bFull-Stack Developer\b/g;
  const ROLE_TO = "Data Scientist";
  const CV_FILE = "./subh_gen_cv1.pdf";
  const CV_FILE_NAME = "subh_gen_cv1.pdf";

  function replaceRoleInTextNode(node) {
    const value = node.nodeValue;
    if (!value) {
      return;
    }

    let nextValue = value.replace(ROLE_FROM, ROLE_TO);
    nextValue = nextValue.replace(/\bSubham\b(?!\s+Panigrahi\b)/g, "Subham Panigrahi");
    if (nextValue !== value) {
      node.nodeValue = nextValue;
    }
  }

  function replaceProjectCtaText(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    const patterns = [
      /View all projects on GitHub/gi,
      /View projects/gi,
      /View project/gi,
    ];

    let node = walker.nextNode();
    while (node) {
      let text = node.nodeValue || "";
      for (let i = 0; i < patterns.length; i += 1) {
        text = text.replace(patterns[i], "Download CV");
      }
      if (text !== node.nodeValue) {
        node.nodeValue = text;
      }
      node = walker.nextNode();
    }
  }

  function isProjectCtaText(text) {
    return (
      /view\s+(all\s+)?projects?(?:\s+on\s+github)?/i.test(text) ||
      /view\s+project/i.test(text)
    );
  }

  function retargetProjectLinksToCv() {
    const links = document.querySelectorAll("a");
    for (let i = 0; i < links.length; i += 1) {
      const link = links[i];
      const text = (link.textContent || "").replace(/\s+/g, " ").trim();
      const isProjectCta = isProjectCtaText(text);

      if (!isProjectCta) {
        continue;
      }

      link.setAttribute("href", CV_FILE);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      link.setAttribute("download", CV_FILE_NAME);
      replaceProjectCtaText(link);
    }
  }

  function retargetProjectButtonsToCv() {
    const buttons = document.querySelectorAll("button");
    for (let i = 0; i < buttons.length; i += 1) {
      const button = buttons[i];
      const text = (button.textContent || "").replace(/\s+/g, " ").trim();
      if (!isProjectCtaText(text)) {
        continue;
      }

      if (button.dataset.cvConverted === "1") {
        continue;
      }

      const link = document.createElement("a");
      link.textContent = "Download CV";
      link.className = button.className || "";
      link.setAttribute("href", CV_FILE);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      link.setAttribute("download", CV_FILE_NAME);
      link.dataset.cvConverted = "1";

      const inlineStyle = button.getAttribute("style");
      if (inlineStyle) {
        link.setAttribute("style", inlineStyle);
      }

      button.replaceWith(link);
    }
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === Node.TEXT_NODE) {
      replaceRoleInTextNode(node);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const children = node.childNodes;
    for (let i = 0; i < children.length; i += 1) {
      walk(children[i]);
    }
  }

  function apply() {
    walk(document.body);
    retargetProjectLinksToCv();
    retargetProjectButtonsToCv();
  }

  const observer = new MutationObserver((mutations) => {
    let didAddNodes = false;
    for (let i = 0; i < mutations.length; i += 1) {
      const m = mutations[i];
      if (m.type === "characterData" && m.target) {
        replaceRoleInTextNode(m.target);
      }
      for (let j = 0; j < m.addedNodes.length; j += 1) {
        didAddNodes = true;
        walk(m.addedNodes[j]);
      }
    }
    // Only re-run the CTA retargeting when new nodes were added.
    if (didAddNodes) {
      retargetProjectLinksToCv();
      retargetProjectButtonsToCv();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    apply();
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
    });
  });
})();

// --- Certifications section injection ---
// This portfolio bundle is minified, so we add the new section + navbar link
// by DOM injection to keep the change small and reliable.
(() => {
  const CERTIFICATIONS = [
    {
      title: "Master Generative AI & Generative AI Tools (ChatGPT & more)",
      issuer: "Udemy",
      year: "2025",
      url: "https://drive.google.com/file/d/1eZSw-stvY1GUZWhmRD8U0OR2agorhYU1",
      image: "https://drive.google.com/thumbnail?id=1eZSw-stvY1GUZWhmRD8U0OR2agorhYU1&sz=w1200",
    },
    {
      title: "Digital Systems: Logic Gates to Processors",
      issuer: "Universitat Autonoma de Barcelona (UAB)",
      year: "2024",
      url: "https://drive.google.com/file/d/1eohwo-Z1QNhUT8FoYCPWnK7VKAHtLnE_",
      image: "https://drive.google.com/thumbnail?id=1eohwo-Z1QNhUT8FoYCPWnK7VKAHtLnE_&sz=w1200",
    },
    {
      title: "Responsive Web Design",
      issuer: "FreeCodeCamp",
      year: "2023",
      url: "https://drive.google.com/file/d/1eTJ5DNxsOe6eP7ol0nzQhxYlAXWLBAUD/view",
      image: "https://drive.google.com/thumbnail?id=1eTJ5DNxsOe6eP7ol0nzQhxYlAXWLBAUD&sz=w1200",
    },
    {
      title: "Fundamentals of Data Structures: Learn, Apply and Build Projects.",
      issuer: "LPU",
      year: "2025",
      url: "https://drive.google.com/file/d/1f30dTsZ7LQN7meV9SDDPBL__opRxAF7b",
      image: "https://drive.google.com/thumbnail?id=1f30dTsZ7LQN7meV9SDDPBL__opRxAF7b&sz=w1200",
    },
  ];

  const SCROLL_OFFSET_PX = 80;

  function scrollToCertifications() {
    const el = document.getElementById("certifications");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET_PX;
    window.scrollTo({ top, behavior: "smooth" });
  }

  function createCertificationsCard(cert) {
    const isLink = Boolean(cert.url && cert.url.trim() && cert.url.trim() !== "#");

    const card = document.createElement(isLink ? "a" : "div");
    if (isLink) {
      card.href = cert.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
    }

    card.className =
      "group rounded-xl border border-gray-700/40 bg-gray-900/20 backdrop-blur p-5 sm:p-6 hover:border-[#27CBCB]/60 transition-colors";

    if (cert.image && cert.image.trim()) {
      const img = document.createElement("img");
      img.src = cert.image.trim();
      img.loading = "lazy";
      img.alt = cert.title || "Certificate image";
      img.className =
        "w-full h-44 object-cover rounded-lg border border-gray-800/60 bg-gray-950/30";
      card.appendChild(img);
    }

    const title = document.createElement("h3");
    title.className = "text-base sm:text-lg font-semibold text-white";
    title.textContent = cert.title;

    const issuer = document.createElement("p");
    issuer.className = "text-sm text-gray-400";
    issuer.textContent = cert.issuer;

    const year = document.createElement("div");
    year.className = "mt-2 inline-flex items-center gap-2 text-xs text-[#27CBCB]";
    year.textContent = cert.year ? `Year: ${cert.year}` : "Year: -";

    card.appendChild(title);
    card.appendChild(issuer);
    card.appendChild(year);

    return card;
  }

  function createCertificationsSection() {
    const wrapper = document.createElement("section");
    wrapper.id = "certifications";
    wrapper.className = "scroll-mt-10";

    const header = document.createElement("div");
    header.className =
      "flex flex-row items-center px-4 sm:px-6 lg:ml-50 mt-12 sm:mt-16 lg:mt-20 p-3 sm:p-5 space-x-3";

    const label = document.createElement("p");
    label.className = "cursor-pointer text-[#27CBCB] text-sm sm:text-base";
    label.textContent = "/certifications";

    const line = document.createElement("div");
    line.className = "bg-gray-700 h-0.5 w-full lg:mr-30 rounded-lg";

    header.appendChild(label);
    header.appendChild(line);

    // Use the same "section" look as other content blocks.
    const content = document.createElement("section");
    content.className =
      "px-4 sm:px-6 md:px-8 lg:ml-65 lg:p-5 space-y-6 sm:space-y-8 max-w-6xl lg:mr-36 mx-auto";

    const titleWrap = document.createElement("div");
    const h2 = document.createElement("h2");
    h2.className =
      "text-3xl sm:text-4xl font-bold text-[#27CBCB] text-center lg:text-left";
    h2.textContent = "Certifications";

    const p = document.createElement("p");
    p.className =
      "mt-2 text-[#80978F] text-base sm:text-lg max-w-xl text-center lg:text-left mx-auto lg:mx-0";
    p.textContent = "Selected certifications and courses I’ve completed.";

    titleWrap.appendChild(h2);
    titleWrap.appendChild(p);

    const grid = document.createElement("div");
    grid.className = "grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6";
    CERTIFICATIONS.forEach((cert) => grid.appendChild(createCertificationsCard(cert)));

    content.appendChild(titleWrap);
    content.appendChild(grid);

    wrapper.appendChild(header);
    wrapper.appendChild(content);

    // Smooth scroll to this section when clicking the injected header label.
    label.addEventListener("click", (e) => {
      e.preventDefault();
      scrollToCertifications();
    });

    return wrapper;
  }

  function ensureCertificationsSection() {
    if (document.getElementById("certifications")) return true;

    const projects = document.getElementById("projects");
    if (!projects) return false;

    const section = createCertificationsSection();
    projects.insertAdjacentElement("afterend", section);
    return true;
  }

  function ensureNavbarLink() {
    // Insert near the existing navbar "#projects" link (both desktop + mobile menus).
    const projectsLinks = document.querySelectorAll('nav a[href="#projects"]');
    if (!projectsLinks || projectsLinks.length === 0) return false;

    let insertedAny = false;

    projectsLinks.forEach((projectsLink) => {
      const parent = projectsLink.parentElement;
      if (!parent) return;

      if (parent.querySelector('a[href="#certifications"]')) return;

      const link = document.createElement("a");
      link.href = "#certifications";
      link.className = projectsLink.className;
      link.textContent = "/certifications";

      link.addEventListener("click", (e) => {
        e.preventDefault();
        scrollToCertifications();
      });

      // Insert right after the projects link to keep ordering consistent.
      if (projectsLink.nextSibling) {
        parent.insertBefore(link, projectsLink.nextSibling);
      } else {
        parent.appendChild(link);
      }

      insertedAny = true;
    });

    return insertedAny;
  }

  let attempts = 0;
  const maxAttempts = 150; // ~15s with 100ms interval

  const interval = window.setInterval(() => {
    attempts += 1;

    const sectionInserted = ensureCertificationsSection();
    const navInserted = ensureNavbarLink();

    const hasSection = Boolean(document.getElementById("certifications"));
    const hasNavLink = Boolean(document.querySelector('nav a[href="#certifications"]'));

    if ((sectionInserted || hasSection) && (navInserted || hasNavLink)) {
      window.clearInterval(interval);
    } else if (attempts >= maxAttempts) {
      window.clearInterval(interval);
    }
  }, 100);
})();

// --- Project 4 (Power BI) injection ---
(() => {
  const POWERBI_PROJECT = {
    title: "Power BI Analytics Dashboard",
    subtitle: "US Candy Distributor Dataset Analysis",
    description:
      "Interactive dashboard integrating sales, product, factory, customer, and geographic data into a unified BI solution.",
    highlights: [
      "Chocolate emerged as the top revenue-generating division",
      "Standard Class achieved the best on-time shipment rate",
      "Higher production did not always correlate with higher profit",
      "2024 targets revealed underperforming divisions",
    ],
    skills: ["Power BI", "DAX", "Power Query", "Data Modeling", "Time Intelligence"],
    image: "./assets/powerbi.png",
    live: "https://app.powerbi.com/groups/me/reports/a3311d7f-ca84-4437-9072-dc36fae1013a/fd4c74b88059dc2ca511?experience=power-bi",
    accent: "from-[#27CBCB]/40",
  };

  let project4Inserted = false;

  function createProject4Card(p) {
    const card = document.createElement("div");
    card.className =
      "group rounded-xl border border-gray-700/40 bg-gray-900/20 backdrop-blur overflow-hidden";
    card.dataset.projectTitle = p.title;

    const imageWrap = document.createElement("div");
    imageWrap.className = "relative h-40 sm:h-44 overflow-hidden";

    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.title;
    img.className =
      "h-full w-full object-cover";
    imageWrap.appendChild(img);

    const bottomText = document.createElement("div");
    bottomText.className = "absolute bottom-3 left-4";

    const h3 = document.createElement("h3");
    h3.className = "text-base sm:text-lg font-semibold text-white";
    h3.textContent = p.title;

    const sub = document.createElement("p");
    sub.className = "text-xs text-[#27CBCB]";
    sub.textContent = p.subtitle;

    bottomText.appendChild(h3);
    bottomText.appendChild(sub);
    imageWrap.appendChild(bottomText);

    const content = document.createElement("div");
    content.className = "px-4 sm:px-5 py-3 sm:py-4 space-y-3 sm:space-y-4";

    const desc = document.createElement("p");
    desc.className = "text-gray-300 text-sm leading-relaxed";
    desc.textContent = p.description;
    content.appendChild(desc);

    const highlights = document.createElement("div");
    highlights.className = "flex flex-wrap gap-1 sm:gap-2 text-xs text-gray-400";
    p.highlights.forEach((h) => {
      const span = document.createElement("span");
      span.className = "text-xs";
      span.textContent = `• ${h}`;
      highlights.appendChild(span);
    });
    content.appendChild(highlights);

    const skillRow = document.createElement("div");
    skillRow.className = "flex flex-wrap gap-1 sm:gap-2";

    const tagClass =
      "px-2 py-1 text-xs rounded-md bg-gray-950 border border-gray-700/40 text-gray-400";
    const buttonClass =
      "px-2 py-1 text-xs rounded-md border border-gray-700/40 text-[#27CBCB] hover:bg-[#27CBCB]/10 transition-colors";

    const visibleCount = 4;
    const shown = p.skills.slice(0, visibleCount);
    const hidden = p.skills.slice(visibleCount);

    shown.forEach((s) => {
      const tag = document.createElement("span");
      tag.className = tagClass;
      tag.textContent = s;
      skillRow.appendChild(tag);
    });

    let showAll = false;
    const hiddenTags = [];
    hidden.forEach((s) => {
      const tag = document.createElement("span");
      tag.className = tagClass;
      tag.textContent = s;
      hiddenTags.push(tag);
    });

    const linkRow = document.createElement("div");
    linkRow.className = "flex gap-4 text-gray-400 pt-2";

    const dashLink = document.createElement("a");
    dashLink.href = p.live;
    dashLink.target = "_blank";
    dashLink.rel = "noopener noreferrer";
    dashLink.className = "hover:text-white transition-colors";
    dashLink.textContent = "Open Dashboard";
    linkRow.appendChild(dashLink);

    if (hiddenTags.length) {
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = buttonClass;
      toggleBtn.textContent = `+${hiddenTags.length}`;

      toggleBtn.addEventListener("click", () => {
        showAll = !showAll;
        hiddenTags.forEach((t) => t.remove());
        if (showAll) {
          hiddenTags.forEach((t) => skillRow.appendChild(t));
          toggleBtn.textContent = "− less";
        } else {
          toggleBtn.textContent = `+${hiddenTags.length}`;
        }
      });

      skillRow.appendChild(toggleBtn);
    }

    content.appendChild(skillRow);
    content.appendChild(linkRow);

    card.appendChild(imageWrap);
    card.appendChild(content);
    return card;
  }

  function ensureProject4Card() {
    if (project4Inserted) return true;
    const projectsSection = document.getElementById("projects");
    if (!projectsSection) return false;

    const grid = projectsSection.querySelector('div[class*="md:grid-cols-2"][class*="grid-cols-1"]');
    if (!grid) return false;

    const existing = projectsSection.querySelector(`[data-project-title="${POWERBI_PROJECT.title}"]`);
    if (existing) {
      project4Inserted = true;
      return true;
    }

    // Insert as 4th card by appending.
    grid.appendChild(createProject4Card(POWERBI_PROJECT));
    project4Inserted = true;
    return true;
  }

  let attempts = 0;
  const maxAttempts = 200;
  const interval = window.setInterval(() => {
    attempts += 1;
    const ok = ensureProject4Card();
    // Retarget existing project images (projects 1-3) to the exact assets you specified.
    // This is done via DOM injection to avoid editing the minified bundle.
    retargetExistingProjectHeroImages();
    if (ok) window.clearInterval(interval);
    if (attempts >= maxAttempts) window.clearInterval(interval);
  }, 100);
})();

// --- Retarget existing project hero images ---
// We update `img.src` for the project cards by matching their card titles.
(() => {
  const IMAGE_MAP_BY_TITLE = {
    SpotProject: "./assets/spotproject-hero.png",
    "Inter-Process Communication Simulator": "./assets/ipc-simulator-hero.png",
    "Power BI Analytics Dashboard": "./assets/powerbi.png",
  };

  function retargetExistingProjectHeroImages() {
    // Avoid re-running this expensive loop on every interval tick.
    if (window.__projectHeroImagesRetargeted === true) return false;

    const projectsSection = document.getElementById("projects");
    if (!projectsSection) return false;

    // Known hero image should be inside each project card.
    const cards = projectsSection.querySelectorAll("div");
    let changed = false;

    cards.forEach((card) => {
      const h3 = card.querySelector && card.querySelector("h3");
      if (!h3) return;
      const title = (h3.textContent || "").trim();
      const nextSrc = IMAGE_MAP_BY_TITLE[title];
      if (!nextSrc) return;

      const img = card.querySelector && card.querySelector('img');
      if (!img) return;
      if (img.src && img.src.includes(nextSrc)) return;

      img.src = nextSrc;
      changed = true;
    });

    if (changed) window.__projectHeroImagesRetargeted = true;
    return changed;
  }
})();

// --- About section profile card image ---
(() => {
  const ABOUT_AVATAR_SRC = "./assets/IMG20251231201531.jpg";
  const GITHUB_PFP_SRC = "https://github.com/p3subh.png";
  const MAX_ATTEMPTS = 120;

  function replaceAboutAvatarImage() {
    const aboutSection = document.getElementById("about");
    if (!aboutSection) return false;

    // Prefer the same class names your custom CSS targets.
    const avatarWrap = aboutSection.querySelector(".pc-avatar-content");
    const miniWrap = aboutSection.querySelector(".pc-mini-avatar");

    const avatarImg = avatarWrap ? avatarWrap.querySelector("img") : null;
    const miniImg = miniWrap ? miniWrap.querySelector("img") : null;

    let changed = false;

    // Main (big blank card) image.
    if (avatarImg && avatarImg.src && !avatarImg.src.includes(ABOUT_AVATAR_SRC)) {
      avatarImg.src = ABOUT_AVATAR_SRC;
      changed = true;
    }

    // Mini avatar image should be GitHub PFP.
    if (miniImg && miniImg.src && !miniImg.src.includes(GITHUB_PFP_SRC)) {
      miniImg.src = GITHUB_PFP_SRC;
      changed = true;
    }

    // If the avatar uses a background-image on a non-img element, update it too.
    if (avatarWrap) {
      const bgTarget = avatarWrap.querySelector(".avatar") || avatarWrap;
      if (bgTarget && bgTarget.style) {
        const nextBg = `url("${ABOUT_AVATAR_SRC}")`;
        if (!bgTarget.style.backgroundImage || bgTarget.style.backgroundImage !== nextBg) {
          bgTarget.style.backgroundImage = nextBg;
          changed = true;
        }
      }
    }

    // Fallback: if we couldn't find either image, try best-effort by alt/name hints.
    if (!changed) {
      aboutSection.querySelectorAll("img").forEach((img) => {
        const alt = (img.getAttribute("alt") || "").toLowerCase();
        if (alt.includes("mini") && miniImg === null) {
          if (img.src && !img.src.includes(GITHUB_PFP_SRC)) {
            img.src = GITHUB_PFP_SRC;
            changed = true;
          }
        }
        if ((alt.includes("profile") || alt.includes("avatar") || alt.includes("subham")) && avatarImg === null) {
          if (img.src && !img.src.includes(ABOUT_AVATAR_SRC)) {
            img.src = ABOUT_AVATAR_SRC;
            changed = true;
          }
        }
      });
    }

    return changed;
  }

  let attempts = 0;
  const interval = window.setInterval(() => {
    attempts += 1;
    const changed = replaceAboutAvatarImage();
    if (changed || attempts >= MAX_ATTEMPTS) window.clearInterval(interval);
  }, 100);
})();
