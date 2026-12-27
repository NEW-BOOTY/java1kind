/*
Copyright © Devin B. Royal. All Rights Reserved.
File: site.js
Purpose: WebGL, scroll motion, pipeline simulation, proof console, and JAVA1KIND catalog interactions.
*/
const workflowSteps = [
  {
    kicker: "Step 1",
    title: "Start with a real business API use case.",
    body: "Pick a customer-facing API, internal workflow API, AI tool API, compliance endpoint, or partner integration.",
    command: "factory generate api customer-risk --language python --tenant acme",
    signal: "Business use case captured and translated into an API product brief."
  },
  {
    kicker: "Step 2",
    title: "Engineer the API with production structure.",
    body: "API Factory creates routes, validation, health checks, structured responses, tests, and deployment assets.",
    command: "factory test module customer-risk && factory build module customer-risk",
    signal: "Production service shell generated with tests, validation, and deploy files."
  },
  {
    kicker: "Step 3",
    title: "Prove the security posture before handoff.",
    body: "Endpoint discovery, policy checks, auth boundaries, and zero-trust validation prepare the API for buyer review.",
    command: "factory security scan customer-risk && factory zero-trust check customer-risk",
    signal: "Security proof created before the API becomes a customer artifact."
  },
  {
    kicker: "Step 4",
    title: "Package it like a commercial product.",
    body: "The platform produces documentation, compliance notes, deployment instructions, and verifiable release artifacts.",
    command: "factory productize customer-risk && factory verify artifact customer-risk.tar.gz",
    signal: "Buyer-ready package assembled with proof and implementation notes."
  },
  {
    kicker: "Step 5",
    title: "Validate deployment paths for real buyers.",
    body: "API Factory supports VPS/Docker, Kubernetes/Helm, and SaaS cloud validation so customers can choose their path.",
    command: "factory deploy target vps --env-file production.env",
    signal: "Deployment lanes validated for VPS, Kubernetes, and SaaS handoff."
  }
];

const proofSnippets = {
  gateway: "curl -i https://java1kind.xyz/health\nHTTP/2 200\nservice: api_factory_gateway\nstatus: ready\n\ncurl -i https://java1kind.xyz/protected\nHTTP/2 401\nerror: authentication required\n\ncurl --path-as-is -i https://java1kind.xyz/../../etc/passwd\nHTTP/2 403\ncontrol: zero-trust gateway blocked traversal",
  security: "./factory --json security scan spos-reference-api\n{\n  \"status\": \"pass\",\n  \"shadow_api_count\": 0,\n  \"critical_findings\": 0,\n  \"policy\": \"zero-trust-default\"\n}",
  package: "./factory --json verify artifact customer-package.tar.gz\n{\n  \"status\": \"valid\",\n  \"docs\": true,\n  \"tests\": true,\n  \"compliance_export\": true,\n  \"deployment_notes\": true\n}",
  deploy: "production/scripts/validate_target.sh vps env\ntarget=vps validated=true\n\nproduction/scripts/validate_target.sh kubernetes env\ntarget=kubernetes validated=true\n\nproduction/scripts/validate_target.sh saas env\ntarget=saas validated=true"
};

const fallbackProjects = [
  {
    name: "Enterprise-OS",
    category: "Operating System",
    description: "Zero-telemetry automation and governance engine for security-critical environments.",
    image: "Enterprise-OS.png",
    page: "enterprise-os.html"
  },
  {
    name: "Interlang API",
    category: "API Platform",
    description: "Language-to-language API interface architecture for cross-runtime software systems.",
    image: "projects/assets/img/interlang-api.png",
    page: "projects/interlang-api.html"
  },
  {
    name: "Advanced Pentest System",
    category: "Security",
    description: "Security testing and assessment system for high-confidence software delivery.",
    image: "projects/assets/img/advanced-pentest-system.png",
    page: "projects/advanced-pentest-system.html"
  }
];

const dailySignals = [
  {
    title: "Sell the first API as a paid pilot, not a platform license.",
    body: "A scoped API build with proof, handoff, and deployment assets is easier to buy than an abstract platform pitch.",
    command: "offer: secure API build + tests + deployment package"
  },
  {
    title: "Show 200, 401, and 403 in the same demo.",
    body: "Health, auth rejection, and traversal blocking communicate production seriousness immediately.",
    command: "curl /health && curl /protected && curl --path-as-is /../../etc/passwd"
  },
  {
    title: "Target agencies already selling client software.",
    body: "Agencies feel delivery pressure now and can white-label API Factory output into active client work.",
    command: "partner angle: faster client API delivery"
  },
  {
    title: "Package every API like a product buyers can inspect.",
    body: "Security reports, endpoint inventory, compliance exports, and deployment notes create procurement confidence.",
    command: "factory productize module && factory verify artifact"
  },
  {
    title: "Use API Factory as a commercialization engine.",
    body: "The defensible business is repeatable API delivery, proof, packaging, support, and licensing.",
    command: "revenue: pilot -> maintenance -> enterprise license"
  }
];

const projectImagePool = [
  "projects/assets/img/advanced-pentest-system.png",
  "projects/assets/img/duke-neuro-os.png",
  "projects/assets/img/enterprise-deploy.png",
  "projects/assets/img/interlang-api.png",
  "projects/assets/img/mnist-ai-service.png",
  "projects/assets/img/post-quantum-cryptography.png",
  "projects/assets/img/quantum-fourier-transform.png",
  "projects/assets/img/secure-boot-system.png",
  "projects/assets/img/secure-payment-processor.png",
  "projects/assets/img/virtualos.png"
];

const rotatingBackgrounds = [
  "assets/java1kind-showcase/background-rotate.webp",
  "assets/java1kind-showcase/background-rotate2.webp"
];

// iOS Safari crash guard (2026-12-26): phones get the same visuals with
// bounded GPU/memory load; desktop rendering is unchanged.
const isSmallScreen = () => window.innerWidth < 820 || window.matchMedia("(pointer: coarse)").matches;
const pixelRatioCap = () => (isSmallScreen() ? 1.25 : 2);

