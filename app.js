const defaultTemplate = `# Fill in the values in English. Do not change the field names.
# Short fields: KEY: value
# Long fields: [BLOCK_NAME] ... [/BLOCK_NAME]

TEACHER:
COURSE:
DATE:
GRADE:
UNIT:
THEME:
STANDARDS:

[LEARNING_OBJECTIVES]
[/LEARNING_OBJECTIVES]

[MONDAY_FACE_TO_FACE]
[/MONDAY_FACE_TO_FACE]
[MONDAY_WHOLE_CLASS]
[/MONDAY_WHOLE_CLASS]
[MONDAY_COLLABORATIVE]
[/MONDAY_COLLABORATIVE]
[MONDAY_INDIVIDUAL]
[/MONDAY_INDIVIDUAL]
[MONDAY_DIFFERENTIATION]
[/MONDAY_DIFFERENTIATION]

[TUESDAY_FACE_TO_FACE]
[/TUESDAY_FACE_TO_FACE]
[TUESDAY_WHOLE_CLASS]
[/TUESDAY_WHOLE_CLASS]
[TUESDAY_COLLABORATIVE]
[/TUESDAY_COLLABORATIVE]
[TUESDAY_INDIVIDUAL]
[/TUESDAY_INDIVIDUAL]
[TUESDAY_DIFFERENTIATION]
[/TUESDAY_DIFFERENTIATION]

[WEDNESDAY_FACE_TO_FACE]
[/WEDNESDAY_FACE_TO_FACE]
[WEDNESDAY_WHOLE_CLASS]
[/WEDNESDAY_WHOLE_CLASS]
[WEDNESDAY_COLLABORATIVE]
[/WEDNESDAY_COLLABORATIVE]
[WEDNESDAY_INDIVIDUAL]
[/WEDNESDAY_INDIVIDUAL]
[WEDNESDAY_DIFFERENTIATION]
[/WEDNESDAY_DIFFERENTIATION]

[THURSDAY_FACE_TO_FACE]
[/THURSDAY_FACE_TO_FACE]
[THURSDAY_WHOLE_CLASS]
[/THURSDAY_WHOLE_CLASS]
[THURSDAY_COLLABORATIVE]
[/THURSDAY_COLLABORATIVE]
[THURSDAY_INDIVIDUAL]
[/THURSDAY_INDIVIDUAL]
[THURSDAY_DIFFERENTIATION]
[/THURSDAY_DIFFERENTIATION]

[FRIDAY_FACE_TO_FACE]
[/FRIDAY_FACE_TO_FACE]
[FRIDAY_WHOLE_CLASS]
[/FRIDAY_WHOLE_CLASS]
[FRIDAY_COLLABORATIVE]
[/FRIDAY_COLLABORATIVE]
[FRIDAY_INDIVIDUAL]
[/FRIDAY_INDIVIDUAL]
[FRIDAY_DIFFERENTIATION]
[/FRIDAY_DIFFERENTIATION]

[SPECIAL_WORK_ASSIGNMENTS]
[/SPECIAL_WORK_ASSIGNMENTS]

[REMINDERS]
[/REMINDERS]
`;

const completeExampleTemplate = `TEACHER: Mr. Mercado
COURSE: Physical Education
DATE: August 17 to August 21, 2026
GRADE: 5th Grade
UNIT: Locomotor skills and cooperation
THEME: Coordination, balance, and teamwork
STANDARDS: PE.5.1 Demonstrates safe movement patterns.\nPE.5.3 Cooperates and follows rules during physical activity.

[LEARNING_OBJECTIVES]
1. Perform basic movement skills with body control and safety.
2. Participate in group tasks while respecting turns, rules, and space.
3. Apply simple coordination and collaboration strategies.
[/LEARNING_OBJECTIVES]

[MONDAY_FACE_TO_FACE]
Guided warm-up and review of safety rules.
[/MONDAY_FACE_TO_FACE]
[MONDAY_WHOLE_CLASS]
Demonstration of locomotor movements, jumps, and direction changes.
[/MONDAY_WHOLE_CLASS]
[MONDAY_COLLABORATIVE]
Partners practice short passes and effective communication.
[/MONDAY_COLLABORATIVE]
[MONDAY_INDIVIDUAL]
Coordination circuit with cones and agility ladder work.
[/MONDAY_INDIVIDUAL]
[MONDAY_DIFFERENTIATION]
Adjust distance, repetitions, and visual support as needed.
[/MONDAY_DIFFERENTIATION]

[TUESDAY_FACE_TO_FACE]
Mobility routine and rhythmic activation.
[/TUESDAY_FACE_TO_FACE]
[TUESDAY_WHOLE_CLASS]
Whole-group game to develop spatial awareness and reaction time.
[/TUESDAY_WHOLE_CLASS]
[TUESDAY_COLLABORATIVE]
Small teams complete cooperative relay challenges.
[/TUESDAY_COLLABORATIVE]
[TUESDAY_INDIVIDUAL]
Practice balance, posture, and movement control.
[/TUESDAY_INDIVIDUAL]
[TUESDAY_DIFFERENTIATION]
Offer stations with low, medium, or high intensity options.
[/TUESDAY_DIFFERENTIATION]

[WEDNESDAY_FACE_TO_FACE]
Brief activation, stretching, and exercise modeling.
[/WEDNESDAY_FACE_TO_FACE]
[WEDNESDAY_WHOLE_CLASS]
Hand-eye coordination game with the full class.
[/WEDNESDAY_WHOLE_CLASS]
[WEDNESDAY_COLLABORATIVE]
Group challenge to complete movement stations.
[/WEDNESDAY_COLLABORATIVE]
[WEDNESDAY_INDIVIDUAL]
Personal record of effort and daily goals.
[/WEDNESDAY_INDIVIDUAL]
[WEDNESDAY_DIFFERENTIATION]
Extra time, verbal support, and individual demonstration.
[/WEDNESDAY_DIFFERENTIATION]

[THURSDAY_FACE_TO_FACE]
Technique review and round-based warm-up.
[/THURSDAY_FACE_TO_FACE]
[THURSDAY_WHOLE_CLASS]
Cooperative ball activity with rotating roles.
[/THURSDAY_WHOLE_CLASS]
[THURSDAY_COLLABORATIVE]
Short discussion about respect, leadership, and teamwork.
[/THURSDAY_COLLABORATIVE]
[THURSDAY_INDIVIDUAL]
Guided practice in accuracy, catching, and control.
[/THURSDAY_INDIVIDUAL]
[THURSDAY_DIFFERENTIATION]
Modify equipment size and repetition count.
[/THURSDAY_DIFFERENTIATION]

[FRIDAY_FACE_TO_FACE]
Cool-down, breathing exercises, and final reflection.
[/FRIDAY_FACE_TO_FACE]
[FRIDAY_WHOLE_CLASS]
Closing activity that integrates the week’s skills.
[/FRIDAY_WHOLE_CLASS]
[FRIDAY_COLLABORATIVE]
Group self-assessment on participation and cooperation.
[/FRIDAY_COLLABORATIVE]
[FRIDAY_INDIVIDUAL]
Short written reflection on achievements and areas to improve.
[/FRIDAY_INDIVIDUAL]
[FRIDAY_DIFFERENTIATION]
Allow oral, written, or visual-response options.
[/FRIDAY_DIFFERENTIATION]

[SPECIAL_WORK_ASSIGNMENTS]
Bring proper sneakers, a water bottle, and the Physical Education uniform.
[/SPECIAL_WORK_ASSIGNMENTS]

[REMINDERS]
Check attendance, hydration, and proper equipment use before each class.
[/REMINDERS]
`;

