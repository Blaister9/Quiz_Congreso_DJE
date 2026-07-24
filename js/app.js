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

const TIMER_SECS = 20;
const Q_PER_QUIZ = 3;
const CIRC = 169.65;
const { participantService, gameService, surveyService, prizeService, resultsService, preferenceService } = window.AppServices;
const { normalizeDocument, normalizeName, maskDocument, formatDate, formatTime, formatDuration, compareRanking } = window.AppUtils;
const state = {
  user: null,
  gameSession: null,
  selCats: [],
  questions: [],
  qIdx: 0,
  score: 0,
  answers: [],
  answered: false,
  timerVal: TIMER_SECS,
  timerInt: null,
  questionDeadlineAt: null,
  currentScreen: "home",
  isRegistering: false,
  isLoggingIn: false,
  isFinishing: false,
  results: [],
  pendingPrize: null,
  blockClicksUntil: 0,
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

function clearTransientState() {
  stopTimer();
  state.user = null;
  state.gameSession = null;
  state.selCats = [];
  state.questions = [];
  state.qIdx = 0;
  state.score = 0;
  state.answers = [];
  state.answered = false;
  state.timerVal = TIMER_SECS;
  state.questionDeadlineAt = null;
  state.isFinishing = false;
  updateCategoriesUI();
  setText("live-score", "0");
  setText("live-total", String(Q_PER_QUIZ));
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
  if (id === "results") renderResultsView();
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

function setBusy(button, busy, busyLabel) {
  if (!button) return;
  if (!button.dataset.label) button.dataset.label = button.querySelector("span")?.textContent || button.textContent;
  button.disabled = busy;
  button.setAttribute("aria-busy", String(busy));
  const label = button.querySelector("span");
  if (label) label.textContent = busy ? busyLabel : button.dataset.label;
}

async function doRegister(event) {
  event.preventDefault();
  if (state.isRegistering) return;
  const form = event.currentTarget;
  const nameInput = $("#reg-name");
  const idInput = $("#reg-id");
  const policyInput = $("#reg-policy");
  const submit = $("#register-submit");
  const name = nameInput.value.trim().replace(/\s+/g, " ");
  const documentNumber = normalizeDocument(idInput.value);
  clearForm(form);
  setText("reg-err", "");

  if (!name) {
    setFieldError(nameInput, "Ingresa tu nombre completo.");
    nameInput.focus();
    return;
  }
  if (!documentNumber) {
    setFieldError(idInput, "Ingresa tu número de identificación.");
    idInput.focus();
    return;
  }
  if (!/^\d+$/.test(documentNumber)) {
    setFieldError(idInput, "El número de identificación solo puede contener números.");
    idInput.focus();
    return;
  }
  if (!policyInput.checked) {
    setFieldError(policyInput, "Debes aceptar el tratamiento de datos para continuar.");
    policyInput.focus();
    return;
  }

  state.isRegistering = true;
  setBusy(submit, true, "Registrando...");
  try {
    await participantService.register({ name, documentNumber, dataPolicyAccepted: policyInput.checked });
    form.reset();
    clearTransientState();
    setText("reg-ok-name", name);
    await new Promise((resolve) => window.setTimeout(resolve, 350));
    state.blockClicksUntil = performance.now() + 700;
    go("registered");
  } catch (error) {
    const message = error instanceof window.AppServices.AppError ? error.message : "No fue posible completar el registro. Inténtalo nuevamente.";
    if (["DOCUMENT_REQUIRED", "DOCUMENT_INVALID", "DOCUMENT_DUPLICATE"].includes(error.code)) {
      setFieldError(idInput, message);
      idInput.focus();
    } else if (error.code === "POLICY_REQUIRED") {
      setFieldError(policyInput, message);
      policyInput.focus();
    } else {
      setText("reg-err", message);
    }
  } finally {
    state.isRegistering = false;
    setBusy(submit, false, "Registrando...");
  }
}

async function doLogin(event) {
  event.preventDefault();
  if (state.isLoggingIn) return;
  const form = event.currentTarget;
  const input = $("#login-id");
  const submit = $("#login-submit");
  const rawValue = input.value.trim().replace(/\s+/g, " ");
  clearForm(form);
  setText("login-err", "");

  if (!rawValue) {
    setFieldError(input, "Ingresa tu nombre completo o número de identificación.");
    input.focus();
    return;
  }

  state.isLoggingIn = true;
  setBusy(submit, true, "Buscando...");
  try {
    const matches = await participantService.findByLookup(rawValue);
    if (matches.length === 1) {
      form.reset();
      state.user = matches[0];
      await goToQuiz();
      return;
    }
    const message = matches.length > 1
      ? "Hay más de un participante con ese nombre. Ingresa el número de identificación."
      : "No encontramos una coincidencia exacta. Ingresa tu nombre completo o número de identificación.";
    setFieldError(input, message);
    input.focus();
  } catch {
    setText("login-err", "No fue posible consultar los participantes. Inténtalo nuevamente.");
  } finally {
    state.isLoggingIn = false;
    setBusy(submit, false, "Buscando...");
  }
}

async function goToQuiz() {
  if (!state.user) {
    go("login");
    return;
  }

  const played = await gameService.getCompletedByParticipant(state.user.id);
  if (played) {
    const survey = await surveyService.findByGameSession(played.id);
    if (!survey) {
      state.gameSession = { ...played, progress: { finished: true } };
      showFinalResult(played, false);
      return;
    }
    setText("already-sub", `${state.user.name} · Documento ${maskDocument(state.user.documentNumber)}`);
    const score = $("#already-score");
    const big = document.createElement("div");
    const label = document.createElement("div");
    big.className = "big";
    label.className = "lbl";
    big.textContent = `${played.score}/${Q_PER_QUIZ}`;
    label.textContent = played.score >= 2 ? "Participación destacada" : "Circuito completado";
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

async function persistProgress(extra = {}) {
  if (!state.gameSession?.id || state.gameSession.status === "finished") return;
  state.gameSession = await gameService.saveProgress(state.gameSession.id, {
    selectedCategories: state.selCats,
    questions: state.questions,
    questionIndex: state.qIdx,
    score: state.score,
    answers: state.answers,
    answered: state.answered,
    questionDeadlineAt: state.questionDeadlineAt,
    ...extra,
  });
}

async function startQuiz() {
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
  state.answers = [];
  state.answered = false;
  try {
    state.gameSession = await gameService.createSession(state.user.id, {
      selectedCategories: state.selCats,
      questions: state.questions,
      questionIndex: 0,
      score: 0,
      answers: [],
    });
    renderQuizCategories();
    go("quiz");
    await loadQuestion();
  } catch (error) {
    updateCategoriesUI(error.code === "GAME_ALREADY_FINISHED" ? error.message : "No fue posible crear la sesión local. Inténtalo nuevamente.");
  }
}

async function loadQuestion({ resume = false } = {}) {
  stopTimer();
  state.answered = false;
  const question = state.questions[state.qIdx];
  if (!question) {
    await finishQuiz();
    return;
  }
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
  if (!resume || !state.questionDeadlineAt) state.questionDeadlineAt = Date.now() + TIMER_SECS * 1000;
  await persistProgress({ answered: false, questionDeadlineAt: state.questionDeadlineAt });
  startTimer();
}

function startTimer() {
  const tick = () => {
    state.timerVal = Math.max(0, Math.ceil((Number(state.questionDeadlineAt) - Date.now()) / 1000));
    updateTimer(state.timerVal);
    if (state.timerVal <= 5) $("#timer-wrap").classList.add("urgent");
    if (state.timerVal <= 0) {
      stopTimer();
      answer(null);
    }
  };
  tick();
  if (state.timerVal <= 0) return;
  state.timerInt = window.setInterval(() => {
    tick();
  }, 250);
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

async function answer(userAnswer) {
  if (state.answered) return;
  state.answered = true;
  stopTimer();
  const question = state.questions[state.qIdx];
  const correct = userAnswer === question.a;
  if (correct) state.score += 1;
  state.answers.push({
    questionIndex: state.qIdx,
    answer: userAnswer,
    correct,
    answeredAt: new Date().toISOString(),
  });
  try {
    await persistProgress({ answered: true, questionDeadlineAt: null });
  } catch {
    state.answered = false;
    setText("q-prog-lbl", "No fue posible guardar el avance. Inténtalo nuevamente.");
    return;
  }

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

  window.setTimeout(async () => {
    state.qIdx += 1;
    state.questionDeadlineAt = null;
    if (state.qIdx >= state.questions.length) await finishQuiz();
    else await loadQuestion();
  }, 1500);
}

async function finishQuiz() {
  if (state.isFinishing) return;
  state.isFinishing = true;
  const score = state.score;
  try {
    const result = await gameService.finishGame(state.gameSession.id, {
      score,
      correctAnswers: score,
      incorrectAnswers: Math.max(0, Q_PER_QUIZ - score),
      categories: state.selCats.map((index) => CATS[index].label),
    });
    state.gameSession = { ...state.gameSession, ...result };
    showFinalResult(result, true);
  } catch {
    state.isFinishing = false;
    setText("q-prog-lbl", "No fue posible guardar el resultado. Inténtalo nuevamente.");
  }
}

function showFinalResult(result, celebrate) {
  const won = Number(result.score) >= 2;
  setText(won ? "win-score-sm" : "lose-score-sm", `Puntaje: ${result.score} / ${Q_PER_QUIZ}`);
  renderSurvey(won ? "win" : "lose");
  go(won ? "win" : "lose");
  if (celebrate && won) {
    launchFireworks();
    playWinSound();
    buildSparks("sparks-win");
  } else if (celebrate) {
    playCompletionSound();
  }
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text != null) element.textContent = text;
  return element;
}

function renderSurvey(resultType) {
  const mount = $(`.survey-mount[data-result="${resultType}"]`);
  const form = createElement("form", "survey-panel");
  form.dataset.surveyForm = "true";
  form.noValidate = true;
  const title = createElement("h3", null, "¿Cómo calificas tu experiencia en esta actividad?");
  const hint = createElement("p", "survey-hint", "Selecciona entre 1 y 5 estrellas. La calificación es obligatoria.");
  const stars = createElement("div", "star-rating");
  stars.setAttribute("role", "radiogroup");
  stars.setAttribute("aria-label", "Calificación de satisfacción");
  for (let rating = 1; rating <= 5; rating += 1) {
    const button = createElement("button", "star-button", "★");
    button.type = "button";
    button.dataset.rating = String(rating);
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", "false");
    button.setAttribute("aria-label", `${rating} ${rating === 1 ? "estrella" : "estrellas"}`);
    button.setAttribute("tabindex", rating === 1 ? "0" : "-1");
    stars.append(button);
  }
  const selectedText = createElement("p", "selected-rating", "Ninguna calificación seleccionada");
  selectedText.setAttribute("aria-live", "polite");
  const commentWrap = createElement("div", "field survey-comment");
  commentWrap.hidden = true;
  const label = createElement("label", null, "Cuéntanos qué podríamos mejorar.");
  label.htmlFor = `survey-comment-${resultType}`;
  const textarea = createElement("textarea");
  textarea.id = label.htmlFor;
  textarea.name = "improvementComment";
  textarea.rows = 3;
  textarea.setAttribute("aria-describedby", `survey-comment-error-${resultType}`);
  const commentError = createElement("p", "field-error");
  commentError.id = `survey-comment-error-${resultType}`;
  commentError.setAttribute("aria-live", "polite");
  commentWrap.append(label, textarea, commentError);
  const status = createElement("p", "form-status");
  status.setAttribute("aria-live", "polite");
  const submit = createElement("button", "btn btn-primary");
  submit.type = "submit";
  submit.append(createElement("span", null, "Enviar calificación"));
  form.append(title, hint, stars, selectedText, commentWrap, status, submit);
  mount.replaceChildren(form);
}

function updateSurveySelection(form, rating, focusButton = false) {
  form.dataset.rating = String(rating);
  const buttons = $$(".star-button", form);
  buttons.forEach((button) => {
    const selected = Number(button.dataset.rating) <= rating;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-checked", String(Number(button.dataset.rating) === rating));
    button.setAttribute("tabindex", Number(button.dataset.rating) === rating ? "0" : "-1");
  });
  if (focusButton) buttons[rating - 1]?.focus();
  $(".selected-rating", form).textContent = `${rating} de 5 estrellas seleccionadas`;
  const comment = $(".survey-comment", form);
  comment.hidden = rating === 5;
  const textarea = $("textarea", form);
  textarea.required = rating < 5;
  textarea.setAttribute("aria-required", String(rating < 5));
  $(".field-error", comment).textContent = "";
  $(".form-status", form).textContent = "";
  $("button[type='submit']", form).disabled = false;
}

async function submitSurvey(form) {
  if (form.dataset.submitting === "true" || form.dataset.submitted === "true") return;
  const rating = Number(form.dataset.rating || 0);
  const textarea = $("textarea", form);
  const comment = textarea.value.trim();
  const status = $(".form-status", form);
  const submit = $("button[type='submit']", form);
  status.textContent = "";
  if (!rating) {
    status.textContent = "Selecciona una calificación de 1 a 5 estrellas.";
    $(".star-button", form)?.focus();
    return;
  }
  if (rating < 5 && !comment) {
    $(".field-error", form).textContent = "Para calificaciones inferiores a 5 estrellas, cuéntanos qué podríamos mejorar.";
    textarea.focus();
    return;
  }
  form.dataset.submitting = "true";
  setBusy(submit, true, "Enviando...");
  try {
    await surveyService.saveSurvey({
      participantId: state.user.id,
      gameSessionId: state.gameSession.id,
      rating,
      improvementComment: comment,
    });
    form.dataset.submitted = "true";
    $$("button, textarea", form).forEach((control) => { control.disabled = true; });
    status.className = "survey-thanks";
    status.textContent = "Gracias por ayudarnos a mejorar esta actividad.";
    const submitLabel = submit.querySelector("span");
    if (submitLabel) submitLabel.textContent = "Encuesta enviada";
  } catch (error) {
    status.textContent = error instanceof window.AppServices.AppError ? error.message : "No fue posible guardar la encuesta. Inténtalo nuevamente.";
    form.dataset.submitting = "false";
    setBusy(submit, false, "Enviando...");
  }
}

function participationStatus(item) {
  if (item.game?.status === "finished") return { value: "finished", label: "Finalizado" };
  if (item.game?.status === "in_progress") return { value: "in_progress", label: "En curso" };
  return { value: "registered", label: "Registrado" };
}

function renderResultsSummary(results) {
  const finished = results.filter((item) => item.game?.status === "finished");
  const pendingPrizes = results.filter((item) => item.prize?.status === "pending").length;
  const ratings = results.map((item) => item.survey?.rating).filter(Number.isFinite);
  const average = ratings.length ? (ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length).toFixed(1) : "—";
  const values = [
    ["Participantes", results.length],
    ["Finalizados", finished.length],
    ["Premios pendientes", pendingPrizes],
    ["Satisfacción promedio", average === "—" ? average : `${average} / 5`],
  ];
  $("#results-summary").replaceChildren(...values.map(([label, value]) => {
    const card = createElement("article", "summary-card");
    card.append(createElement("strong", null, String(value)), createElement("span", null, label));
    return card;
  }));
}

function getFilteredResults() {
  const nameQuery = normalizeName($("#filter-name").value);
  const documentQuery = normalizeDocument($("#filter-document").value);
  const status = $("#filter-status").value;
  const prize = $("#filter-prize").value;
  const sort = $("#results-sort").value;
  const rows = state.results.filter((item) => {
    const currentStatus = participationStatus(item).value;
    const nameMatches = !nameQuery || normalizeName(item.participant.name).includes(nameQuery);
    const documentMatches = !documentQuery || item.participant.documentNumber.includes(documentQuery);
    const statusMatches = status === "all" || currentStatus === status;
    const prizeMatches = prize === "all" || item.prize?.status === prize;
    return nameMatches && documentMatches && statusMatches && prizeMatches;
  });

  rows.sort((a, b) => {
    if (sort === "time") {
      return Number(a.game?.totalTime ?? Number.MAX_SAFE_INTEGER) - Number(b.game?.totalTime ?? Number.MAX_SAFE_INTEGER)
        || compareRanking(a.game || {}, b.game || {});
    }
    if (sort === "date") return new Date(a.participant.registeredAt) - new Date(b.participant.registeredAt);
    return compareRanking(a.game || {}, b.game || {});
  });
  return rows;
}

function resultCell(text, className) {
  const cell = createElement("td", className, text == null || text === "" ? "—" : String(text));
  return cell;
}

function renderResultsRows() {
  const body = $("#results-body");
  const tableWrap = $("#results-table-wrap");
  const empty = $("#results-empty");
  const rows = getFilteredResults();
  if (!rows.length) {
    body.replaceChildren();
    tableWrap.hidden = true;
    empty.hidden = false;
    empty.textContent = state.results.length
      ? "No encontramos participantes que coincidan con la búsqueda o los filtros."
      : "Aún no existen participantes registrados en el adaptador local.";
    return;
  }

  tableWrap.hidden = false;
  empty.hidden = true;
  body.replaceChildren(...rows.map((item) => {
    const { participant, game, survey, prize, position } = item;
    const status = participationStatus(item);
    const row = document.createElement("tr");
    const finishValue = game?.finishedAt ? `${formatDate(game.finishedAt)} ${formatTime(game.finishedAt)}` : "—";
    const satisfaction = survey ? `${survey.rating} / 5` : "—";
    const prizeCell = document.createElement("td");
    if (prize) {
      const select = document.createElement("select");
      select.className = "prize-select";
      select.dataset.prizeId = prize.id;
      select.dataset.currentStatus = prize.status;
      select.setAttribute("aria-label", `Estado del premio de ${participant.name}`);
      [["pending", "Pendiente"], ["delivered", "Entregado"]].forEach(([value, label]) => {
        const option = createElement("option", null, label);
        option.value = value;
        option.selected = value === prize.status;
        select.append(option);
      });
      prizeCell.append(select);
    } else {
      prizeCell.textContent = "No aplica";
    }
    row.append(
      resultCell(participant.name, "result-name"),
      resultCell(maskDocument(participant.documentNumber), "masked-document"),
      resultCell(formatDate(participant.registeredAt)),
      resultCell(formatTime(participant.registeredAt)),
      resultCell(status.label, `status-${status.value}`),
      resultCell(game?.score),
      resultCell(game?.correctAnswers),
      resultCell(game?.incorrectAnswers),
      resultCell(formatDuration(game?.totalTime)),
      resultCell(finishValue),
      resultCell(position),
      resultCell(satisfaction),
      resultCell(survey?.improvementComment, "comment-cell"),
      prizeCell,
      resultCell(prize?.deliveredAt ? `${formatDate(prize.deliveredAt)} ${formatTime(prize.deliveredAt)}` : "—"),
    );
    return row;
  }));
}

async function renderResultsView() {
  setText("results-status", "Cargando participantes...");
  try {
    state.results = await resultsService.getResults();
    renderResultsSummary(state.results);
    renderResultsRows();
    setText("results-status", "");
  } catch {
    state.results = [];
    $("#results-table-wrap").hidden = true;
    $("#results-empty").hidden = false;
    setText("results-empty", "No fue posible cargar los participantes. Inténtalo nuevamente.");
    setText("results-status", "Error al cargar participantes.");
  }
}

async function applyPrizeStatus(select) {
  const nextStatus = select.value;
  const currentStatus = select.dataset.currentStatus;
  if (nextStatus === currentStatus) return;
  if (nextStatus === "delivered") {
    state.pendingPrize = { select, prizeId: select.dataset.prizeId };
    $("#prize-dialog").showModal();
    return;
  }
  select.disabled = true;
  try {
    await prizeService.updatePrizeStatus(select.dataset.prizeId, nextStatus);
    await renderResultsView();
  } catch {
    select.value = currentStatus;
    setText("results-status", "No fue posible cambiar el estado de premiación.");
  } finally {
    select.disabled = false;
  }
}

async function confirmPrizeDelivery() {
  const pending = state.pendingPrize;
  if (!pending) return;
  const button = $("#confirm-prize");
  pending.select.disabled = true;
  setBusy(button, true, "Guardando...");
  try {
    await prizeService.updatePrizeStatus(pending.prizeId, "delivered");
    state.pendingPrize = null;
    $("#prize-dialog").close();
    await renderResultsView();
  } catch {
    pending.select.value = pending.select.dataset.currentStatus;
    setText("results-status", "No fue posible cambiar el estado de premiación.");
  } finally {
    pending.select.disabled = false;
    setBusy(button, false, "Guardando...");
  }
}

async function exportResults() {
  const button = $("#export-results");
  setBusy(button, true, "Exportando...");
  setText("results-status", "");
  try {
    const { filename, csv } = await resultsService.exportResults();
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setText("results-status", "Exportación temporal generada correctamente.");
  } catch {
    setText("results-status", "No fue posible exportar los resultados.");
  } finally {
    setBusy(button, false, "Exportando...");
  }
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

async function loadMusicPreference() {
  try {
    musicEnabled = await preferenceService.get("musicEnabled", true);
  } catch {
    musicEnabled = true;
  }
}

async function saveMusicPreference() {
  try {
    await preferenceService.set("musicEnabled", musicEnabled);
  } catch {
    // La preferencia no es crítica para completar el flujo del quiz.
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

function handleSurveyClick(event) {
  const button = event.target.closest(".star-button");
  if (!button) return;
  updateSurveySelection(button.closest("form"), Number(button.dataset.rating));
}

function handleSurveyKeydown(event) {
  const button = event.target.closest(".star-button");
  if (!button || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const current = Number(button.dataset.rating);
  const backwards = event.key === "ArrowLeft" || event.key === "ArrowDown";
  const next = event.key === "Home" ? 1 : event.key === "End" ? 5 : Math.min(5, Math.max(1, current + (backwards ? -1 : 1)));
  updateSurveySelection(button.closest("form"), next, true);
}

async function restoreSession() {
  try {
    const session = await gameService.getActiveSession();
    if (!session) return false;
    const participants = await participantService.getAll();
    const participant = participants.find((item) => item.id === session.participantId);
    if (!participant) return false;
    state.user = participant;
    state.gameSession = session;
    if (session.status === "finished") {
      const survey = await surveyService.findByGameSession(session.id);
      if (!survey) {
        showFinalResult(session, false);
        return true;
      }
      return false;
    }
    const progress = session.progress || {};
    if (!Array.isArray(progress.questions) || !progress.questions.length) return false;
    state.selCats = progress.selectedCategories || [];
    state.questions = progress.questions;
    state.qIdx = Number(progress.questionIndex || 0);
    state.score = Number(progress.score || 0);
    state.answers = progress.answers || [];
    state.answered = Boolean(progress.answered);
    state.questionDeadlineAt = progress.questionDeadlineAt;
    if (state.answered) {
      state.qIdx += 1;
      state.questionDeadlineAt = null;
    }
    renderQuizCategories();
    updateCategoriesUI();
    setText("cats-welcome", `Hola, ${participant.name}`);
    go("quiz");
    if (state.qIdx >= state.questions.length) await finishQuiz();
    else await loadQuestion({ resume: Boolean(state.questionDeadlineAt) });
    return true;
  } catch {
    setText("login-err", "No fue posible recuperar la sesión local. Puedes ingresar nuevamente.");
    return false;
  }
}

function bindEvents() {
  document.addEventListener("click", (event) => {
    if (performance.now() < state.blockClicksUntil && !event.target.closest("#register-submit")) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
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
  $("#main-content").addEventListener("click", handleSurveyClick);
  $("#main-content").addEventListener("keydown", handleSurveyKeydown);
  $("#main-content").addEventListener("submit", (event) => {
    const form = event.target.closest("[data-survey-form]");
    if (!form) return;
    event.preventDefault();
    submitSurvey(form);
  });
  $("#results-filters").addEventListener("input", renderResultsRows);
  $("#results-filters").addEventListener("change", renderResultsRows);
  $("#results-body").addEventListener("change", (event) => {
    const select = event.target.closest(".prize-select");
    if (select) applyPrizeStatus(select);
  });
  $("#export-results").addEventListener("click", exportResults);
  $("#confirm-prize").addEventListener("click", (event) => {
    event.preventDefault();
    confirmPrizeDelivery();
  });
  $("#prize-dialog").addEventListener("close", () => {
    if (state.pendingPrize) state.pendingPrize.select.value = state.pendingPrize.select.dataset.currentStatus;
    state.pendingPrize = null;
  });
  $$("input").forEach((input) => {
    input.setAttribute("aria-invalid", "false");
    input.addEventListener("input", () => clearFieldError(input));
  });
  window.addEventListener("storage", () => {
    if (state.currentScreen === "results") renderResultsView();
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await window.AppServices.init();
  setText("data-policy-text", window.APP_CONFIG.dataPolicy.text);
  await loadMusicPreference();
  renderCategories();
  bindEvents();
  updateCategoriesUI();
  updateMusicButton();
  startMusicIfAllowed();
  const restored = await restoreSession();
  if (!restored) go("home");
});
