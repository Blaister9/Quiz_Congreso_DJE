const CATS = [
  { name: "Defensa Jurídica Nacional", icon: "legal", label: "Dirección de Defensa Jurídica Nacional", shortLabel: "Defensa Nacional" },
  { name: "Defensa Jurídica Internacional", icon: "globe", label: "Dirección de Defensa Jurídica Internacional", shortLabel: "Defensa Internacional" },
  { name: "Gestión de la Información", icon: "data", label: "Dirección de Gestión de la Información", shortLabel: "Gestión de Información" },
  { name: "Políticas y Estrategias", icon: "strategy", label: "Dirección de Políticas y Estrategias", shortLabel: "Políticas y Estrategias" },
  { name: "Asesoría Legal", icon: "advisory", label: "Dirección de Asesoría Legal", shortLabel: "Asesoría Legal" },
];

const QDB = {
  "Defensa Jurídica Nacional": [
    { t: "La Dirección de Defensa Jurídica Nacional tiene la función de representar al Estado únicamente en procesos de carácter judicial, estando legalmente impedida para intervenir en trámites o actuaciones de naturaleza administrativa.", a: false },
    { t: "La Dirección de Defensa Jurídica Nacional prioriza los procesos judiciales y administrativos estratégicos basándose en su alto impacto fiscal, patrimonial o jurídico.", a: true },
    { t: "La Dirección de Defensa Jurídica Nacional interviene de forma exclusiva en casos de baja cuantía monetaria, rechazando participar en litigios que puedan sentar precedentes judiciales definitivos.", a: false },
    { t: "La Dirección de Defensa Jurídica Nacional puede asumir la representación judicial de las entidades públicas actuando directamente en calidad de apoderados.", a: true },
    { t: "Cuando los funcionarios de la Dirección de Defensa Jurídica Nacional asisten a los comités de conciliación de las entidades públicas, participan únicamente con derecho a voz, pero están privados de ejercer el derecho al voto.", a: false },
    { t: "La Dirección de Defensa Jurídica Nacional se encarga de emitir conceptos previos sobre la procedencia del mecanismo de extensión de jurisprudencia en los asuntos sometidos a conocimiento del Consejo de Estado.", a: true },
    { t: "La Dirección de Defensa Jurídica Nacional supervisa el ejercicio adecuado de la acción de repetición y emite instrucciones para que las entidades inicien los procesos conforme a la ley.", a: true },
    { t: "La Dirección de Defensa Jurídica Nacional dirige sus servicios exclusivamente a corporaciones privadas, sin intervenir en favor de entidades públicas u organismos estatales.", a: false },
    { t: "La Dirección de Defensa Jurídica Nacional carece de facultad para emitir instrucciones a las entidades del orden nacional en lo referente al inicio de acciones de repetición.", a: false },
    { t: "El objetivo final del trabajo de la Dirección de Defensa Jurídica Nacional en los litigios es reducir el impacto de las demandas contra el Estado, protegiendo así los recursos públicos.", a: true },
    { t: "La participación de la Dirección de Defensa Jurídica Nacional en los comités de conciliación de las entidades públicas busca contribuir a la toma de decisiones estratégicas para la defensa jurídica del Estado.", a: true },
    { t: "Los conceptos previos sobre extensión de jurisprudencia que emite la Dirección de Defensa Jurídica Nacional corresponden a casos sometidos al conocimiento del Consejo de Estado.", a: true },
    { t: "La Dirección de Defensa Jurídica Nacional formula recomendaciones de defensa en procesos judiciales y administrativos estratégicos de alto impacto fiscal, patrimonial o jurídico.", a: true },
    { t: "La Dirección de Defensa Jurídica Nacional es la dependencia encargada de asumir y coordinar la defensa jurídica del Estado colombiano ante instancias internacionales.", a: false },
  ],
  "Defensa Jurídica Internacional": [
    { t: "La Dirección de Defensa Jurídica Internacional limita su actuación a controversias de arbitrajes comerciales internacionales y no interviene en asuntos relacionados con derechos humanos.", a: false },
    { t: "Es función de la Dirección de Defensa Jurídica Internacional representar al Estado en todas las etapas de disputas relacionadas con obligaciones derivadas de tratados en materia de inversión.", a: true },
    { t: "La Dirección de Defensa Jurídica Internacional tiene competencia para actuar ante la Corte Penal Internacional cuando sea necesario invocar el principio de complementariedad u otras causas de defensa.", a: true },
    { t: "La Dirección de Defensa Jurídica Internacional interviene en la defensa del Estado únicamente en denuncias internacionales que se encuentren en fase inicial, perdiendo competencia si el caso llega a una etapa avanzada ante los órganos del SIDH.", a: false },
    { t: "La Dirección de Defensa Jurídica Internacional promueve el mecanismo de Solución Amistosa con el fin de asegurar el fortalecimiento, respeto y garantía de las víctimas de graves violaciones de los Derechos Humanos.", a: true },
    { t: "Las estrategias de litigio internacional de la ANDJE buscan soluciones jurídicas integrales frente a las controversias en las que interviene el Estado colombiano.", a: true },
    { t: "La Dirección de Defensa Jurídica Internacional ostenta la facultad exclusiva de asumir y coordinar la defensa del Estado colombiano en el escenario internacional ante los litigios relativos a arbitrajes internacionales de inversión.", a: true },
    { t: "En las controversias internacionales de inversión, la Dirección de Defensa Jurídica Internacional interviene como un observador neutral, estando impedida para ejercer la representación directa del Estado colombiano.", a: false },
    { t: "La invocación del principio de complementariedad puede hacer parte de la actuación de la Dirección de Defensa Jurídica Internacional ante la Corte Penal Internacional.", a: true },
    { t: "La Dirección de Defensa Jurídica Internacional interviene en la defensa del Estado colombiano en peticiones y casos que hacen parte del portafolio de Colombia ante el Sistema Interamericano de Derechos Humanos.", a: true },
    { t: "El Mecanismo de Solución Amistosa promovido por la Dirección de Defensa Jurídica Internacional excluye la protección de los derechos de las víctimas.", a: false },
    { t: "La Dirección de Defensa Jurídica Internacional representa al Estado colombiano en procesos ordinarios nacionales tramitados ante jueces administrativos locales.", a: false },
    { t: "El servicio de defensa frente a controversias internacionales de inversión abarca las disputas que nacen de obligaciones derivadas de tratados en materia de inversión ratificados por Colombia.", a: true },
    { t: "La Dirección de Defensa Jurídica Internacional carece de facultades de coordinación, por lo que cada entidad pública debe defenderse autónomamente en el exterior sin directrices unificadas.", a: false },
    { t: "La intervención de la ANDJE ante el Sistema Interamericano de Derechos Humanos es una de las líneas de servicio formalmente dispuestas en el portafolio de la Dirección de Defensa Jurídica Internacional.", a: true },
  ],
  "Gestión de la Información": [
    { t: "La Dirección de Gestión de la Información gestiona y optimiza el sistema eKOGUI, garantizando su acceso, disponibilidad, evolución y alineación con las necesidades de litigiosidad de las entidades públicas de orden nacional y territorial.", a: true },
    { t: "La Dirección de Gestión de la Información promueve la calidad, oportunidad y actualización de la información litigiosa de las entidades vinculadas a eKOGUI, y fortalece dicha información mediante la definición de lineamientos, ejecución de validaciones y modificaciones de datos litigiosos reportados en el sistema.", a: true },
    { t: "La Dirección de Gestión de la Información fortalece las capacidades e impulsa el uso efectivo del eKOGUI mediante acompañamiento, tutorías y estrategias de apropiación dirigidas a las entidades usuarias del sistema.", a: true },
    { t: "La Dirección de Gestión de la Información facilita la consulta de datos estratégicos sobre la litigiosidad nacional a través del Micrositio de Estadísticas, que incluye el Observatorio de Litigiosidad, el Informe de Litigiosidad Nacional y reportes interactivos segmentados por entidades, sectores y seccionales.", a: true },
    { t: "La Dirección de Gestión de la Información brinda soporte integral a los usuarios de eKOGUI a través de canales exclusivos de atención, entre ellos el correo electrónico soporte.ekogui@defensajuridica.gov.co.", a: true },
    { t: "La Dirección de Gestión de la Información transforma los datos en información estratégica mediante el uso de inteligencia artificial y herramientas de inteligencia de negocios, con el fin de fortalecer la toma de decisiones del ciclo de defensa jurídica.", a: true },
    { t: "El soporte integral al usuario eKOGUI se presta a través de canales exclusivos de atención, entre ellos el chat, el correo electrónico y la línea telefónica.", a: true },
    { t: "El portafolio establece que eKOGUI incorpora herramientas de inteligencia artificial para realizar de manera autónoma el registro y actualización de la información litigiosa de las entidades públicas.", a: false },
    { t: "Los informes y reportes de litigiosidad facilitados por la Dirección de Gestión de la Información únicamente contienen información del orden territorial, excluyendo los datos consolidados del orden nacional.", a: false },
    { t: "En el portafolio de la Dirección de Gestión de la Información, eKOGUI es identificado como el Sistema Único de Información de la Actividad Litigiosa del Estado.", a: true },
    { t: "Entre los canales de atención y consulta incluidos en el portafolio se encuentran el Portal eKOGUI y el Portal estadístico.", a: true },
    { t: "Las estrategias de apropiación del eKOGUI se limitan exclusivamente a la entrega de material informativo, sin contemplar acompañamiento ni tutorías a los usuarios.", a: false },
    { t: "El uso de inteligencia artificial en los servicios de información de la Dirección de Gestión de la Información tiene como finalidad exclusiva el archivo y almacenamiento de expedientes históricos digitalizados.", a: false },
  ],
  "Políticas y Estrategias": [
    { t: "La Dirección de Políticas y Estrategias proyecta lineamientos estratégicos dirigidos a las entidades públicas del orden nacional y territorial, orientados a la prevención del daño antijurídico, la conciliación y/o la defensa jurídica del Estado.", a: true },
    { t: "La Dirección de Políticas y Estrategias para la Defensa Jurídica expide la metodología para la formulación, aprobación, implementación y seguimiento de las Políticas de Prevención del Daño Antijurídico - PPDA.", a: true },
    { t: "El Diplomado en Gerencia Jurídica Pública es un programa virtual y gratuito, con certificación de 120 horas.", a: true },
    { t: "Los cursos virtuales en defensa jurídica del Estado están disponibles únicamente en horario laboral y requieren admisión previa.", a: false },
    { t: "La Dirección de Políticas y Estrategias para la Defensa Jurídica analiza proyectos normativos relevantes con el propósito de prevenir el daño antijurídico.", a: true },
    { t: "Las líneas jurisprudenciales de la Dirección de Políticas y Estrategias consisten en analizar y sistematizar sentencias relevantes sobre una misma causa litigiosa, identificando criterios comunes, tendencias decisionales y reglas aplicables para fortalecer la defensa jurídica del Estado.", a: true },
    { t: "La Dirección de Políticas y Estrategias para la Defensa Jurídica realiza el acompañamiento a la Política de Defensa Jurídica del MIPG que se evalúa a través del FURAG.", a: true },
    { t: "El Modelo de Gestión por Resultados evalúa el desempeño de las entidades públicas en el Ciclo de Defensa Jurídica del Estado.", a: true },
    { t: "Los ejes estratégicos de la Dirección de Políticas y Estrategias para la Defensa Jurídica se limitan exclusivamente a la defensa judicial, excluyendo la prevención del daño antijurídico y la gestión extrajudicial.", a: false },
    { t: "El fin de la formulación de las Políticas de Prevención del Daño Antijurídico - PPDA es proteger los recursos del Estado.", a: true },
    { t: "Además de los cursos virtuales, la Dirección de Políticas y Estrategias realiza Jornadas de capacitación que incluyen conferencias abiertas y sesiones personalizadas.", a: true },
  ],
  "Asesoría Legal": [
    { t: "La Dirección de Asesoría Legal asesora a las entidades públicas desde un enfoque punitivo y sancionatorio, omitiendo la prevención del daño antijurídico.", a: false },
    { t: "La Dirección de Asesoría Legal puede asumir la asesoría jurídica de particulares en trámites personales, como reclamaciones privadas sin relación con intereses del Estado.", a: false },
    { t: "El servicio de Asesoría Legal se presta a través de tres modalidades: asistencia, asesoría y acompañamiento.", a: true },
    { t: "La modalidad de asistencia está prevista para atender consultas de baja complejidad.", a: true },
    { t: "La modalidad de asesoría está orientada a asuntos jurídicos de mediana y alta complejidad.", a: true },
    { t: "La modalidad de acompañamiento consiste en una asesoría integral y continua para problemáticas jurídicas complejas.", a: true },
    { t: "Las solicitudes de asesoría serán atendidas por la ANDJE dentro de un término máximo de treinta (30) días hábiles contados a partir de su radicación.", a: true },
    { t: "El servicio de 'Mediación' de la Dirección de Asesoría Legal busca facilitar de forma técnica y autocompositiva la solución extrajudicial de conflictos surgidos entre entidades públicas.", a: true },
    { t: "La Dirección de Asesoría Legal realiza un análisis técnico y detallado respecto de los supuestos fácticos para la aplicación de sentencias de unificación en casos análogos.", a: false },
    { t: "La Dirección de Asesoría Legal puede formular consultas ante la Sala de Consulta y Servicio Civil del Consejo de Estado para resolver o prevenir conflictos que versen sobre asuntos de puro derecho entre entidades públicas.", a: true },
    { t: "Los requisitos para acceder al servicio de mediación son presentar la solicitud y contar con la autorización del Comité de Conciliación.", a: true },
  ],
};