const documentLabels = {
  en: {
    title: "Weekly Lesson Plan",
    teacher: "Teacher:",
    course: "Course:",
    date: "Date:",
    grade: "Grade:",
    unit: "Unit:",
    theme: "Theme:",
    standard: "Standard\n(Codes)",
    objectives: "Learning Objectives:",
    headings: ["Face to Face", "Whole Class", "Collaborative", "Individual", "Differentiation"],
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    specialWork: "Special Work/Assignments:",
    reminders: "Reminders:",
  },
  es: {
    title: "Plan Semanal de Clases",
    teacher: "Maestro(a):",
    course: "Curso:",
    date: "Fecha:",
    grade: "Grado:",
    unit: "Unidad:",
    theme: "Tema:",
    standard: "Estándar\n(Códigos)",
    objectives: "Objetivos de Aprendizaje:",
    headings: ["Presencial", "Clase Completa", "Colaborativo", "Individual", "Diferenciación"],
    days: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
    specialWork: "Trabajos/Asignaciones Especiales:",
    reminders: "Recordatorios:",
  },
};

const bilingualPairs = [
  ["Physical Education", "Educación Física"],
  ["August 17 to August 21, 2026", "17 al 21 de agosto de 2026"],
  ["5th Grade", "5to grado"],
  ["Locomotor skills and cooperation", "Destrezas locomotrices y cooperación"],
  ["Coordination, balance, and teamwork", "Coordinación, balance y trabajo en equipo"],
  ["PE.5.1 Demonstrates safe movement patterns.", "PE.5.1 Demuestra patrones de movimiento seguros."],
  ["PE.5.3 Cooperates and follows rules during physical activity.", "PE.5.3 Coopera y respeta reglas durante la actividad física."],
  ["1. Perform basic movement skills with body control and safety.", "1. Ejecutar movimientos básicos con control corporal y seguridad."],
  ["2. Participate in group tasks while respecting turns, rules, and space.", "2. Participar en tareas grupales respetando turnos, reglas y espacio."],
  ["3. Apply simple coordination and collaboration strategies.", "3. Aplicar estrategias simples de coordinación y colaboración."],
  ["Guided warm-up and review of safety rules.", "Calentamiento guiado y repaso de normas de seguridad."],
  ["Demonstration of locomotor movements, jumps, and direction changes.", "Demostración de desplazamientos, saltos y cambios de dirección."],
  ["Partners practice short passes and effective communication.", "Parejas practican pases cortos y comunicación efectiva."],
  ["Coordination circuit with cones and agility ladder work.", "Circuito de coordinación con conos y escalera motriz."],
  ["Adjust distance, repetitions, and visual support as needed.", "Ajustar distancia, repeticiones y apoyo visual según necesidad."],
  ["Mobility routine and rhythmic activation.", "Rutina de movilidad y activación rítmica."],
  ["Whole-group game to develop spatial awareness and reaction time.", "Juego grupal para trabajar orientación espacial y reacción."],
  ["Small teams complete cooperative relay challenges.", "Equipos pequeños completan relevos cooperativos."],
  ["Practice balance, posture, and movement control.", "Práctica de balance, postura y control de movimiento."],
  ["Offer stations with low, medium, or high intensity options.", "Ofrecer estaciones con intensidad baja, media o alta."],
  ["Brief activation, stretching, and exercise modeling.", "Activación breve, estiramientos y modelaje del ejercicio."],
  ["Hand-eye coordination game with the full class.", "Juego de coordinación mano-ojo con todo el grupo."],
  ["Group challenge to complete movement stations.", "Reto por grupos para completar estaciones motrices."],
  ["Personal record of effort and daily goals.", "Registro personal de esfuerzo y metas del día."],
  ["Extra time, verbal support, and individual demonstration.", "Tiempo adicional, apoyo verbal y demostración individual."],
  ["Technique review and round-based warm-up.", "Repaso de técnica y calentamiento por rondas."],
  ["Cooperative ball activity with rotating roles.", "Actividad de cooperación con balón y cambios de roles."],
  ["Short discussion about respect, leadership, and teamwork.", "Discusión corta sobre respeto, liderazgo y trabajo en equipo."],
  ["Guided practice in accuracy, catching, and control.", "Práctica dirigida de precisión, recepción y control."],
  ["Modify equipment size and repetition count.", "Modificar tamaño del material y cantidad de repeticiones."],
  ["Cool-down, breathing exercises, and final reflection.", "Vuelta a la calma, respiración y reflexión final."],
  ["Closing activity that integrates the week’s skills.", "Actividad de cierre integrando las destrezas de la semana."],
  ["Group self-assessment on participation and cooperation.", "Autoevaluación grupal sobre participación y cooperación."],
  ["Short written reflection on achievements and areas to improve.", "Escritura breve de logros personales y áreas a mejorar."],
  ["Allow oral, written, or visual-response options.", "Permitir respuestas orales, escritas o con apoyo visual."],
  ["Bring proper sneakers, a water bottle, and the Physical Education uniform.", "Traer tenis adecuados, botella de agua y uniforme de educación física."],
  ["Check attendance, hydration, and proper equipment use before each class.", "Verificar asistencia, hidratación y uso correcto del equipo antes de cada clase."],
  ["January", "enero"],
  ["February", "febrero"],
  ["March", "marzo"],
  ["April", "abril"],
  ["May", "mayo"],
  ["June", "junio"],
  ["July", "julio"],
  ["August", "agosto"],
  ["September", "septiembre"],
  ["October", "octubre"],
  ["November", "noviembre"],
  ["December", "diciembre"],
  [" to ", " al "],
];

const shortFieldMap = {
  docente: "docente",
  teacher: "docente",
  curso: "curso",
  course: "curso",
  fecha: "fecha",
  date: "fecha",
  grado: "grado",
  grade: "grado",
  unidad: "unidad",
  unit: "unidad",
  tema: "tema",
  theme: "tema",
  estandares: "estandares",
  estandar: "estandares",
  standards: "estandares",
};