const reloadThemes = [
  {
    name: "Neon Foundry",
    bg: "#03050a",
    bg2: "#07101b",
    deep: "#010207",
    panel: "rgba(11, 18, 31, 0.78)",
    panelStrong: "rgba(14, 22, 38, 0.96)",
    line: "rgba(151, 187, 220, 0.24)",
    lineBright: "rgba(77, 231, 255, 0.48)",
    text: "#f2f7ff",
    muted: "#a8b8c7",
    cyan: "#47e7ff",
    green: "#42ffb4",
    amber: "#ffc25e",
    violet: "#b08cff",
    red: "#ff647d",
    primaryRgb: "71, 231, 255",
    secondaryRgb: "66, 255, 180",
    accentRgb: "176, 140, 255",
    warningRgb: "255, 194, 94"
  },
  {
    name: "Solar Terminal",
    bg: "#080604",
    bg2: "#11100a",
    deep: "#020201",
    panel: "rgba(28, 18, 10, 0.78)",
    panelStrong: "rgba(38, 24, 12, 0.96)",
    line: "rgba(255, 207, 117, 0.24)",
    lineBright: "rgba(255, 179, 71, 0.55)",
    text: "#fff8e8",
    muted: "#c4b391",
    cyan: "#ffb347",
    green: "#ffe66d",
    amber: "#5fffd7",
    violet: "#ff6f91",
    red: "#ff4d4d",
    primaryRgb: "255, 179, 71",
    secondaryRgb: "255, 230, 109",
    accentRgb: "255, 111, 145",
    warningRgb: "95, 255, 215"
  },
  {
    name: "Ion Glacier",
    bg: "#02080b",
    bg2: "#06151a",
    deep: "#000304",
    panel: "rgba(7, 25, 31, 0.78)",
    panelStrong: "rgba(8, 36, 45, 0.96)",
    line: "rgba(145, 244, 255, 0.23)",
    lineBright: "rgba(112, 255, 236, 0.56)",
    text: "#efffff",
    muted: "#a8ccd1",
    cyan: "#70ffec",
    green: "#9cfffa",
    amber: "#d9ff5f",
    violet: "#7aa7ff",
    red: "#ff6685",
    primaryRgb: "112, 255, 236",
    secondaryRgb: "156, 255, 250",
    accentRgb: "122, 167, 255",
    warningRgb: "217, 255, 95"
  },
  {
    name: "Royal Singularity",
    bg: "#07030d",
    bg2: "#11071d",
    deep: "#030106",
    panel: "rgba(22, 11, 37, 0.8)",
    panelStrong: "rgba(31, 13, 56, 0.96)",
    line: "rgba(214, 166, 255, 0.24)",
    lineBright: "rgba(201, 120, 255, 0.58)",
    text: "#fbf5ff",
    muted: "#c6aed7",
    cyan: "#c978ff",
    green: "#ff7bd5",
    amber: "#72f7ff",
    violet: "#9c7cff",
    red: "#ff5f73",
    primaryRgb: "201, 120, 255",
    secondaryRgb: "255, 123, 213",
    accentRgb: "114, 247, 255",
    warningRgb: "156, 124, 255"
  },
  {
    name: "Cyber Jungle",
    bg: "#020805",
    bg2: "#07150d",
    deep: "#000302",
    panel: "rgba(8, 28, 17, 0.78)",
    panelStrong: "rgba(9, 44, 25, 0.95)",
    line: "rgba(141, 255, 105, 0.23)",
    lineBright: "rgba(65, 255, 128, 0.54)",
    text: "#f0fff2",
    muted: "#a6c6aa",
    cyan: "#41ff80",
    green: "#c7ff4d",
    amber: "#42e8ff",
    violet: "#ff72c6",
    red: "#ff5a61",
    primaryRgb: "65, 255, 128",
    secondaryRgb: "199, 255, 77",
    accentRgb: "255, 114, 198",
    warningRgb: "66, 232, 255"
  }
];

const state = {
  activeStep: 0,
  sceneMode: "core",
  mouseX: 0.5,
  mouseY: 0.5,
  isVisible: !document.hidden,
  reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches
};

function pickReloadTheme() {
  const previous = Number(sessionStorage.getItem("java1kind-theme-index") || "-1");
  const random = window.crypto?.getRandomValues ? window.crypto.getRandomValues(new Uint32Array(1))[0] : Math.floor(Math.random() * 100000);
  let index = random % reloadThemes.length;
  if (reloadThemes.length > 1 && index === previous) index = (index + 1) % reloadThemes.length;
  sessionStorage.setItem("java1kind-theme-index", String(index));
  return reloadThemes[index];
}

function applyReloadTheme() {
  const theme = pickReloadTheme();
  const root = document.documentElement;
  const map = {
    "--bg": theme.bg,
    "--bg-2": theme.bg2,
    "--deep": theme.deep,
    "--panel": theme.panel,
    "--panel-strong": theme.panelStrong,
    "--line": theme.line,
    "--line-bright": theme.lineBright,
    "--text": theme.text,
    "--muted": theme.muted,
    "--cyan": theme.cyan,
    "--green": theme.green,
    "--amber": theme.amber,
    "--violet": theme.violet,
    "--red": theme.red,
    "--primary-rgb": theme.primaryRgb,
    "--secondary-rgb": theme.secondaryRgb,
    "--accent-rgb": theme.accentRgb,
    "--warning-rgb": theme.warningRgb
  };
  Object.entries(map).forEach(([key, value]) => root.style.setProperty(key, value));
  root.dataset.themeName = theme.name;
  return theme;
}

const activeTheme = applyReloadTheme();

document.addEventListener("visibilitychange", () => {
  state.isVisible = !document.hidden;
});

const offscreenElements = new WeakSet();
const visibilityObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) offscreenElements.delete(entry.target);
        else offscreenElements.add(entry.target);
      });
    }, { rootMargin: "200px" })
  : null;