const STORAGE_KEYS = {
  regs: "djeFair3_regs",
  scores: "djeFair3_scores",
  music: "djeFair3_musicEnabled",
};
const TIMER_SECS = 20;
const Q_PER_QUIZ = 3;
const CIRC = 169.65;
const state = {
  regs: [],
  scores: [],
  user: null,
  selCats: [],
  questions: [],
  qIdx: 0,
  score: 0,
  answered: false,
  timerVal: TIMER_SECS,
  timerInt: null,
  currentScreen: "home",
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const ICONS = {
  legal: ["M12 3v18", "M5 7h14", "M7 7l-4 7h8L7 7z", "M17 7l-4 7h8l-4-7z"],
  globe: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M3.6 9h16.8", "M3.6 15h16.8", "M12 3a14 14 0 0 1 0 18", "M12 3a14 14 0 0 0 0 18"],
  data: ["M4 7c0-2 16-2 16 0s-16 2-16 0z", "M4 7v5c0 2 16 2 16 0V7", "M4 12v5c0 2 16 2 16 0v-5"],
  strategy: ["M5 4h14v16H5z", "M8 8h8", "M8 12h8", "M8 16h5"],
  advisory: ["M7 4h10l3 3v13H7z", "M17 4v4h4", "M10 12h6", "M10 16h4"],
  volume: ["M4 10v4h4l5 4V6L8 10H4z", "M16 9a4 4 0 0 1 0 6", "M18.5 6.5a8 8 0 0 1 0 11"],
  muted: ["M4 10v4h4l5 4V6L8 10H4z", "M18 9l4 4", "M22 9l-4 4"],
  check: ["M20 6L9 17l-5-5"],
  x: ["M18 6L6 18", "M6 6l12 12"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 7v5l3 2"],
};

function makeIcon(name, className = "ui-icon") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add(...className.split(" ").filter(Boolean));
  (ICONS[name] || ICONS.check).forEach((d) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    svg.append(path);
  });
  return svg;
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function normalize(value) {
  return String(value || "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEYS.regs, JSON.stringify(state.regs));
    localStorage.setItem(STORAGE_KEYS.scores, JSON.stringify(state.scores));
  } catch (error) {
    console.warn("No fue posible guardar en localStorage.", error);
  }
}

function load() {
  try {
    state.regs = JSON.parse(localStorage.getItem(STORAGE_KEYS.regs) || "[]");
  } catch {
    state.regs = [];
  }
  try {
    state.scores = JSON.parse(localStorage.getItem(STORAGE_KEYS.scores) || "[]");
  } catch {
    state.scores = [];
  }
}

function clearTransientState() {
  stopTimer();
  state.user = null;
  state.selCats = [];
  state.questions = [];
  state.qIdx = 0;
  state.score = 0;
  state.answered = false;
  state.timerVal = TIMER_SECS;
  updateCategoriesUI();
  setText("live-score", "0");
  setText("live-total", String(Q_PER_QUIZ));
}

function resetAll() {
  state.regs = [];
  state.scores = [];
  clearTransientState();
  try {
    localStorage.removeItem(STORAGE_KEYS.regs);
    localStorage.removeItem(STORAGE_KEYS.scores);
  } catch (error) {
    console.warn("No fue posible borrar localStorage.", error);
  }
  go("home");
}

function finishRegistration() {
  clearTransientState();
  $("#register-form").reset();
  clearForm($("#register-form"));
  setText("reg-err", "");
  go("home");
}

function backTarget(screen) {
  if (screen === "quiz") return "cats";
  return "home";
}

function go(id) {
  stopTimer();
  state.currentScreen = id;
  document.body.dataset.screen = id;
  $$(".screen").forEach((screen) => {
    const active = screen.dataset.screen === id;
    screen.classList.toggle("active", active);
    screen.hidden = !active;
  });
  const backBtn = $("#back-btn");
  backBtn.hidden = id === "home";
  backBtn.setAttribute("aria-label", `Volver a ${backTarget(id) === "home" ? "inicio" : "selección de direcciones"}`);
  if (id === "lb") renderLeaderboard();
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    const active = $(`#s-${id}`);
    const firstFocusable = $("button:not([disabled]), input, [tabindex]:not([tabindex='-1'])", active);
    if (firstFocusable && id !== "home") firstFocusable.focus({ preventScroll: true });
  });
}