const blockFieldMap = {
  objetivos_aprendizaje: "objetivos_aprendizaje",
  learning_objectives: "objetivos_aprendizaje",
  lunes_face_to_face: "lunes_face_to_face",
  monday_face_to_face: "lunes_face_to_face",
  lunes_whole_class: "lunes_whole_class",
  monday_whole_class: "lunes_whole_class",
  lunes_collaborative: "lunes_collaborative",
  monday_collaborative: "lunes_collaborative",
  lunes_individual: "lunes_individual",
  monday_individual: "lunes_individual",
  lunes_differentiation: "lunes_differentiation",
  monday_differentiation: "lunes_differentiation",
  martes_face_to_face: "martes_face_to_face",
  tuesday_face_to_face: "martes_face_to_face",
  martes_whole_class: "martes_whole_class",
  tuesday_whole_class: "martes_whole_class",
  martes_collaborative: "martes_collaborative",
  tuesday_collaborative: "martes_collaborative",
  martes_individual: "martes_individual",
  tuesday_individual: "martes_individual",
  martes_differentiation: "martes_differentiation",
  tuesday_differentiation: "martes_differentiation",
  miercoles_face_to_face: "miercoles_face_to_face",
  wednesday_face_to_face: "miercoles_face_to_face",
  miercoles_whole_class: "miercoles_whole_class",
  wednesday_whole_class: "miercoles_whole_class",
  miercoles_collaborative: "miercoles_collaborative",
  wednesday_collaborative: "miercoles_collaborative",
  miercoles_individual: "miercoles_individual",
  wednesday_individual: "miercoles_individual",
  miercoles_differentiation: "miercoles_differentiation",
  wednesday_differentiation: "miercoles_differentiation",
  jueves_face_to_face: "jueves_face_to_face",
  thursday_face_to_face: "jueves_face_to_face",
  jueves_whole_class: "jueves_whole_class",
  thursday_whole_class: "jueves_whole_class",
  jueves_collaborative: "jueves_collaborative",
  thursday_collaborative: "jueves_collaborative",
  jueves_individual: "jueves_individual",
  thursday_individual: "jueves_individual",
  jueves_differentiation: "jueves_differentiation",
  thursday_differentiation: "jueves_differentiation",
  viernes_face_to_face: "viernes_face_to_face",
  friday_face_to_face: "viernes_face_to_face",
  viernes_whole_class: "viernes_whole_class",
  friday_whole_class: "viernes_whole_class",
  viernes_collaborative: "viernes_collaborative",
  friday_collaborative: "viernes_collaborative",
  viernes_individual: "viernes_individual",
  friday_individual: "viernes_individual",
  viernes_differentiation: "viernes_differentiation",
  friday_differentiation: "viernes_differentiation",
  trabajos_especiales: "trabajos_especiales",
  special_work_assignments: "trabajos_especiales",
  recordatorios: "recordatorios",
  reminders: "recordatorios",
};

const planFields = [
  "docente",
  "curso",
  "fecha",
  "grado",
  "unidad",
  "tema",
  "estandares",
  "objetivos_aprendizaje",
  "lunes_face_to_face",
  "lunes_whole_class",
  "lunes_collaborative",
  "lunes_individual",
  "lunes_differentiation",
  "martes_face_to_face",
  "martes_whole_class",
  "martes_collaborative",
  "martes_individual",
  "martes_differentiation",
  "miercoles_face_to_face",
  "miercoles_whole_class",
  "miercoles_collaborative",
  "miercoles_individual",
  "miercoles_differentiation",
  "jueves_face_to_face",
  "jueves_whole_class",
  "jueves_collaborative",
  "jueves_individual",
  "jueves_differentiation",
  "viernes_face_to_face",
  "viernes_whole_class",
  "viernes_collaborative",
  "viernes_individual",
  "viernes_differentiation",
  "trabajos_especiales",
  "recordatorios",
];

const input = document.querySelector("#plan-input");
const statusMessage = document.querySelector("#status-message");
const copyButton = document.querySelector("#copy-template");
const resetButton = document.querySelector("#reset-template");
const fillExampleButton = document.querySelector("#fill-example");
const downloadButton = document.querySelector("#download-pdf");
const previewPageOne = document.querySelector("#preview-page-one");
const previewPageTwo = document.querySelector("#preview-page-two");
let currentDocumentLanguage = "en";

const PAGE_WIDTH = 2200;
const PAGE_HEIGHT = 1700;
const PDF_PAGE_WIDTH = 792;
const PDF_PAGE_HEIGHT = 612;
const PX_PER_PT = PAGE_WIDTH / PDF_PAGE_WIDTH;
const TABLE_X = 110;
const TABLE_WIDTH = 1980;
const TABLE_SCALE = TABLE_WIDTH / 918.1;
const INFO_LEFT_WIDTH = 468.5 * TABLE_SCALE;
const INFO_RIGHT_WIDTH = 449.5 * TABLE_SCALE;
const LABEL_COLUMN_WIDTH = 153.8 * TABLE_SCALE;
const CONTENT_LEFT_WIDTH = 314.8 * TABLE_SCALE;
const STANDARD_LABEL_WIDTH = 66.9 * TABLE_SCALE;
const DAY_COLUMN_WIDTHS = [153.8, 161.0, 153.8, 149.2, 147.3, 153.0].map(
  (value) => value * TABLE_SCALE
);
const INFO_ROW_HEIGHTS = [24.7, 24.7, 32.4, 26.5, 39.1].map((value) => value * TABLE_SCALE);
const DAY_ROW_HEIGHT = 66.5 * TABLE_SCALE;
const NOTES_ROW_HEIGHT = 63.4 * TABLE_SCALE;
const STRATEGY_ROW_HEIGHT = 26 * TABLE_SCALE;
const PAGE_ONE_TABLE_Y = 300;
const PAGE_TWO_TABLE_Y = 120;
const CONTENT_FONT_SIZE = 24;
const COLORS = {
  border: "#2c2c2c",
  shade: "#c0c0c0",
  monday: "#8db4e2",
  tuesday: "#c4d79b",
  wednesday: "#fabf8f",
  thursday: "#ea7bee",
  friday: "#fff27a",
};

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 360">
  <path d="M29 26c43 18 77 11 101-9 22 18 57 27 101 8-8 117-10 226-101 308C39 251 37 143 29 26Z" fill="#fff" stroke="#000" stroke-width="9" stroke-linejoin="round"/>
  <path d="M39 37c36 9 66 4 91-16v248C71 216 48 143 39 37Z" fill="#ffca08"/>
  <path d="M130 21c24 19 56 25 91 16-9 107-32 180-91 232Z" fill="#fff"/>
  <path d="M130 21v248" stroke="#000" stroke-width="4"/>
  <text x="74" y="84" font-size="31" font-family="Old English Text MT, Times New Roman, serif" font-weight="700">
    <tspan x="74" dy="0">Saint</tspan>
    <tspan x="64" dy="39">Francis</tspan>
    <tspan x="70" dy="39">School</tspan>
  </text>
  <path d="M160 160c16-16 30-22 45-23-4 13-2 24 4 32-15-3-27 2-44 17-4-8-6-17-5-26Z" fill="none" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
  <path d="M145 176l42 15-9 39-47-8z" fill="#e3322f" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
  <path d="M140 213c8-2 16-1 24 5" stroke="#000" stroke-width="4" stroke-linecap="round"/>
  <path d="M112 269c12-15 21-34 19-58 6 26 14 42 28 58Z" fill="#ffca08" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
  <ellipse cx="131" cy="290" rx="36" ry="13" fill="#ffca08" stroke="#000" stroke-width="4"/>
  <path d="M97 282h68" stroke="#000" stroke-width="7" stroke-linecap="round"/>
  <path d="M130 250v53" stroke="#000" stroke-width="5" stroke-linecap="round"/>
  <path d="M92 290h82" stroke="#000" stroke-width="6" stroke-linecap="round"/>
  <path d="M92 270c4-12 8-20 13-29 6 6 7 17 4 29Z" fill="#ffca08" stroke="#000" stroke-width="4" stroke-linejoin="round"/>