function watchVisibility(element) {
  if (element && visibilityObserver) visibilityObserver.observe(element);
  return element;
}

function queueFrame(callback, element) {
  if (state.isVisible && !(element && offscreenElements.has(element))) {
    requestAnimationFrame(callback);
  } else {
    setTimeout(() => queueFrame(callback, element), 350);
  }
}

function randomIndex(length, previousKey) {
  if (!length) return 0;
  const previous = Number(sessionStorage.getItem(previousKey) || "-1");
  const random = window.crypto?.getRandomValues ? window.crypto.getRandomValues(new Uint32Array(1))[0] : Math.floor(Math.random() * 100000);
  let index = random % length;
  if (length > 1 && index === previous) index = (index + 1) % length;
  sessionStorage.setItem(previousKey, String(index));
  return index;
}

function initRotatingBackdrop() {
  const layer = document.querySelector("#rotatingBackdrop");
  if (!layer || !rotatingBackgrounds.length) return;
  rotatingBackgrounds.forEach((src) => {
    const image = new Image();
    image.decoding = "async";
    image.src = src;
  });

  const applyBackdrop = (index) => {
    const src = rotatingBackgrounds[index % rotatingBackgrounds.length];
    document.documentElement.style.setProperty("--rotating-backdrop-image", `url("${src}")`);
    document.body.dataset.backdrop = String(index % rotatingBackgrounds.length);
    document.body.classList.add("backdrop-shifting");
    window.setTimeout(() => document.body.classList.remove("backdrop-shifting"), 900);
  };

  applyBackdrop(randomIndex(rotatingBackgrounds.length, "java1kind-backdrop-index"));
  if (state.reducedMotion || rotatingBackgrounds.length < 2) return;

  window.setInterval(() => {
    if (!state.isVisible) return;
    applyBackdrop(randomIndex(rotatingBackgrounds.length, "java1kind-backdrop-index"));
  }, 24000);
}

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#siteNav");
  if (!toggle || !nav) return;
  const badge = document.createElement("span");
  badge.className = "theme-badge";
  badge.textContent = `Theme: ${activeTheme.name}`;
  nav.prepend(badge);
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function initThemeStrip() {
  const strip = document.createElement("aside");
  strip.className = "color-shift-strip";
  strip.setAttribute("aria-label", "Current reload color scheme");
  const swatches = [activeTheme.cyan, activeTheme.green, activeTheme.violet, activeTheme.amber].map((color) => {
    const swatch = document.createElement("span");
    swatch.style.setProperty("--swatch", color);
    return swatch;
  });
  const label = document.createElement("strong");
  label.textContent = activeTheme.name;
  strip.append(...swatches, label);
  document.body.append(strip);
}

function setText(node, value) {
  if (node) node.textContent = value;
}

function renderStage(index) {
  const safeIndex = Math.max(0, Math.min(workflowSteps.length - 1, Number(index) || 0));
  state.activeStep = safeIndex;
  const item = workflowSteps[safeIndex];
  document.querySelectorAll(".stage-pill").forEach((button, idx) => {
    button.classList.toggle("active", idx === safeIndex);
  });
  const detail = document.querySelector("#stageDetail");
  if (detail) {
    detail.replaceChildren();
    const kicker = document.createElement("p");
    kicker.className = "demo-kicker";
    kicker.textContent = item.kicker;
    const title = document.createElement("h3");
    title.textContent = item.title;
    const body = document.createElement("p");
    body.textContent = item.body;
    const command = document.createElement("code");
    command.textContent = item.command;
    detail.append(kicker, title, body, command);
  }
  setText(document.querySelector("#liveSignal"), item.signal);
}

function initStageControls() {
  document.querySelectorAll("[data-step]").forEach((button) => {
    button.addEventListener("click", () => renderStage(button.dataset.step));
  });
  document.querySelectorAll("[data-focus-stage]").forEach((button) => {
    button.addEventListener("click", () => renderStage(button.dataset.focusStage));
  });
}

function initSceneControls() {
  const labels = {
    core: "API Core Assembly",
    security: "Zero-Trust Security Shield",
    deploy: "Multi-Target Deploy Fleet"
  };
  document.querySelectorAll(".scene-mode").forEach((button) => {
    button.addEventListener("click", () => {
      state.sceneMode = button.dataset.sceneMode || "core";
      document.querySelectorAll(".scene-mode").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      setText(document.querySelector("#sceneModeLabel"), labels[state.sceneMode] || labels.core);
      const lab = document.querySelector("#threeLab");
      if (lab) {
        lab.classList.remove("mode-core", "mode-security", "mode-deploy");
        lab.classList.add(`mode-${state.sceneMode}`);
      }
      if (window.apiFactorySceneUpdate) window.apiFactorySceneUpdate(state.sceneMode);
    });
  });
  const lab = document.querySelector("#threeLab");
  if (lab) lab.classList.add("mode-core");
}

function typeIntoPre(pre, text) {
  if (!pre) return;
  if (state.reducedMotion) {
    pre.textContent = text;
    return;
  }
  pre.textContent = "";
  let index = 0;
  const step = () => {
    pre.textContent = text.slice(0, index);
    index += 3;
    if (index <= text.length + 3) requestAnimationFrame(step);
  };
  step();
}

function initProofCards() {
  const output = document.querySelector("#proofOutput");
  document.querySelectorAll(".proof-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".proof-card").forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
      typeIntoPre(output, proofSnippets[card.dataset.proof] || proofSnippets.gateway);
    });
  });
}

function initOfferCards() {
  document.querySelectorAll(".offer-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".offer-card").forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
    });
  });
}

function initRevealMotion() {
  const sections = document.querySelectorAll(".reveal");
  if (!sections.length || state.reducedMotion) {
    sections.forEach((section) => section.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.16 });
  sections.forEach((section) => observer.observe(section));
}

function initPointerTracking() {
  const cursor = document.querySelector("#cursorLight");
  window.addEventListener("pointermove", (event) => {
    state.mouseX = event.clientX / Math.max(1, window.innerWidth);
    state.mouseY = event.clientY / Math.max(1, window.innerHeight);
    if (cursor) cursor.style.transform = `translate3d(${event.clientX - 180}px, ${event.clientY - 180}px, 0)`;
  }, { passive: true });
}