function clearFieldError(input) {
  input.setAttribute("aria-invalid", "false");
  const errId = input.getAttribute("aria-describedby");
  if (errId) setText(errId, "");
}

function setFieldError(input, message) {
  input.setAttribute("aria-invalid", "true");
  const errId = input.getAttribute("aria-describedby");
  if (errId) setText(errId, message);
}

function clearForm(form) {
  $$("input", form).forEach((input) => clearFieldError(input));
}

function doRegister(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const nameInput = $("#reg-name");
  const idInput = $("#reg-id");
  const name = nameInput.value.trim().replace(/\s+/g, " ");
  const id = idInput.value.trim();
  clearForm(form);
  setText("reg-err", "");

  if (!name) {
    setFieldError(nameInput, "Ingresa tu nombre completo.");
    nameInput.focus();
    return;
  }
  if (!id) {
    setFieldError(idInput, "Ingresa tu número de identificación.");
    idInput.focus();
    return;
  }
  if (state.regs.some((record) => record.id === id)) {
    setFieldError(idInput, "Este número de identificación ya está registrado.");
    idInput.focus();
    return;
  }

  const user = { name, id, ts: Date.now() };
  state.regs.push(user);
  save();
  form.reset();
  clearTransientState();
  setText("reg-ok-name", name);
  go("registered");
}