</svg>`;

const logoImage = new Image();
let logoReady = false;
logoImage.addEventListener("load", () => {
  logoReady = true;
  renderPlan();
});
logoImage.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(logoSvg)}`;

function normalizeKey(value) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "_");
}

function decodeEscapes(value) {
  return value.replace(/\\n/g, "\n").trim();
}

function parsePlanText(text) {
  const data = Object.fromEntries(planFields.map((field) => [field, ""]));
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  let activeBlock = null;
  let buffer = [];

  for (const rawLine of lines) {
    const line = rawLine.trimEnd();
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith("#")) {
      if (activeBlock && !trimmed) {
        buffer.push("");
      }
      continue;
    }

    if (trimmed.startsWith("[/") && trimmed.endsWith("]")) {
      const closingKey = normalizeKey(trimmed.slice(2, -1));
      if (activeBlock === closingKey) {
        const targetField = blockFieldMap[activeBlock];
        if (targetField) {
          data[targetField] = buffer.join("\n").trim();
        }
      }
      activeBlock = null;
      buffer = [];
      continue;
    }

    if (activeBlock) {
      buffer.push(line);
      continue;
    }

    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      activeBlock = normalizeKey(trimmed.slice(1, -1));
      buffer = [];
      continue;
    }

    const separatorIndex = line.indexOf(":");
    if (separatorIndex === -1) {
      continue;
    }

    const rawKey = line.slice(0, separatorIndex);
    const rawValue = line.slice(separatorIndex + 1);
    const normalized = normalizeKey(rawKey);
    const field = shortFieldMap[normalized];

    if (field) {
      data[field] = decodeEscapes(rawValue);
    }
  }

  return data;
}

const shortFieldDefinitions = [
  { key: "docente", en: "TEACHER", es: "DOCENTE" },
  { key: "curso", en: "COURSE", es: "CURSO" },
  { key: "fecha", en: "DATE", es: "FECHA" },
  { key: "grado", en: "GRADE", es: "GRADO" },
  { key: "unidad", en: "UNIT", es: "UNIDAD" },
  { key: "tema", en: "THEME", es: "TEMA" },
  { key: "estandares", en: "STANDARDS", es: "ESTANDARES" },
];

const blockFieldDefinitions = [
  { key: "objetivos_aprendizaje", en: "LEARNING_OBJECTIVES", es: "OBJETIVOS_APRENDIZAJE" },
  { key: "lunes_face_to_face", en: "MONDAY_FACE_TO_FACE", es: "LUNES_FACE_TO_FACE" },
  { key: "lunes_whole_class", en: "MONDAY_WHOLE_CLASS", es: "LUNES_WHOLE_CLASS" },
  { key: "lunes_collaborative", en: "MONDAY_COLLABORATIVE", es: "LUNES_COLLABORATIVE" },
  { key: "lunes_individual", en: "MONDAY_INDIVIDUAL", es: "LUNES_INDIVIDUAL" },
  { key: "lunes_differentiation", en: "MONDAY_DIFFERENTIATION", es: "LUNES_DIFFERENTIATION" },
  { key: "martes_face_to_face", en: "TUESDAY_FACE_TO_FACE", es: "MARTES_FACE_TO_FACE" },
  { key: "martes_whole_class", en: "TUESDAY_WHOLE_CLASS", es: "MARTES_WHOLE_CLASS" },
  { key: "martes_collaborative", en: "TUESDAY_COLLABORATIVE", es: "MARTES_COLLABORATIVE" },
  { key: "martes_individual", en: "TUESDAY_INDIVIDUAL", es: "MARTES_INDIVIDUAL" },
  { key: "martes_differentiation", en: "TUESDAY_DIFFERENTIATION", es: "MARTES_DIFFERENTIATION" },
  { key: "miercoles_face_to_face", en: "WEDNESDAY_FACE_TO_FACE", es: "MIERCOLES_FACE_TO_FACE" },
  { key: "miercoles_whole_class", en: "WEDNESDAY_WHOLE_CLASS", es: "MIERCOLES_WHOLE_CLASS" },
  { key: "miercoles_collaborative", en: "WEDNESDAY_COLLABORATIVE", es: "MIERCOLES_COLLABORATIVE" },
  { key: "miercoles_individual", en: "WEDNESDAY_INDIVIDUAL", es: "MIERCOLES_INDIVIDUAL" },
  { key: "miercoles_differentiation", en: "WEDNESDAY_DIFFERENTIATION", es: "MIERCOLES_DIFFERENTIATION" },
  { key: "jueves_face_to_face", en: "THURSDAY_FACE_TO_FACE", es: "JUEVES_FACE_TO_FACE" },
  { key: "jueves_whole_class", en: "THURSDAY_WHOLE_CLASS", es: "JUEVES_WHOLE_CLASS" },
  { key: "jueves_collaborative", en: "THURSDAY_COLLABORATIVE", es: "JUEVES_COLLABORATIVE" },
  { key: "jueves_individual", en: "THURSDAY_INDIVIDUAL", es: "JUEVES_INDIVIDUAL" },
  { key: "jueves_differentiation", en: "THURSDAY_DIFFERENTIATION", es: "JUEVES_DIFFERENTIATION" },
  { key: "viernes_face_to_face", en: "FRIDAY_FACE_TO_FACE", es: "VIERNES_FACE_TO_FACE" },
  { key: "viernes_whole_class", en: "FRIDAY_WHOLE_CLASS", es: "VIERNES_WHOLE_CLASS" },
  { key: "viernes_collaborative", en: "FRIDAY_COLLABORATIVE", es: "VIERNES_COLLABORATIVE" },
  { key: "viernes_individual", en: "FRIDAY_INDIVIDUAL", es: "VIERNES_INDIVIDUAL" },
  { key: "viernes_differentiation", en: "FRIDAY_DIFFERENTIATION", es: "VIERNES_DIFFERENTIATION" },
  { key: "trabajos_especiales", en: "SPECIAL_WORK_ASSIGNMENTS", es: "TRABAJOS_ESPECIALES" },
  { key: "recordatorios", en: "REMINDERS", es: "RECORDATORIOS" },
];