function initScrollProgress() {
  const update = () => {
    const limit = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(100, Math.max(0, (window.scrollY / limit) * 100));
    document.documentElement.style.setProperty("--scroll-progress", `${progress}%`);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

function initTiltCards() {
  if (state.reducedMotion || isSmallScreen()) return;
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(1000px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-2px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function initMagneticButtons() {
  if (state.reducedMotion || isSmallScreen()) return;
  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      button.style.transform = `translate(${(x * 8).toFixed(1)}px, ${(y * 8).toFixed(1)}px)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

function normalizeProject(project) {
  const key = `${project.name || project.id || ""} ${project.category || ""}`.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const image = projectImagePool[key % projectImagePool.length] || "Enterprise-OS.png";
  const page = project.page ? `projects/${project.page}` : "projects.html";
  return {
    name: project.name || project.id || "JAVA1KIND Project",
    category: project.category || "Framework",
    description: project.description || "Original JAVA1KIND system by Devin B. Royal.",
    image,
    page
  };
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card tilt-card";
  const image = document.createElement("img");
  image.src = project.image;
  image.alt = project.name;
  image.loading = "lazy";
  image.addEventListener("error", () => {
    image.src = "Enterprise-OS.png";
  }, { once: true });
  const category = document.createElement("small");
  category.textContent = project.category;
  const title = document.createElement("h3");
  title.textContent = project.name;
  const body = document.createElement("p");
  body.textContent = project.description;
  const link = document.createElement("a");
  link.href = project.page;
  link.textContent = "View project";
  card.append(image, category, title, body, link);
  return card;
}

function renderProjects(projects) {
  const grid = document.querySelector("#projectGrid");
  const input = document.querySelector("#projectSearch");
  if (!grid) return;
  const terms = ["Enterprise", "API", "Compliance", "Security", "AI", "Algorithm", "Government", "Cloud", "Zero", "Sentry", "Chimera", "ChronoForge"];
  const curated = projects
    .filter((project) => terms.some((term) => `${project.name} ${project.category} ${project.description}`.toLowerCase().includes(term.toLowerCase())))
    .slice(0, 12);
  const base = curated.length ? curated : projects.slice(0, 12);
  const draw = (items) => {
    grid.replaceChildren();
    items.slice(0, 12).forEach((project) => grid.append(createProjectCard(project)));
    initTiltCards();
  };
  draw(base);
  if (input) {
    input.addEventListener("input", () => {
      const query = input.value.trim().toLowerCase();
      if (!query) {
        draw(base);
        return;
      }
      draw(projects.filter((project) => `${project.name} ${project.category} ${project.description}`.toLowerCase().includes(query)));
    });
  }
}

async function initProjects() {
  try {
    const response = await fetch("projects/projects.json", { cache: "no-store" });
    if (!response.ok) throw new Error("catalog unavailable");
    const data = await response.json();
    renderProjects((data.projects || []).map(normalizeProject));
  } catch {
    renderProjects(fallbackProjects);
  }
}

function initDailySignal() {
  const card = document.querySelector("#dailyCard");
  if (!card) return;
  const daySeed = Math.floor(Date.now() / 86400000);
  const signal = dailySignals[daySeed % dailySignals.length];
  card.replaceChildren();
  const label = document.createElement("span");
  label.textContent = `Signal ${new Date().toLocaleDateString()}`;
  const title = document.createElement("h3");
  title.textContent = signal.title;
  const body = document.createElement("p");
  body.textContent = signal.body;
  const command = document.createElement("code");
  command.textContent = signal.command;
  card.append(label, title, body, command);
}

function initMetrics() {
  const metric = document.querySelector("#metricApis");
  if (!metric || state.reducedMotion) return;
  let value = 0;
  const target = 42;
  const tick = () => {
    value += 2;
    metric.textContent = String(Math.min(target, value));
    if (value < target) queueFrame(tick);
  };
  tick();
}

function cssHexToNumber(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace("#", "");
  if (!/^[0-9a-f]{6}$/i.test(value)) return fallback;
  return Number.parseInt(value, 16);
}

function cssHex(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return /^#[0-9a-f]{6}$/i.test(value) ? value : fallback;
}

function cssRgb(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function createShader(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function initWebGL() {
  const canvas = document.querySelector("#webglStage");
  if (!canvas || state.reducedMotion) return;
  watchVisibility(canvas);
  const gl = canvas.getContext("webgl", { antialias: !isSmallScreen(), alpha: true, powerPreference: "low-power" });
  if (!gl) {
    initCanvasFallback(canvas);
    return;
  }
  const vertex = createShader(gl, gl.VERTEX_SHADER, `
    attribute vec2 a_position;
    void main() {
      gl_Position = vec4(a_position, 0.0, 1.0);
    }
  `);
  const fragment = createShader(gl, gl.FRAGMENT_SHADER, `
    precision mediump float;
    uniform vec2 u_resolution;
    uniform vec2 u_mouse;
    uniform float u_time;
    float line(vec2 p, vec2 a, vec2 b) {
      vec2 pa = p - a;
      vec2 ba = b - a;
      float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      return length(pa - ba * h);
    }
    void main() {
      vec2 uv = gl_FragCoord.xy / u_resolution.xy;
      vec2 p = uv;
      p.x *= u_resolution.x / u_resolution.y;
      float glow = 0.0;
      for (int i = 0; i < 9; i++) {
        float fi = float(i);
        vec2 a = vec2(0.12 + 0.08 * fi, 0.18 + 0.08 * sin(u_time * 0.6 + fi));
        vec2 b = vec2(0.28 + 0.1 * fi, 0.82 + 0.06 * cos(u_time * 0.7 + fi));
        a.x *= u_resolution.x / u_resolution.y;
        b.x *= u_resolution.x / u_resolution.y;
        float d = line(p, a, b);
        glow += 0.0045 / max(d, 0.003);
      }
      float core = distance(uv, vec2(0.5 + (u_mouse.x - 0.5) * 0.08, 0.5 + (0.5 - u_mouse.y) * 0.08));
      vec3 color = vec3(0.02, 0.05, 0.10);
      color += vec3(0.05, 0.75, 1.0) * glow * 0.42;
      color += vec3(0.2, 1.0, 0.68) * (0.18 / max(core, 0.06));
      color += vec3(0.55, 0.34, 1.0) * (0.08 + 0.06 * sin(u_time + uv.x * 12.0));
      gl_FragColor = vec4(color, 0.58);
    }
  `);
  if (!vertex || !fragment) {
    initCanvasFallback(canvas);
    return;
  }
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    initCanvasFallback(canvas);
    return;
  }
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a_position");
  const resolution = gl.getUniformLocation(program, "u_resolution");
  const mouse = gl.getUniformLocation(program, "u_mouse");
  const time = gl.getUniformLocation(program, "u_time");
  const resize = () => {
    const ratio = Math.min(pixelRatioCap(), window.devicePixelRatio || 1);
    canvas.width = Math.floor(window.innerWidth * ratio);
    canvas.height = Math.floor(window.innerHeight * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  const render = (now) => {
    gl.useProgram(program);
    gl.enableVertexAttribArray(position);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(resolution, canvas.width, canvas.height);
    gl.uniform2f(mouse, state.mouseX, state.mouseY);
    gl.uniform1f(time, now * 0.001);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    queueFrame(render, canvas);
  };
  resize();
  window.addEventListener("resize", resize);
  queueFrame(render, canvas);
}

function initCanvasFallback(canvas) {
  watchVisibility(canvas);
  const context = canvas.getContext("2d");
  if (!context) return;
  let width = 0;
  let height = 0;
  let points = [];
  const resize = () => {
    const ratio = Math.min(pixelRatioCap(), window.devicePixelRatio || 1);
    width = canvas.width = window.innerWidth * ratio;
    height = canvas.height = window.innerHeight * ratio;
    points = Array.from({ length: Math.min(90, Math.floor(window.innerWidth / 18)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5 * ratio,
      vy: (Math.random() - 0.5) * 0.5 * ratio
    }));
  };
  const tick = () => {
    context.clearRect(0, 0, width, height);
    points.forEach((point) => {
      point.x += point.vx;
      point.y += point.vy;
      if (point.x < 0 || point.x > width) point.vx *= -1;
      if (point.y < 0 || point.y > height) point.vy *= -1;
    });
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i];
        const b = points[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < 150) {
          context.strokeStyle = `rgba(71, 231, 255, ${0.15 * (1 - distance / 150)})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }
    }
    queueFrame(tick, canvas);
  };
  resize();
  window.addEventListener("resize", resize);
  tick();
}

async function initThreeScene() {
  const canvas = document.querySelector("#threeCanvas");
  const lab = document.querySelector("#threeLab");
  if (!canvas || !lab) return;
  try {
    if (window.location.protocol === "file:" || ["127.0.0.1", "localhost"].includes(window.location.hostname)) {
      lab.classList.add("three-fallback-active");
      return;
    }
    const webglContext = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!webglContext) {
      lab.classList.add("three-fallback-active");
      return;
    }
    const debugInfo = webglContext.getExtension("WEBGL_debug_renderer_info");
    const rendererName = debugInfo ? webglContext.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : "";
    if (!rendererName || /software renderer|swiftshader|llvmpipe/i.test(rendererName)) {
      lab.classList.add("three-fallback-active");
      return;
    }
    const THREE = await import("./assets/vendor/three.module.js");
    const renderer = new THREE.WebGLRenderer({ canvas, context: webglContext, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x03050a, 8, 22);
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 2.1, 10.5);

    const root = new THREE.Group();
    scene.add(root);

    const ambient = new THREE.AmbientLight(0x6bdcff, 0.65);
    const key = new THREE.PointLight(0x42ffb4, 52, 22);
    key.position.set(-3, 4, 5);
    const rim = new THREE.PointLight(0xb08cff, 38, 18);
    rim.position.set(5, -2, 4);
    scene.add(ambient, key, rim);

    const palette = {
      core: { primary: cssHexToNumber("--cyan", 0x47e7ff), secondary: cssHexToNumber("--green", 0x42ffb4), accent: cssHexToNumber("--violet", 0xb08cff) },
      security: { primary: cssHexToNumber("--green", 0x42ffb4), secondary: cssHexToNumber("--violet", 0xb08cff), accent: cssHexToNumber("--amber", 0xffc25e) },
      deploy: { primary: cssHexToNumber("--amber", 0xffc25e), secondary: cssHexToNumber("--cyan", 0x47e7ff), accent: cssHexToNumber("--green", 0x42ffb4) }
    };

    const materials = {
      core: new THREE.MeshStandardMaterial({ color: palette.core.primary, metalness: 0.62, roughness: 0.18, emissive: 0x0b7f90, emissiveIntensity: 0.28 }),
      node: new THREE.MeshStandardMaterial({ color: palette.core.secondary, metalness: 0.5, roughness: 0.22, emissive: 0x0a5f42, emissiveIntensity: 0.18 }),
      pipe: new THREE.MeshStandardMaterial({ color: palette.core.primary, metalness: 0.35, roughness: 0.26, emissive: 0x064a5a, emissiveIntensity: 0.34 }),
      shield: new THREE.MeshStandardMaterial({ color: palette.core.accent, metalness: 0.38, roughness: 0.3, emissive: 0x2d1c72, emissiveIntensity: 0.18, transparent: true, opacity: 0.82 }),
      ghost: new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: 0.18 })
    };

    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.28, 1), materials.core);
    core.position.set(0, 0.25, 0);
    root.add(core);

    const coreWire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.46, 1), materials.ghost);
    core.add(coreWire);

    const nodePositions = [
      [-4.4, -1.55, 0.45],
      [-2.18, 1.42, -0.6],
      [0, -1.9, 0.9],
      [2.18, 1.42, -0.6],
      [4.4, -1.55, 0.45]
    ];
    const nodes = nodePositions.map((position, index) => {
      const geometry = index % 2 === 0 ? new THREE.BoxGeometry(0.95, 0.95, 0.95) : new THREE.OctahedronGeometry(0.72, 1);
      const mesh = new THREE.Mesh(geometry, materials.node.clone());
      mesh.position.set(position[0], position[1], position[2]);
      mesh.userData.step = index;
      mesh.userData.base = mesh.position.clone();
      root.add(mesh);
      return mesh;
    });

    const pipes = [];
    nodes.forEach((node) => {
      const curve = new THREE.CatmullRomCurve3([
        node.position.clone(),
        node.position.clone().multiplyScalar(0.48).add(new THREE.Vector3(0, 0.45, 0.45)),
        new THREE.Vector3(0, 0.25, 0)
      ]);
      const pipe = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.035, 10, false), materials.pipe.clone());
      root.add(pipe);
      pipes.push(pipe);
    });

    const rings = [
      new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.025, 10, 110), materials.shield.clone()),
      new THREE.Mesh(new THREE.TorusGeometry(3.15, 0.018, 10, 130), materials.shield.clone()),
      new THREE.Mesh(new THREE.TorusGeometry(4.05, 0.014, 10, 150), materials.shield.clone())
    ];
    rings[0].rotation.x = Math.PI / 2.7;
    rings[1].rotation.y = Math.PI / 2.4;
    rings[2].rotation.x = Math.PI / 2;
    rings.forEach((ring) => root.add(ring));

    const particleCount = 360;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let index = 0; index < particleCount; index += 1) {
      const radius = 3.8 + Math.random() * 4.4;
      const angle = Math.random() * Math.PI * 2;
      particlePositions[index * 3] = Math.cos(angle) * radius;
      particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 5.5;
      particlePositions[index * 3 + 2] = Math.sin(angle) * radius;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({ color: 0x47e7ff, size: 0.035, transparent: true, opacity: 0.72 })
    );
    root.add(particles);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    function resize() {
      const rect = lab.getBoundingClientRect();
      const width = Math.max(320, rect.width);
      const height = Math.max(420, rect.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    }

    function updateMode(mode) {
      const colors = palette[mode] || palette.core;
      materials.core.color.setHex(colors.primary);
      materials.core.emissive.setHex(colors.primary);
      materials.node.color.setHex(colors.secondary);
      materials.node.emissive.setHex(colors.secondary);
      materials.pipe.color.setHex(colors.primary);
      materials.pipe.emissive.setHex(colors.primary);
      materials.shield.color.setHex(colors.accent);
      materials.shield.emissive.setHex(colors.accent);
      particles.material.color.setHex(colors.primary);
      nodes.forEach((node) => {
        node.material.color.setHex(colors.secondary);
        node.material.emissive.setHex(colors.secondary);
      });
      pipes.forEach((pipe) => {
        pipe.material.color.setHex(colors.primary);
        pipe.material.emissive.setHex(colors.primary);
      });
      rings.forEach((ring) => {
        ring.material.color.setHex(colors.accent);
        ring.material.emissive.setHex(colors.accent);
      });
    }

    canvas.addEventListener("pointerdown", (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(nodes, false)[0];
      if (hit) renderStage(hit.object.userData.step);
    });

    function animate(time) {
      const seconds = time * 0.001;
      root.rotation.y = (state.mouseX - 0.5) * 0.55 + Math.sin(seconds * 0.18) * 0.14;
      root.rotation.x = (0.5 - state.mouseY) * 0.24;
      core.rotation.x += 0.008;
      core.rotation.y += 0.011;
      core.scale.setScalar(1 + Math.sin(seconds * 2.1) * 0.035);
      nodes.forEach((node, index) => {
        const active = index <= state.activeStep;
        node.position.y = node.userData.base.y + Math.sin(seconds * 1.8 + index) * 0.16 + (active ? 0.12 : 0);
        node.rotation.x += 0.008 + index * 0.001;
        node.rotation.y += 0.012;
        node.scale.setScalar(active ? 1.18 : 0.92);
      });
      rings.forEach((ring, index) => {
        ring.rotation.z += 0.004 + index * 0.0016;
        ring.rotation.x += index === 1 ? 0.002 : 0;
      });
      particles.rotation.y -= 0.0018;
      renderer.render(scene, camera);
      queueFrame(animate);
    }

    window.apiFactorySceneUpdate = updateMode;
    resize();
    updateMode(state.sceneMode);
    lab.classList.add("three-ready");
    window.addEventListener("resize", resize);
    queueFrame(animate);
  } catch (error) {
    lab.classList.add("three-fallback-active");
  }
}