function doLogin(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const input = $("#login-id");
  const rawValue = input.value.trim().replace(/\s+/g, " ");
  const value = normalize(rawValue);
  clearForm(form);
  setText("login-err", "");

  if (!value) {
    setFieldError(input, "Ingresa tu nombre completo o número de identificación.");
    input.focus();
    return;
  }

  const idMatch = state.regs.find((record) => record.id === rawValue);
  if (idMatch) {
    form.reset();
    state.user = idMatch;
    goToQuiz();
    return;
  }

  const nameMatches = state.regs.filter((record) => normalize(record.name) === value);
  if (nameMatches.length === 1) {
    form.reset();
    state.user = nameMatches[0];
    goToQuiz();
    return;
  }

  if (nameMatches.length > 1) {
    setFieldError(input, "Hay más de un participante con ese nombre. Ingresa el número de identificación.");
    input.focus();
    return;
  }

  setFieldError(input, "No encontramos una coincidencia exacta. Ingresa tu nombre completo o número de identificación.");
  input.focus();
}

function goToQuiz() {
  if (!state.user) {
    go("login");
    return;
  }

  const played = state.scores.find((entry) => entry.id === state.user.id);
  if (played) {
    setText("already-sub", `${state.user.name} - Cédula: ${state.user.id}`);
    const score = $("#already-score");
    const big = document.createElement("div");
    const label = document.createElement("div");
    big.className = "big";
    label.className = "lbl";
    big.textContent = `${played.score}/${played.total || Q_PER_QUIZ}`;
    label.textContent = played.won ? "Participación destacada" : "Circuito completado";
    score.replaceChildren(big, label);
    go("already");
    return;
  }

  state.selCats = [];
  updateCategoriesUI();
  setText("cats-welcome", `Hola, ${state.user.name}`);
  go("cats");
}