const blankPlanData = Object.fromEntries(planFields.map((field) => [field, ""]));

function escapeTemplateValue(value) {
  return String(value || "").replace(/\n/g, "\\n");
}

function serializePlanData(data, language) {
  const intro =
    language === "es"
      ? [
          "# Completa los valores en español. No cambies los nombres de las claves.",
          "# Campos cortos: CLAVE: valor",
          "# Campos largos: [NOMBRE_DEL_BLOQUE] ... [/NOMBRE_DEL_BLOQUE]",
          "",
        ]
      : [
          "# Fill in the values in English. Do not change the field names.",
          "# Short fields: KEY: value",
          "# Long fields: [BLOCK_NAME] ... [/BLOCK_NAME]",
          "",
        ];

  const lines = [...intro];

  shortFieldDefinitions.forEach((field) => {
    lines.push(`${field[language]}: ${escapeTemplateValue(data[field.key])}`);
  });

  lines.push("");

  blockFieldDefinitions.forEach((field) => {
    lines.push(`[${field[language]}]`);
    if (data[field.key]) {
      lines.push(String(data[field.key]));
    }
    lines.push(`[/${field[language]}]`);
    lines.push("");
  });

  return lines.join("\n").trimEnd() + "\n";
}

function getBlankTemplate(language) {
  return serializePlanData(blankPlanData, language);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function preserveCase(source, target) {
  if (!source) {
    return target;
  }
  if (source === source.toUpperCase()) {
    return target.toUpperCase();
  }
  if (source[0] === source[0].toUpperCase()) {
    return target.charAt(0).toUpperCase() + target.slice(1);
  }
  return target;
}

function replacePair(text, source, target) {
  return text.replace(new RegExp(escapeRegExp(source), "gi"), (match) =>
    preserveCase(match, target)
  );
}

function translateText(text, fromLanguage, toLanguage) {
  if (!text || fromLanguage === toLanguage) {
    return text;
  }

  const pairs = bilingualPairs
    .map(([english, spanish]) =>
      fromLanguage === "en" ? [english, spanish] : [spanish, english]
    )
    .sort((left, right) => right[0].length - left[0].length);

  return pairs.reduce((current, [source, target]) => replacePair(current, source, target), text);
}

function translatePlanData(data, fromLanguage, toLanguage) {
  const translated = {};
  planFields.forEach((field) => {
    translated[field] = translateText(String(data[field] || ""), fromLanguage, toLanguage);
  });
  return translated;
}

function sanitizeFileName(value) {
  return value.replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ").trim();
}

function getDownloadFileName(data) {
  const rawDate = String(data.fecha || "").trim();
  const englishDate = rawDate
    ? translateText(rawDate, currentDocumentLanguage, "en")
        .replace(/\s+-\s+/g, "–")
        .replace(/\s+to\s+/gi, "–")
        .replace(/\s+/g, " ")
        .trim()
    : "No Date";

  return `${sanitizeFileName(`Weekly Lesson Plan - ${englishDate}`)}.pdf`;
}

function applyPlanData(data) {
  drawPage(previewPageOne, data, 1);
  drawPage(previewPageTwo, data, 2);
  const teacher = data.docente || "Plan semanal";
  const date = data.fecha || "sin fecha";
  document.title = `${teacher} - ${date} - Weekly Lesson Plan`;
}

function setStatus(message) {
  statusMessage.textContent = message;
}

function setFont(ctx, size, weight = "normal") {
  ctx.font = `${weight} ${size}px "Times New Roman", Times, serif`;
}

function drawRect(ctx, x, y, width, height, fill = "#ffffff") {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, width, height);
  ctx.lineWidth = 2.2;
  ctx.strokeStyle = COLORS.border;
  ctx.strokeRect(x, y, width, height);
}

function breakLongWord(ctx, word, maxWidth) {
  const parts = [];
  let current = "";

  for (const character of word) {
    const candidate = current + character;
    if (ctx.measureText(candidate).width <= maxWidth || current.length === 0) {
      current = candidate;
      continue;
    }

    parts.push(current);
    current = character;
  }

  if (current) {
    parts.push(current);
  }

  return parts;
}

function wrapText(ctx, text, maxWidth) {
  const lines = [];
  const paragraphs = String(text || "").split("\n");

  paragraphs.forEach((paragraph, index) => {
    const trimmed = paragraph.trim();
    if (!trimmed) {
      if (index < paragraphs.length - 1) {
        lines.push("");
      }
      return;
    }

    let currentLine = "";
    trimmed.split(/\s+/).forEach((word) => {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
        return;
      }

      if (currentLine) {
        lines.push(currentLine);
        currentLine = "";
      }

      if (ctx.measureText(word).width <= maxWidth) {
        currentLine = word;
        return;
      }

      const pieces = breakLongWord(ctx, word, maxWidth);
      pieces.slice(0, -1).forEach((piece) => lines.push(piece));
      currentLine = pieces.at(-1) || "";
    });

    if (currentLine) {
      lines.push(currentLine);
    }

    if (index < paragraphs.length - 1) {
      lines.push("");
    }
  });

  return lines.length ? lines : [""];
}

function fitText(ctx, text, width, height, options = {}) {
  const {
    maxFont = 30,
    minFont = 16,
    weight = "normal",
    lineRatio = 1.14,
  } = options;

  for (let fontSize = maxFont; fontSize >= minFont; fontSize -= 1) {
    setFont(ctx, fontSize, weight);
    const lines = wrapText(ctx, text, width);
    const lineHeight = fontSize * lineRatio;
    if (lines.length * lineHeight <= height) {
      return { fontSize, lineHeight, lines };
    }
  }

  setFont(ctx, minFont, weight);
  return {
    fontSize: minFont,
    lineHeight: minFont * lineRatio,
    lines: wrapText(ctx, text, width),
  };
}

function measureWrappedHeight(ctx, text, width, options = {}) {
  const {
    maxFont = 30,
    minFont = 16,
    weight = "normal",
    lineRatio = 1.14,
    padding = 12,
    preferredHeight = Number.POSITIVE_INFINITY,
  } = options;

  const boxWidth = Math.max(20, width - padding * 2);

  for (let fontSize = maxFont; fontSize >= minFont; fontSize -= 1) {
    setFont(ctx, fontSize, weight);
    const lines = wrapText(ctx, text, boxWidth);
    const lineHeight = fontSize * lineRatio;
    const contentHeight = lines.length * lineHeight + padding * 2;
    if (contentHeight <= preferredHeight) {
      return { fontSize, lineHeight, lines, contentHeight };
    }
  }

  setFont(ctx, minFont, weight);
  const lines = wrapText(ctx, text, boxWidth);
  const lineHeight = minFont * lineRatio;
  return {
    fontSize: minFont,
    lineHeight,
    lines,
    contentHeight: lines.length * lineHeight + padding * 2,
  };
}