function loadBabylonScene() {
  const canvas = document.querySelector("#threeCanvas");
  const lab = document.querySelector("#threeLab");
  if (!canvas || !lab) return;
  // Defer the 7.9MB Babylon engine until the lab is near the viewport so
  // deep links (e.g. /#store) never pay for it on phones.
  if ("IntersectionObserver" in window && !window.BABYLON) {
    const gate = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        gate.disconnect();
        loadBabylonNow(canvas, lab);
      }
    }, { rootMargin: "400px" });
    gate.observe(lab);
    return;
  }
  loadBabylonNow(canvas, lab);
}

function loadBabylonNow(canvas, lab) {
  if (window.BABYLON || state.reducedMotion || window.location.protocol === "file:" || ["127.0.0.1", "localhost"].includes(window.location.hostname)) {
    initBabylonScene();
    return;
  }
  const siteScript = document.querySelector('script[src$="site.js"]');
  const base = siteScript ? siteScript.getAttribute("src").replace(/site\.js$/, "") : "";
  const script = document.createElement("script");
  script.src = `${base}assets/vendor/babylon.js`;
  script.onload = () => initBabylonScene();
  script.onerror = () => initBabylonScene();
  document.head.appendChild(script);
}

function initBabylonScene() {
  const canvas = document.querySelector("#threeCanvas");
  const lab = document.querySelector("#threeLab");
  if (!canvas || !lab) return;

  const useFallback = () => {
    lab.classList.add("three-fallback-active");
  };

  if (state.reducedMotion || window.location.protocol === "file:" || ["127.0.0.1", "localhost"].includes(window.location.hostname)) {
    useFallback();
    return;
  }

  const BABYLON = window.BABYLON;
  if (!BABYLON) {
    useFallback();
    return;
  }

  try {
    const probe = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!probe) {
      useFallback();
      return;
    }
    const debugInfo = probe.getExtension("WEBGL_debug_renderer_info");
    const rendererName = debugInfo ? probe.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : "";
    if (!rendererName || /software renderer|swiftshader|llvmpipe/i.test(rendererName)) {
      useFallback();
      return;
    }

    const engine = new BABYLON.Engine(canvas, true, {
      antialias: !isSmallScreen(),
      preserveDrawingBuffer: false,
      stencil: false,
      powerPreference: "high-performance"
    });
    engine.setHardwareScalingLevel(isSmallScreen() ? 2 : Math.max(1, window.devicePixelRatio > 1.5 ? 1.35 : 1));

    const scene = new BABYLON.Scene(engine);
    scene.clearColor = new BABYLON.Color4(0, 0, 0, 0);
    scene.autoClear = true;

    const camera = new BABYLON.ArcRotateCamera("apiFactoryCamera", Math.PI / 2, Math.PI / 2.55, 9.2, BABYLON.Vector3.Zero(), scene);
    camera.lowerRadiusLimit = 7.4;
    camera.upperRadiusLimit = 11.5;
    camera.inputs.clear();

    const primary = BABYLON.Color3.FromHexString(cssHex("--cyan", "#47e7ff"));
    const secondary = BABYLON.Color3.FromHexString(cssHex("--green", "#42ffb4"));
    const accent = BABYLON.Color3.FromHexString(cssHex("--violet", "#b08cff"));
    const warning = BABYLON.Color3.FromHexString(cssHex("--amber", "#ffc25e"));

    const glow = new BABYLON.GlowLayer("apiFactoryGlow", scene, {
      mainTextureFixedSize: isSmallScreen() ? 384 : 768,
      blurKernelSize: 48
    });
    glow.intensity = 0.58;

    const ambient = new BABYLON.HemisphericLight("ambient", new BABYLON.Vector3(0, 1, 0), scene);
    ambient.intensity = 0.65;
    ambient.diffuse = primary;
    const key = new BABYLON.PointLight("keyLight", new BABYLON.Vector3(-3, 4, 5), scene);
    key.diffuse = secondary;
    key.intensity = 65;
    const rim = new BABYLON.PointLight("rimLight", new BABYLON.Vector3(5, -2, 4), scene);
    rim.diffuse = accent;
    rim.intensity = 42;

    const makeMat = (name, color, emissiveScale = 0.35) => {
      const material = new BABYLON.StandardMaterial(name, scene);
      material.diffuseColor = color.scale(0.55);
      material.emissiveColor = color.scale(emissiveScale);
      material.specularColor = color;
      material.alpha = 0.96;
      return material;
    };

    const coreMat = makeMat("coreMat", primary, 0.62);
    const nodeMat = makeMat("nodeMat", secondary, 0.42);
    const shieldMat = makeMat("shieldMat", accent, 0.28);
    shieldMat.alpha = 0.46;
    const deployMat = makeMat("deployMat", warning, 0.36);

    const root = new BABYLON.TransformNode("factoryRoot", scene);
    const core = BABYLON.MeshBuilder.CreatePolyhedron("apiCore", { type: 2, size: 1.72 }, scene);
    core.material = coreMat;
    core.parent = root;
    core.position.y = 0.22;

    const torusA = BABYLON.MeshBuilder.CreateTorus("shieldRingA", { diameter: 4.1, thickness: 0.035, tessellation: 128 }, scene);
    torusA.material = shieldMat;
    torusA.parent = root;
    torusA.rotation.x = Math.PI / 2.45;
    const torusB = BABYLON.MeshBuilder.CreateTorus("shieldRingB", { diameter: 5.4, thickness: 0.025, tessellation: 128 }, scene);
    torusB.material = shieldMat;
    torusB.parent = root;
    torusB.rotation.y = Math.PI / 2.25;

    const positions = [
      [-4.2, -1.45, 0.35],
      [-2.05, 1.34, -0.62],
      [0, -1.88, 0.78],
      [2.05, 1.34, -0.62],
      [4.2, -1.45, 0.35]
    ];
    const nodes = positions.map((position, index) => {
      const mesh = index % 2
        ? BABYLON.MeshBuilder.CreateSphere(`factoryNode${index}`, { diameter: 0.84, segments: 24 }, scene)
        : BABYLON.MeshBuilder.CreateBox(`factoryNode${index}`, { size: 0.92 }, scene);
      mesh.position = new BABYLON.Vector3(position[0], position[1], position[2]);
      mesh.metadata = { step: index, baseY: position[1] };
      mesh.material = index === 4 ? deployMat : nodeMat;
      mesh.parent = root;
      mesh.actionManager = new BABYLON.ActionManager(scene);
      mesh.actionManager.registerAction(new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, () => renderStage(index)));
      return mesh;
    });

    nodes.forEach((node, index) => {
      const line = BABYLON.MeshBuilder.CreateLines(`pipeline${index}`, {
        points: [
          node.position,
          BABYLON.Vector3.Lerp(node.position, core.position, 0.5).add(new BABYLON.Vector3(0, 0.45, 0.3)),
          core.position
        ],
        updatable: false
      }, scene);
      line.color = index <= state.activeStep ? secondary : primary;
      line.parent = root;
    });

    const field = new BABYLON.TransformNode("fieldParticles", scene);
    field.parent = root;
    const particleMaterial = makeMat("particleMat", primary, 0.7);
    const particleSource = BABYLON.MeshBuilder.CreateSphere("particleSource", { diameter: 0.045, segments: 8 }, scene);
    particleSource.material = particleMaterial;
    particleSource.isVisible = false;
    const particles = [];
    for (let index = 0; index < 90; index += 1) {
      const particle = particleSource.createInstance(`energyParticle${index}`);
      const radius = 3.2 + Math.random() * 3.6;
      const angle = Math.random() * Math.PI * 2;
      particle.position = new BABYLON.Vector3(Math.cos(angle) * radius, (Math.random() - 0.5) * 4.4, Math.sin(angle) * radius);
      particle.metadata = { radius, angle, speed: 0.12 + Math.random() * 0.28 };
      particle.parent = field;
      particles.push(particle);
    }

    function setBabylonMode(mode) {
      const colorMap = {
        core: [primary, secondary, accent],
        security: [secondary, accent, warning],
        deploy: [warning, primary, secondary]
      };
      const [a, b, c] = colorMap[mode] || colorMap.core;
      coreMat.diffuseColor = a.scale(0.55);
      coreMat.emissiveColor = a.scale(0.62);
      nodeMat.diffuseColor = b.scale(0.55);
      nodeMat.emissiveColor = b.scale(0.42);
      shieldMat.diffuseColor = c.scale(0.5);
      shieldMat.emissiveColor = c.scale(0.28);
      deployMat.diffuseColor = a.scale(0.5);
      deployMat.emissiveColor = a.scale(0.36);
      glow.intensity = mode === "security" ? 0.72 : mode === "deploy" ? 0.66 : 0.58;
    }

    window.apiFactorySceneUpdate = setBabylonMode;
    lab.classList.add("three-ready");
    setBabylonMode(state.sceneMode);

    scene.onBeforeRenderObservable.add(() => {
      const seconds = performance.now() * 0.001;
      root.rotation.y = (state.mouseX - 0.5) * 0.5 + Math.sin(seconds * 0.22) * 0.15;
      root.rotation.x = (0.5 - state.mouseY) * 0.22;
      core.rotation.x += 0.009;
      core.rotation.y += 0.012;
      core.scaling.setAll(1 + Math.sin(seconds * 2.1) * 0.035);
      torusA.rotation.z += 0.006;
      torusB.rotation.z -= 0.004;
      nodes.forEach((node, index) => {
        const active = index <= state.activeStep;
        node.position.y = node.metadata.baseY + Math.sin(seconds * 1.8 + index) * 0.14 + (active ? 0.12 : 0);
        node.rotation.x += 0.008;
        node.rotation.y += 0.012;
        node.scaling.setAll(active ? 1.16 : 0.92);
      });
      particles.forEach((particle) => {
        particle.metadata.angle += particle.metadata.speed * 0.008;
        particle.position.x = Math.cos(particle.metadata.angle) * particle.metadata.radius;
        particle.position.z = Math.sin(particle.metadata.angle) * particle.metadata.radius;
      });
    });

    watchVisibility(canvas);
    engine.runRenderLoop(() => {
      if (state.isVisible && !offscreenElements.has(canvas)) scene.render();
    });
    window.addEventListener("resize", () => engine.resize());
    window.addEventListener("beforeunload", () => {
      scene.dispose();
      engine.dispose();
    });
  } catch (error) {
    useFallback();
  }
}