function renderCategories() {
  const grid = $("#cats-grid");
  const buttons = CATS.map((cat, index) => {
    const button = document.createElement("button");
    const icon = document.createElement("span");
    const name = document.createElement("span");
    const check = document.createElement("span");
    button.type = "button";
    button.className = "cat-btn";
    button.id = `cat-${index}`;
    button.dataset.catIndex = String(index);
    button.setAttribute("aria-pressed", "false");
    icon.className = "cat-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.append(makeIcon(cat.icon, "ui-icon cat-svg"));
    name.className = "cat-name";
    name.textContent = cat.label;
    check.className = "cat-check";
    check.setAttribute("aria-hidden", "true");
    check.textContent = "✓";
    button.append(icon, name, check);
    return button;
  });
  grid.replaceChildren(...buttons);
}

function updateCategoriesUI(message) {
  $$(".cat-btn").forEach((button) => {
    const index = Number(button.dataset.catIndex);
    const selected = state.selCats.includes(index);
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  const count = state.selCats.length;
  setText("sel-counter", message || `${count} / 2 seleccionadas`);
  const start = $("#start-btn");
  const ready = count === 2;
  start.disabled = !ready;
  start.setAttribute("aria-disabled", String(!ready));
}

function toggleCategory(index) {
  const selected = state.selCats.includes(index);
  if (selected) {
    state.selCats = state.selCats.filter((item) => item !== index);
    updateCategoriesUI();
    return;
  }
  if (state.selCats.length >= 2) {
    updateCategoriesUI("Ya tienes 2 / 2 seleccionadas. Deselecciona una para cambiar.");
    return;
  }
  state.selCats.push(index);
  updateCategoriesUI();
}

function shuffle(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function renderQuizCategories() {
  const container = $("#q-cat-badge");
  const badges = state.selCats.map((index) => {
    const badge = document.createElement("span");
    badge.className = "quiz-cat-chip";
    badge.textContent = CATS[index].shortLabel;
    badge.setAttribute("aria-label", CATS[index].label);
    badge.title = CATS[index].label;
    return badge;
  });
  container.replaceChildren(...badges);
}

function startQuiz() {
  if (state.selCats.length !== 2) {
    updateCategoriesUI("Selecciona exactamente 2 direcciones para comenzar.");
    return;
  }
  const pool = [];
  state.selCats.forEach((catIndex) => {
    pool.push(...QDB[CATS[catIndex].name]);
  });
  state.questions = shuffle(pool).slice(0, Q_PER_QUIZ);
  state.qIdx = 0;
  state.score = 0;
  state.answered = false;
  renderQuizCategories();
  go("quiz");
  loadQuestion();
}

function loadQuestion() {
  stopTimer();
  state.answered = false;
  const question = state.questions[state.qIdx];
  const card = $(".question-card");
  const current = state.qIdx + 1;
  const total = state.questions.length;
  setText("q-num", `Pregunta ${current}`);
  setText("q-text", question.t);
  setText("q-prog-lbl", `Pregunta ${current} de ${total}`);
  $("#q-prog-fill").style.width = `${(current / total) * 100}%`;
  setText("live-score", String(state.score));
  setText("live-total", String(Q_PER_QUIZ));
  card.classList.remove("question-enter");
  void card.offsetWidth;
  card.classList.add("question-enter");
  ["btn-v", "btn-f"].forEach((id) => {
    const btn = document.getElementById(id);
    btn.disabled = false;
    btn.className = `ans-btn ${id === "btn-v" ? "ans-v" : "ans-f"}`;
  });
  $("#timer-wrap").classList.remove("urgent");
  startTimer();
}

function startTimer() {
  state.timerVal = TIMER_SECS;
  updateTimer(TIMER_SECS);
  state.timerInt = window.setInterval(() => {
    state.timerVal -= 1;
    updateTimer(state.timerVal);
    if (state.timerVal <= 5) $("#timer-wrap").classList.add("urgent");
    if (state.timerVal <= 0) {
      stopTimer();
      answer(null);
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInt) {
    window.clearInterval(state.timerInt);
    state.timerInt = null;
  }
}

function updateTimer(value) {
  const safeValue = Math.max(0, value);
  const pct = safeValue / TIMER_SECS;
  const arc = $("#t-arc");
  setText("t-num", String(safeValue));
  arc.style.strokeDashoffset = String(CIRC * (1 - pct));
  arc.style.stroke = safeValue > TIMER_SECS * 0.5 ? "#ffd100" : safeValue > TIMER_SECS * 0.25 ? "#ff9500" : "#ce1126";
}

function showFeedback(type) {
  const overlay = $("#feedback-overlay");
  const content = $("#feedback-content");
  const cfg = {
    correct: { cls: "fb-correct", text: "Correcto", icon: "check" },
    wrong: { cls: "fb-wrong", text: "Revisa", icon: "x" },
    timeout: { cls: "fb-timeout", text: "Tiempo", icon: "clock" },
  };
  const feedback = cfg[type] || cfg.timeout;
  content.className = `feedback-content ${feedback.cls}`;
  const label = document.createElement("span");
  label.textContent = feedback.text;
  content.replaceChildren(makeIcon(feedback.icon, "ui-icon feedback-icon"), label);
  overlay.classList.remove("show");
  void overlay.offsetWidth;
  overlay.classList.add("show");
  window.setTimeout(() => overlay.classList.remove("show"), 1000);
}

function answer(userAnswer) {
  if (state.answered) return;
  state.answered = true;
  stopTimer();
  const question = state.questions[state.qIdx];
  const correct = userAnswer === question.a;
  if (correct) state.score += 1;

  const trueBtn = $("#btn-v");
  const falseBtn = $("#btn-f");
  trueBtn.disabled = true;
  falseBtn.disabled = true;

  if (userAnswer === true) trueBtn.className = correct ? "ans-btn correct" : "ans-btn wrong";
  if (userAnswer === false) falseBtn.className = correct ? "ans-btn correct" : "ans-btn wrong";
  if (question.a === true && userAnswer !== true) trueBtn.className = "ans-btn reveal";
  if (question.a === false && userAnswer !== false) falseBtn.className = "ans-btn reveal";

  setText("live-score", String(state.score));
  setText("live-total", String(Q_PER_QUIZ));
  showFeedback(userAnswer === null ? "timeout" : correct ? "correct" : "wrong");

  window.setTimeout(() => {
    state.qIdx += 1;
    if (state.qIdx >= state.questions.length) finishQuiz();
    else loadQuestion();
  }, 1500);
}

function finishQuiz() {
  const score = state.score;
  const won = score >= 2;
  const cats = state.selCats.map((index) => CATS[index].label).join(" & ");
  state.scores.push({
    name: state.user.name,
    id: state.user.id,
    score,
    total: Q_PER_QUIZ,
    cats,
    won,
    ts: Date.now(),
  });
  save();

  if (won) {
    setText("win-score-sm", `Puntaje: ${score} / ${Q_PER_QUIZ}`);
    go("win");
    launchFireworks();
    playWinSound();
    buildSparks("sparks-win");
  } else {
    setText("lose-score-sm", `Puntaje: ${score} / ${Q_PER_QUIZ}`);
    go("lose");
    playCompletionSound();
  }
}

function renderLeaderboard() {
  const list = $("#lb-list");
  const rows = [...state.scores].sort((a, b) => b.score - a.score || a.ts - b.ts).slice(0, 25);
  if (!rows.length) {
    const empty = document.createElement("div");
    empty.className = "lb-empty";
    empty.textContent = "Aún no hay puntajes registrados.";
    list.replaceChildren(empty);
    return;
  }

  const nodes = rows.map((entry, index) => {
    const row = document.createElement("article");
    const rank = document.createElement("div");
    const info = document.createElement("div");
    const nameLine = document.createElement("div");
    const name = document.createElement("div");
    const result = document.createElement("span");
    const cats = document.createElement("div");
    const score = document.createElement("div");

    row.className = "lb-row";
    rank.className = `lb-rank ${index === 0 ? "r1" : index === 1 ? "r2" : index === 2 ? "r3" : ""}`;
    info.className = "lb-info";
    nameLine.className = "lb-name-line";
    name.className = "lb-name";
    result.className = `lb-result ${entry.won ? "lb-win" : "lb-lose"}`;
    cats.className = "lb-cat";
    score.className = "lb-score";

    rank.textContent = String(index + 1);
    name.textContent = entry.name || "Participante";
    result.textContent = entry.won ? "Destacado" : "Completado";
    cats.textContent = entry.cats || "Sin direcciones registradas";
    score.textContent = `${entry.score}/${entry.total || Q_PER_QUIZ}`;

    nameLine.append(name, result);
    info.append(nameLine, cats);
    row.append(rank, info, score);
    return row;
  });
  list.replaceChildren(...nodes);
}

function launchFireworks() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const container = $("#confetti");
  container.replaceChildren();
  const colors = ["#ffd100", "#003087", "#ce1126", "#00a651", "#00d4ff", "#ffffff"];
  const count = Math.min(80, Math.max(36, Math.floor(window.innerWidth / 12)));
  for (let i = 0; i < count; i += 1) {
    const particle = document.createElement("div");
    const size = 5 + Math.random() * 8;
    particle.className = "cp";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = colors[i % colors.length];
    particle.style.borderRadius = Math.random() > 0.5 ? "50%" : "3px";
    particle.style.animationDuration = `${1.4 + Math.random() * 1.7}s`;
    particle.style.animationDelay = `${Math.random() * 0.45}s`;
    container.appendChild(particle);
  }
  for (let i = 0; i < 4; i += 1) {
    window.setTimeout(() => launchBurst(12 + Math.random() * 76, 12 + Math.random() * 55), i * 230);
  }
  window.setTimeout(() => container.replaceChildren(), 4400);
}

function launchBurst(cx, cy) {
  const container = $("#confetti");
  const colors = ["#ffd100", "#00d4ff", "#ce1126", "#00a651", "#ffffff"];
  for (let i = 0; i < 16; i += 1) {
    const angle = (i / 16) * Math.PI * 2;
    const dist = 54 + Math.random() * 105;
    const particle = document.createElement("div");
    particle.className = "cp";
    particle.style.left = `${cx}%`;
    particle.style.top = `${cy}%`;
    particle.style.width = "8px";
    particle.style.height = "8px";
    particle.style.borderRadius = "50%";
    particle.style.background = colors[i % colors.length];
    particle.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    particle.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    particle.style.animation = "burst 820ms ease-out forwards";
    container.appendChild(particle);
  }
}

function buildSparks(id) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const container = document.getElementById(id);
  if (!container) return;
  const colors = ["#ffd100", "#ffffff", "#00d4ff"];
  const sparks = Array.from({ length: 14 }, (_, i) => {
    const spark = document.createElement("div");
    const size = 4 + Math.random() * 5;
    spark.className = "spark";
    spark.style.left = `${Math.random() * 100}%`;
    spark.style.top = `${Math.random() * 100}%`;
    spark.style.width = `${size}px`;
    spark.style.height = `${size}px`;
    spark.style.borderRadius = "50%";
    spark.style.background = colors[i % colors.length];
    spark.style.setProperty("--tx", `${(Math.random() - 0.5) * 160}px`);
    spark.style.setProperty("--ty", `${(Math.random() - 0.5) * 160}px`);
    spark.style.setProperty("--d", `${0.65 + Math.random() * 0.8}s`);
    spark.style.setProperty("--delay", `${Math.random() * 0.35}s`);
    return spark;
  });
  container.replaceChildren(...sparks);
}

let audioCtx = null;
let masterGain = null;
let musicPlaying = false;
let musicEnabled = true;
let nextMusicTime = 0;
let musicTimer = null;
let musicUnlockListening = false;
const MUSIC_UNLOCK_EVENTS = ["click", "pointerdown", "touchstart", "keydown"];
const NOTES = { A2: 110, C3: 130.81, D3: 146.83, E3: 164.81, G3: 196, A3: 220 };
const CHORDS = [
  [NOTES.A2, NOTES.C3, NOTES.E3, NOTES.A3],
  [NOTES.G3 * 0.75, NOTES.C3, NOTES.D3, NOTES.G3],
  [NOTES.E3 * 0.5, NOTES.A2, NOTES.C3, NOTES.E3],
  [NOTES.A2 * 0.75, NOTES.D3, NOTES.E3, NOTES.A3],
];

function initAudio() {
  if (audioCtx) return;
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.07;
  masterGain.connect(audioCtx.destination);
}

function loadMusicPreference() {
  try {
    musicEnabled = localStorage.getItem(STORAGE_KEYS.music) !== "false";
  } catch {
    musicEnabled = true;
  }
}

function saveMusicPreference() {
  try {
    localStorage.setItem(STORAGE_KEYS.music, String(musicEnabled));
  } catch (error) {
    console.warn("No fue posible guardar la preferencia de música.", error);
  }
}

function scheduleNote(freq, start, duration, type = "sine", gainValue = 0.28) {
  const oscillator = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(gainValue, start + 0.08);
  gain.gain.linearRampToValueAtTime(gainValue * 0.65, start + duration * 0.74);
  gain.gain.linearRampToValueAtTime(0, start + duration);
  oscillator.connect(gain);
  gain.connect(masterGain);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.08);
}

function scheduleBar(time) {
  const beat = 0.55;
  CHORDS.forEach((chord, bar) => {
    chord.forEach((freq) => scheduleNote(freq, time + bar * beat * 4, beat * 3.5));
    const top = chord[chord.length - 1] * 2;
    for (let i = 0; i < 4; i += 1) {
      scheduleNote((top * (i % 2 === 0 ? 1 : 0.75)) / 2, time + bar * beat * 4 + i * beat, beat * 0.45, "triangle", 0.18);
    }
  });
  return time + CHORDS.length * beat * 4;
}

function scheduleMusic() {
  if (!musicEnabled || !musicPlaying || !audioCtx || audioCtx.state !== "running") {
    musicTimer = null;
    return;
  }
  while (nextMusicTime < audioCtx.currentTime + 2) {
    nextMusicTime = scheduleBar(nextMusicTime);
  }
  musicTimer = window.setTimeout(scheduleMusic, 500);
}

function updateMusicButton() {
  const button = $("#music-btn");
  const icon = $("#music-icon");
  const label = musicEnabled ? "Desactivar música" : "Activar música";
  button.setAttribute("aria-pressed", String(musicEnabled));
  button.setAttribute("aria-label", label);
  button.title = label;
  icon.replaceChildren(makeIcon(musicEnabled ? "volume" : "muted"));
}

function clearMusicUnlockListeners() {
  if (!musicUnlockListening) return;
  MUSIC_UNLOCK_EVENTS.forEach((eventName) => {
    window.removeEventListener(eventName, handleFirstMusicInteraction, true);
  });
  musicUnlockListening = false;
}

function waitForFirstMusicInteraction() {
  if (musicUnlockListening || !musicEnabled) return;
  musicUnlockListening = true;
  MUSIC_UNLOCK_EVENTS.forEach((eventName) => {
    window.addEventListener(eventName, handleFirstMusicInteraction, { capture: true, passive: true });
  });
}

function handleFirstMusicInteraction() {
  clearMusicUnlockListeners();
  startMusicIfAllowed();
}

async function startMusicIfAllowed() {
  updateMusicButton();
  if (!musicEnabled) return;
  if (musicPlaying && audioCtx?.state === "running") {
    if (!musicTimer) scheduleMusic();
    return;
  }
  try {
    initAudio();
    if (audioCtx.state === "suspended") await audioCtx.resume();
  } catch {
    waitForFirstMusicInteraction();
    return;
  }
  if (audioCtx.state !== "running") {
    waitForFirstMusicInteraction();
    return;
  }
  clearMusicUnlockListeners();
  musicPlaying = true;
  masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
  masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.07, audioCtx.currentTime + 0.2);
  if (!nextMusicTime || nextMusicTime < audioCtx.currentTime) nextMusicTime = audioCtx.currentTime;
  updateMusicButton();
  if (!musicTimer) scheduleMusic();
}

function stopAmbientMusic() {
  clearMusicUnlockListeners();
  musicPlaying = false;
  if (musicTimer) {
    window.clearTimeout(musicTimer);
    musicTimer = null;
  }
  if (masterGain && audioCtx) {
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.35);
  }
  updateMusicButton();
}