function drawWrappedText(ctx, text, x, y, width, height, options = {}) {
  const {
    maxFont = 30,
    minFont = 16,
    weight = "normal",
    align = "left",
    vertical = "top",
    padding = 12,
    color = "#000000",
    lineRatio = 1.14,
  } = options;

  const boxWidth = Math.max(20, width - padding * 2);
  const boxHeight = Math.max(20, height - padding * 2);
  const fitted = fitText(ctx, text, boxWidth, boxHeight, {
    maxFont,
    minFont,
    weight,
    lineRatio,
  });

  setFont(ctx, fitted.fontSize, weight);
  ctx.fillStyle = color;
  ctx.textBaseline = "top";
  ctx.textAlign = align;

  const textHeight = fitted.lines.length * fitted.lineHeight;
  let startY = y + padding;
  if (vertical === "middle") {
    startY = y + (height - textHeight) / 2;
  }
  if (vertical === "bottom") {
    startY = y + height - textHeight - padding;
  }

  let drawX = x + padding;
  if (align === "center") {
    drawX = x + width / 2;
  }
  if (align === "right") {
    drawX = x + width - padding;
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(x + 1, y + 1, Math.max(0, width - 2), Math.max(0, height - 2));
  ctx.clip();
  fitted.lines.forEach((line, index) => {
    ctx.fillText(line, drawX, startY + index * fitted.lineHeight);
  });
  ctx.restore();

  return fitted;
}

function drawInlineCell(ctx, label, value, x, y, width, height) {
  drawRect(ctx, x, y, width, height);
  const labelPadding = 12;
  const labelFont = 39;
  setFont(ctx, labelFont, "700");
  ctx.fillStyle = "#000000";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const labelX = x + labelPadding;
  const centerY = y + height / 2;
  ctx.fillText(label, labelX, centerY);
  const labelWidth = ctx.measureText(label).width;

  drawWrappedText(
    ctx,
    value,
    labelX + labelWidth + 8,
    y + 2,
    width - labelWidth - labelPadding * 2 - 8,
    height - 4,
    {
      maxFont: CONTENT_FONT_SIZE,
      minFont: CONTENT_FONT_SIZE,
      padding: 0,
      vertical: "middle",
    }
  );
}

function drawHeader(ctx) {
  const labels = documentLabels[currentDocumentLanguage];
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT);

  drawWrappedText(ctx, "Saint Francis School", 0, 110, PAGE_WIDTH, 40, {
    maxFont: 42,
    minFont: 42,
    weight: "700",
    align: "center",
    padding: 0,
  });
  drawWrappedText(ctx, "Carolina, P.R.", 0, 155, PAGE_WIDTH, 40, {
    maxFont: 42,
    minFont: 42,
    weight: "700",
    align: "center",
    padding: 0,
  });
  drawWrappedText(ctx, labels.title, 0, 200, PAGE_WIDTH, 40, {
    maxFont: 42,
    minFont: 42,
    weight: "700",
    align: "center",
    padding: 0,
  });
  drawWrappedText(ctx, "2026-2027", 0, 245, PAGE_WIDTH, 40, {
    maxFont: 42,
    minFont: 42,
    weight: "700",
    align: "center",
    padding: 0,
  });

  if (logoReady) {
    ctx.drawImage(logoImage, PAGE_WIDTH - 235, 40, 150, 220);
  }
}