function initFactoryCanvas() {
  const canvas = document.querySelector("#factoryCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  watchVisibility(canvas);
  const primary = cssRgb("--primary-rgb", "71, 231, 255");
  const secondary = cssRgb("--secondary-rgb", "66, 255, 180");
  const accent = cssRgb("--accent-rgb", "176, 140, 255");
  const draw = (time) => {
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, `rgba(${primary}, 0.16)`);
    gradient.addColorStop(0.5, `rgba(${secondary}, 0.08)`);
    gradient.addColorStop(1, `rgba(${accent}, 0.12)`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    const y = height * 0.42;
    const gap = width / (workflowSteps.length + 1);
    const pulse = (Math.sin(time * 0.004) + 1) / 2;
    ctx.lineWidth = 3;
    ctx.strokeStyle = `rgba(${primary}, 0.34)`;
    ctx.beginPath();
    for (let i = 0; i < workflowSteps.length; i++) {
      const x = gap * (i + 1);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (let i = 0; i < workflowSteps.length; i++) {
      const x = gap * (i + 1);
      const active = i <= state.activeStep;
      const radius = active ? 36 + pulse * 5 : 26;
      ctx.fillStyle = active ? `rgba(${secondary}, 0.2)` : "rgba(255, 255, 255, 0.07)";
      ctx.strokeStyle = active ? `rgba(${secondary}, 0.9)` : "rgba(151, 187, 220, 0.3)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y + Math.sin(time * 0.002 + i) * 16, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = active ? getComputedStyle(document.documentElement).getPropertyValue("--green").trim() : "#a8b8c7";
      ctx.font = "700 15px ui-sans-serif, system-ui";
      ctx.textAlign = "center";
      ctx.fillText(String(i + 1).padStart(2, "0"), x, y + 5 + Math.sin(time * 0.002 + i) * 16);
    }
    const activeX = gap * (state.activeStep + 1);
    ctx.fillStyle = `rgba(${primary}, 0.85)`;
    ctx.beginPath();
    ctx.arc(activeX + Math.cos(time * 0.006) * 52, y - 84 + Math.sin(time * 0.006) * 18, 7, 0, Math.PI * 2);
    ctx.fill();
    queueFrame(draw, canvas);
  };
  queueFrame(draw, canvas);
}

document.addEventListener("DOMContentLoaded", () => {
  initRotatingBackdrop();
  initMenu();
  initThemeStrip();
  initPointerTracking();
  initScrollProgress();
  initRevealMotion();
  initStageControls();
  initSceneControls();
  initProofCards();
  initOfferCards();
  initDailySignal();
  initProjects();
  initMetrics();
  initWebGL();
  loadBabylonScene();
  initFactoryCanvas();
  initTiltCards();
  initMagneticButtons();
  renderStage(0);
});