function setMusicEnabled(enabled) {
  musicEnabled = Boolean(enabled);
  saveMusicPreference();
  updateMusicButton();
  if (musicEnabled) startMusicIfAllowed();
  else stopAmbientMusic();
}

function toggleMusic() {
  setMusicEnabled(!musicEnabled);
}

function playToneSequence(freqs, type, gainValue) {
  try {
    initAudio();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const gain = audioCtx.createGain();
    gain.gain.value = gainValue;
    gain.connect(audioCtx.destination);
    freqs.forEach((freq, index) => {
      const oscillator = audioCtx.createOscillator();
      oscillator.type = type;
      oscillator.frequency.value = freq;
      oscillator.connect(gain);
      oscillator.start(audioCtx.currentTime + index * 0.13);
      oscillator.stop(audioCtx.currentTime + index * 0.13 + 0.28);
    });
  } catch (error) {
    console.warn("Audio no disponible.", error);
  }
}

function playWinSound() {
  playToneSequence([523.25, 659.25, 783.99, 1046.5], "triangle", 0.16);
}

function playCompletionSound() {
  playToneSequence([392, 440, 493.88, 523.25], "triangle", 0.1);
}

function bindEvents() {
  $$("[data-nav]").forEach((button) => {
    button.addEventListener("click", () => go(button.dataset.nav));
  });
  $("#back-btn").addEventListener("click", () => go(backTarget(state.currentScreen)));
  $("#music-btn").addEventListener("click", toggleMusic);
  $("#register-form").addEventListener("submit", doRegister);
  $("#login-form").addEventListener("submit", doLogin);
  $("#registered-finish-btn").addEventListener("click", finishRegistration);
  $("#cats-grid").addEventListener("click", (event) => {
    const button = event.target.closest(".cat-btn");
    if (!button) return;
    toggleCategory(Number(button.dataset.catIndex));
  });
  $("#start-btn").addEventListener("click", startQuiz);
  $("#btn-v").addEventListener("click", () => answer(true));
  $("#btn-f").addEventListener("click", () => answer(false));
  $("#reset-btn").addEventListener("click", () => {
    if (window.confirm("¿Borrar todos los datos del evento?")) resetAll();
  });
  $$("input").forEach((input) => {
    input.setAttribute("aria-invalid", "false");
    input.addEventListener("input", () => clearFieldError(input));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  load();
  loadMusicPreference();
  renderCategories();
  bindEvents();
  updateCategoriesUI();
  updateMusicButton();
  startMusicIfAllowed();
  go("home");
});