function drawInfoTable(ctx, data) {
  const labels = documentLabels[currentDocumentLanguage];
  const rowOneY = PAGE_ONE_TABLE_Y;
  const rowTwoY = rowOneY + INFO_ROW_HEIGHTS[0];
  const rowThreeBaseY = rowTwoY + INFO_ROW_HEIGHTS[1];
  const totalWidth = INFO_LEFT_WIDTH + INFO_RIGHT_WIDTH;
  const standardTextWidth = INFO_RIGHT_WIDTH - STANDARD_LABEL_WIDTH;

  const unitHeight = Math.max(
    INFO_ROW_HEIGHTS[2],
    measureWrappedHeight(ctx, data.unidad, CONTENT_LEFT_WIDTH, {
      maxFont: CONTENT_FONT_SIZE,
      minFont: CONTENT_FONT_SIZE,
      padding: 12,
      preferredHeight: INFO_ROW_HEIGHTS[2],
    }).contentHeight
  );

  let themeHeight = Math.max(
    INFO_ROW_HEIGHTS[3],
    measureWrappedHeight(ctx, data.tema, CONTENT_LEFT_WIDTH, {
      maxFont: CONTENT_FONT_SIZE,
      minFont: CONTENT_FONT_SIZE,
      padding: 12,
      preferredHeight: INFO_ROW_HEIGHTS[3],
    }).contentHeight
  );

  const standardNeededHeight = Math.max(
    INFO_ROW_HEIGHTS[2] + INFO_ROW_HEIGHTS[3],
    measureWrappedHeight(ctx, data.estandares, standardTextWidth, {
      maxFont: CONTENT_FONT_SIZE,
      minFont: CONTENT_FONT_SIZE,
      padding: 10,
      preferredHeight: INFO_ROW_HEIGHTS[2] + INFO_ROW_HEIGHTS[3],
    }).contentHeight
  );

  if (unitHeight + themeHeight < standardNeededHeight) {
    themeHeight += standardNeededHeight - (unitHeight + themeHeight);
  }

  const rowThreeY = rowThreeBaseY;
  const rowFourY = rowThreeY + unitHeight;
  const objectivesY = rowFourY + themeHeight;
  const objectivesHeight = Math.max(
    INFO_ROW_HEIGHTS[4],
    measureWrappedHeight(ctx, data.objetivos_aprendizaje, totalWidth - LABEL_COLUMN_WIDTH, {
      maxFont: CONTENT_FONT_SIZE,
      minFont: CONTENT_FONT_SIZE,
      padding: 10,
      preferredHeight: INFO_ROW_HEIGHTS[4],
    }).contentHeight
  );

  drawInlineCell(ctx, labels.teacher, data.docente, TABLE_X, rowOneY, INFO_LEFT_WIDTH, INFO_ROW_HEIGHTS[0]);
  drawInlineCell(
    ctx,
    labels.course,
    data.curso,
    TABLE_X + INFO_LEFT_WIDTH,
    rowOneY,
    INFO_RIGHT_WIDTH,
    INFO_ROW_HEIGHTS[0]
  );
  drawInlineCell(ctx, labels.date, data.fecha, TABLE_X, rowTwoY, INFO_LEFT_WIDTH, INFO_ROW_HEIGHTS[1]);
  drawInlineCell(
    ctx,
    labels.grade,
    data.grado,
    TABLE_X + INFO_LEFT_WIDTH,
    rowTwoY,
    INFO_RIGHT_WIDTH,
    INFO_ROW_HEIGHTS[1]
  );

  drawRect(ctx, TABLE_X, rowThreeY, LABEL_COLUMN_WIDTH, unitHeight, COLORS.shade);
  drawWrappedText(ctx, labels.unit, TABLE_X, rowThreeY, LABEL_COLUMN_WIDTH, unitHeight, {
    maxFont: 39,
    minFont: 39,
    weight: "700",
    vertical: "middle",
  });
  drawRect(
    ctx,
    TABLE_X + LABEL_COLUMN_WIDTH,
    rowThreeY,
    CONTENT_LEFT_WIDTH,
    unitHeight
  );
  drawWrappedText(
    ctx,
    data.unidad,
    TABLE_X + LABEL_COLUMN_WIDTH,
    rowThreeY,
    CONTENT_LEFT_WIDTH,
    unitHeight,
    { maxFont: CONTENT_FONT_SIZE, minFont: CONTENT_FONT_SIZE }
  );

  drawRect(
    ctx,
    TABLE_X + INFO_LEFT_WIDTH,
    rowThreeY,
    STANDARD_LABEL_WIDTH,
    unitHeight + themeHeight,
    COLORS.shade
  );
  drawWrappedText(
    ctx,
    labels.standard,
    TABLE_X + INFO_LEFT_WIDTH,
    rowThreeY,
    STANDARD_LABEL_WIDTH,
    unitHeight + themeHeight,
    {
      maxFont: 37,
      minFont: 26,
      weight: "700",
      vertical: "middle",
    }
  );
  drawRect(
    ctx,
    TABLE_X + INFO_LEFT_WIDTH + STANDARD_LABEL_WIDTH,
    rowThreeY,
    standardTextWidth,
    unitHeight + themeHeight
  );
  drawWrappedText(
    ctx,
    data.estandares,
    TABLE_X + INFO_LEFT_WIDTH + STANDARD_LABEL_WIDTH,
    rowThreeY,
    standardTextWidth,
    unitHeight + themeHeight,
    { maxFont: CONTENT_FONT_SIZE, minFont: CONTENT_FONT_SIZE, padding: 10 }
  );

  drawRect(ctx, TABLE_X, rowFourY, LABEL_COLUMN_WIDTH, themeHeight, COLORS.shade);
  drawWrappedText(ctx, labels.theme, TABLE_X, rowFourY, LABEL_COLUMN_WIDTH, themeHeight, {
    maxFont: 39,
    minFont: 39,
    weight: "700",
    vertical: "middle",
  });
  drawRect(
    ctx,
    TABLE_X + LABEL_COLUMN_WIDTH,
    rowFourY,
    CONTENT_LEFT_WIDTH,
    themeHeight
  );
  drawWrappedText(
    ctx,
    data.tema,
    TABLE_X + LABEL_COLUMN_WIDTH,
    rowFourY,
    CONTENT_LEFT_WIDTH,
    themeHeight,
    { maxFont: CONTENT_FONT_SIZE, minFont: CONTENT_FONT_SIZE }
  );

  drawRect(ctx, TABLE_X, objectivesY, LABEL_COLUMN_WIDTH, objectivesHeight, COLORS.shade);
  drawWrappedText(
    ctx,
    labels.objectives,
    TABLE_X,
    objectivesY,
    LABEL_COLUMN_WIDTH,
    objectivesHeight,
    {
      maxFont: 38,
      minFont: 27,
      weight: "700",
    }
  );
  drawRect(
    ctx,
    TABLE_X + LABEL_COLUMN_WIDTH,
    objectivesY,
    totalWidth - LABEL_COLUMN_WIDTH,
    objectivesHeight
  );
  drawWrappedText(
    ctx,
    data.objetivos_aprendizaje,
    TABLE_X + LABEL_COLUMN_WIDTH,
    objectivesY,
    totalWidth - LABEL_COLUMN_WIDTH,
    objectivesHeight,
    { maxFont: CONTENT_FONT_SIZE, minFont: CONTENT_FONT_SIZE, padding: 10 }
  );

  return objectivesY + objectivesHeight;
}

function drawStrategyHeader(ctx, y) {
  const labels = documentLabels[currentDocumentLanguage];
  let x = TABLE_X;
  drawRect(ctx, x, y, DAY_COLUMN_WIDTHS[0], STRATEGY_ROW_HEIGHT, COLORS.shade);
  x += DAY_COLUMN_WIDTHS[0];

  labels.headings.forEach((label, index) => {
      drawRect(ctx, x, y, DAY_COLUMN_WIDTHS[index + 1], STRATEGY_ROW_HEIGHT, COLORS.shade);
      drawWrappedText(ctx, label, x, y, DAY_COLUMN_WIDTHS[index + 1], STRATEGY_ROW_HEIGHT, {
        maxFont: 28,
        minFont: 19,
        weight: "700",
        align: "center",
        vertical: "middle",
        padding: 8,
      });
      x += DAY_COLUMN_WIDTHS[index + 1];
    }
  );

  return y + STRATEGY_ROW_HEIGHT;
}

function drawDayRow(ctx, y, label, color, values) {
  let x = TABLE_X;
  drawRect(ctx, x, y, DAY_COLUMN_WIDTHS[0], DAY_ROW_HEIGHT, color);
  drawWrappedText(ctx, label, x, y, DAY_COLUMN_WIDTHS[0], DAY_ROW_HEIGHT, {
    maxFont: 38,
    minFont: 30,
    weight: "700",
    align: "center",
    vertical: "middle",
  });
  x += DAY_COLUMN_WIDTHS[0];

  values.forEach((value, index) => {
    drawRect(ctx, x, y, DAY_COLUMN_WIDTHS[index + 1], DAY_ROW_HEIGHT);
    drawWrappedText(ctx, value, x, y, DAY_COLUMN_WIDTHS[index + 1], DAY_ROW_HEIGHT, {
      maxFont: CONTENT_FONT_SIZE,
      minFont: CONTENT_FONT_SIZE,
      padding: 10,
    });
    x += DAY_COLUMN_WIDTHS[index + 1];
  });

  return y + DAY_ROW_HEIGHT;
}

function drawNotesRow(ctx, y, data) {
  const labels = documentLabels[currentDocumentLanguage];
  const leftWidth = INFO_LEFT_WIDTH;
  const rightWidth = INFO_RIGHT_WIDTH;

  drawRect(ctx, TABLE_X, y, leftWidth, NOTES_ROW_HEIGHT);
  drawWrappedText(ctx, labels.specialWork, TABLE_X, y, leftWidth, 38, {
    maxFont: 39,
    minFont: 30,
    weight: "700",
  });
  drawWrappedText(ctx, data.trabajos_especiales, TABLE_X, y + 34, leftWidth, NOTES_ROW_HEIGHT - 34, {
    maxFont: CONTENT_FONT_SIZE,
    minFont: CONTENT_FONT_SIZE,
  });

  drawRect(ctx, TABLE_X + leftWidth, y, rightWidth, NOTES_ROW_HEIGHT);
  drawWrappedText(ctx, labels.reminders, TABLE_X + leftWidth, y, rightWidth, 38, {
    maxFont: 39,
    minFont: 30,
    weight: "700",
  });
  drawWrappedText(
    ctx,
    data.recordatorios,
    TABLE_X + leftWidth,
    y + 34,
    rightWidth,
    NOTES_ROW_HEIGHT - 34,
    {
      maxFont: CONTENT_FONT_SIZE,
      minFont: CONTENT_FONT_SIZE,
    }
  );
}

function drawPage(canvas, data, pageNumber) {
  const labels = documentLabels[currentDocumentLanguage];
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, PAGE_WIDTH, PAGE_HEIGHT);

  if (pageNumber === 1) {
    drawHeader(ctx);
    const afterInfo = drawInfoTable(ctx, data);
    let y = drawStrategyHeader(ctx, afterInfo);
    y = drawDayRow(ctx, y, labels.days[0], COLORS.monday, [
      data.lunes_face_to_face,
      data.lunes_whole_class,
      data.lunes_collaborative,
      data.lunes_individual,
      data.lunes_differentiation,
    ]);
    y = drawDayRow(ctx, y, labels.days[1], COLORS.tuesday, [
      data.martes_face_to_face,
      data.martes_whole_class,
      data.martes_collaborative,
      data.martes_individual,
      data.martes_differentiation,
    ]);
    drawDayRow(ctx, y, labels.days[2], COLORS.wednesday, [
      data.miercoles_face_to_face,
      data.miercoles_whole_class,
      data.miercoles_collaborative,
      data.miercoles_individual,
      data.miercoles_differentiation,
    ]);
    return;
  }

  let y = PAGE_TWO_TABLE_Y;
  y = drawDayRow(ctx, y, labels.days[3], COLORS.thursday, [
    data.jueves_face_to_face,
    data.jueves_whole_class,
    data.jueves_collaborative,
    data.jueves_individual,
    data.jueves_differentiation,
  ]);
  y = drawDayRow(ctx, y, labels.days[4], COLORS.friday, [
    data.viernes_face_to_face,
    data.viernes_whole_class,
    data.viernes_collaborative,
    data.viernes_individual,
    data.viernes_differentiation,
  ]);
  drawNotesRow(ctx, y, data);
}

function dataUrlToBytes(dataUrl) {
  const base64 = dataUrl.split(",")[1] || "";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function buildPdfBlob(images) {
  const encoder = new TextEncoder();
  const objects = [];
  const pageIds = [];

  const pushText = (parts, value) => {
    parts.push(encoder.encode(value));
  };

  const makeObject = (id, chunks) => {
    let size = 0;
    chunks.forEach((chunk) => {
      size += chunk.length;
    });

    const bytes = new Uint8Array(size);
    let offset = 0;
    chunks.forEach((chunk) => {
      bytes.set(chunk, offset);
      offset += chunk.length;
    });

    objects.push({ id, bytes });
  };

  makeObject(1, [encoder.encode("<< /Type /Catalog /Pages 2 0 R >>")]);

  images.forEach((image, index) => {
    const pageId = 3 + index * 3;
    const imageId = pageId + 1;
    const contentId = pageId + 2;
    pageIds.push(pageId);

    const imageParts = [];
    pushText(
      imageParts,
      `<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.bytes.length} >>\nstream\n`
    );
    imageParts.push(image.bytes);
    pushText(imageParts, "\nendstream");
    makeObject(imageId, imageParts);

    const contentStream = `q\n${PDF_PAGE_WIDTH} 0 0 ${PDF_PAGE_HEIGHT} 0 0 cm\n/Im${index + 1} Do\nQ\n`;
    makeObject(
      contentId,
      [
        encoder.encode(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream`),
      ]
    );

    makeObject(
      pageId,
      [
        encoder.encode(
          `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PDF_PAGE_WIDTH} ${PDF_PAGE_HEIGHT}] /Resources << /XObject << /Im${
            index + 1
          } ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`
        ),
      ]
    );
  });

  makeObject(2, [encoder.encode(`<< /Type /Pages /Count ${pageIds.length} /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] >>`)]);

  objects.sort((left, right) => left.id - right.id);

  const fileParts = [encoder.encode("%PDF-1.4\n")];
  const offsets = [0];
  let position = fileParts[0].length;

  objects.forEach((object) => {
    offsets[object.id] = position;
    const header = encoder.encode(`${object.id} 0 obj\n`);
    const footer = encoder.encode("\nendobj\n");
    fileParts.push(header, object.bytes, footer);
    position += header.length + object.bytes.length + footer.length;
  });

  const xrefStart = position;
  const count = objects.length + 1;
  let xref = `xref\n0 ${count}\n0000000000 65535 f \n`;
  for (let id = 1; id < count; id += 1) {
    xref += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  }
  fileParts.push(encoder.encode(xref));

  const trailer = `trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  fileParts.push(encoder.encode(trailer));

  return new Blob(fileParts, { type: "application/pdf" });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderPlan() {
  const parsed = parsePlanText(input.value);
  applyPlanData(parsed);
  setStatus("Template updated.");
}

function loadTemplate(template) {
  input.value = template;
  renderPlan();
}

function copyTemplate() {
  if (!navigator.clipboard) {
    setStatus("Your browser does not allow automatic copy. You can copy the text manually.");
    return;
  }

  navigator.clipboard
    .writeText(getBlankTemplate(currentDocumentLanguage))
    .then(() => setStatus("Base template copied to the clipboard."))
    .catch(() => setStatus("Automatic copy failed. You can copy the text manually."));
}

function initialize() {
  input.value = getBlankTemplate(currentDocumentLanguage);
  renderPlan();
  setStatus("Blank template ready.");
}

let renderTimer = null;

input.addEventListener("input", () => {
  clearTimeout(renderTimer);
  renderTimer = window.setTimeout(renderPlan, 240);
});

copyButton.addEventListener("click", copyTemplate);
resetButton.addEventListener("click", () => {
  loadTemplate(getBlankTemplate(currentDocumentLanguage));
  setStatus("Blank template restored.");
});
fillExampleButton.addEventListener("click", () => {
  const exampleData = parsePlanText(completeExampleTemplate);
  const localizedExample =
    currentDocumentLanguage === "en"
      ? exampleData
      : translatePlanData(exampleData, "en", currentDocumentLanguage);
  loadTemplate(serializePlanData(localizedExample, currentDocumentLanguage));
  setStatus("Full Physical Education example loaded.");
});

async function downloadPdf() {
  const parsed = parsePlanText(input.value);
  applyPlanData(parsed);
  try {
    const images = [previewPageOne, previewPageTwo].map((canvas) => ({
      bytes: dataUrlToBytes(canvas.toDataURL("image/jpeg", 0.92)),
      width: canvas.width,
      height: canvas.height,
    }));
    const pdfBlob = buildPdfBlob(images);
    downloadBlob(pdfBlob, getDownloadFileName(parsed));
    setStatus("PDF downloaded.");
  } catch (error) {
    console.error(error);
    setStatus("The PDF could not be generated.");
  }
}

downloadButton.addEventListener("click", downloadPdf);

initialize();
