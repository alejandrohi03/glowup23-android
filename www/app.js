const {
  useState,
  useEffect
} = React;
const today = () => new Date().toISOString().slice(0, 10);
function useLS(k, d) {
  const [v, setV] = useState(() => {
    try {
      const x = localStorage.getItem(k);
      return x ? JSON.parse(x) : d;
    } catch (e) {
      return d;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  }, [v]);
  return [v, setV];
}

/* ---------- biblioteca de ejercicios (g=grupal, p=dónde, v=vídeo, w=peso inicial, c=técnica) ---------- */
const LIB = [{
  n: "Press banca con mancuernas",
  g: "pecho",
  p: "gym",
  v: "jrDDz7x1Dpo",
  w: 16,
  c: "Escápulas atrás y abajo, codos a 45°, baja controlado 2s."
}, {
  n: "Press inclinado mancuernas",
  g: "pecho",
  p: "gym",
  v: "qhKStczz27Q",
  w: 14,
  c: "Banco a 30°, mismo control que el press plano."
}, {
  n: "Remo con mancuerna",
  g: "espalda",
  p: "home",
  v: "Pkr1WW3p05A",
  w: 16,
  c: "Espalda recta, tira con el codo hacia la cadera."
}, {
  n: "Remo en polea baja",
  g: "espalda",
  p: "gym",
  v: "R2ZjMO4YEMA",
  w: 35,
  c: "Pecho arriba, junta escápulas al final."
}, {
  n: "Jalón al pecho",
  g: "espalda",
  p: "gym",
  v: "DRZGCgv7N7g",
  w: 40,
  c: "Lleva la barra a la clavícula, saca pecho."
}, {
  n: "Dominadas asistidas / jalón",
  g: "espalda",
  p: "gym",
  v: "lgE47t3dr2Q",
  w: 35,
  c: "Agarre algo más ancho que hombros."
}, {
  n: "Press militar sentado",
  g: "hombro",
  p: "home",
  v: "bTqxQNOxhXE",
  w: 12,
  c: "Core apretado, no arquees la zona lumbar."
}, {
  n: "Elevaciones laterales",
  g: "hombro",
  p: "home",
  v: "yUJN62SBW08",
  w: 5,
  c: "Sube hasta la altura del hombro, codo algo flexionado."
}, {
  n: "Face pull",
  g: "hombro",
  p: "gym",
  v: "tIuXc_X8T4I",
  w: 15,
  c: "Tira hacia la frente, codos altos."
}, {
  n: "Curl de bíceps",
  g: "bíceps",
  p: "home",
  v: "vyrtAfr1JBY",
  w: 8,
  c: "Codos pegados al cuerpo, sin balanceo."
}, {
  n: "Curl martillo",
  g: "bíceps",
  p: "home",
  v: "RHdacbwKbTo",
  w: 8,
  c: "Palmas enfrentadas, sin impulso."
}, {
  n: "Extensión tríceps en polea",
  g: "tríceps",
  p: "gym",
  v: "dRkTreltpnc",
  w: 20,
  c: "Codos fijos, extiende por completo."
}, {
  n: "Extensión tríceps con mancuerna",
  g: "tríceps",
  p: "home",
  v: "iXY0jm665GQ",
  w: 8,
  c: "Codos quietos junto a la cabeza, baja lento."
}, {
  n: "Sentadilla goblet",
  g: "cuádriceps",
  p: "home",
  v: "5HHITKuLxUs",
  w: 16,
  c: "Talones firmes, rodillas siguen la punta del pie, pecho alto."
}, {
  n: "Prensa de piernas",
  g: "cuádriceps",
  p: "gym",
  v: "0DfbUuNxwXM",
  w: 80,
  c: "No bloquees rodillas, rango cómodo y controlado."
}, {
  n: "Extensión de cuádriceps",
  g: "cuádriceps",
  p: "gym",
  v: "GMFFZnDz6wE",
  w: 30,
  c: "Control en la bajada."
}, {
  n: "Zancadas con mancuernas",
  g: "cuádriceps",
  p: "home",
  v: "bG5T65o7wW8",
  w: 10,
  c: "Paso largo, torso erguido."
}, {
  n: "Peso muerto rumano",
  g: "femoral",
  p: "home",
  v: "GQziNv1Qpd4",
  w: 30,
  c: "Cadera atrás, espalda neutra, peso cerca de las piernas."
}, {
  n: "Curl femoral",
  g: "femoral",
  p: "gym",
  v: "RQveaxgomSA",
  w: 25,
  c: "Pausa 1s arriba, baja lento."
}, {
  n: "Hip thrust",
  g: "glúteo",
  p: "gym",
  v: "1lNuXVeJ1X8",
  w: 40,
  c: "Barbilla al pecho, pausa 1s arriba."
}, {
  n: "Puente de glúteo",
  g: "glúteo",
  p: "home",
  v: "Y572Gf2v4ZI",
  w: 0,
  c: "Empuja con los talones, aprieta el glúteo arriba."
}, {
  n: "Elevación de gemelos",
  g: "gemelo",
  p: "gym",
  v: "Z27RhPA66_8",
  w: 30,
  c: "Sube explosivo, estira abajo."
}, {
  n: "Elevación de gemelos de pie",
  g: "gemelo",
  p: "home",
  v: "1BL4681pIz4",
  w: 10,
  c: "Sobre un escalón, sube todo lo que puedas y baja lento."
}, {
  n: "Plancha (segundos)",
  g: "core",
  p: "home",
  v: "hAqEhJb9oDs",
  w: 0,
  c: "Cuerpo en línea, glúteo y abdomen apretados."
}, {
  n: "Crunch en polea",
  g: "core",
  p: "gym",
  v: "ui3iEsYbXtI",
  w: 20,
  c: "Redondea la columna, no tires con los brazos."
}];

/* ---------- repartos por días de entreno ---------- */
const SPLITS = {
  2: [{
    n: "Full body A",
    g: ["pecho", "espalda", "cuádriceps", "hombro", "core"]
  }, {
    n: "Full body B",
    g: ["femoral", "glúteo", "espalda", "pecho", "bíceps", "tríceps"]
  }],
  3: [{
    n: "Full body A",
    g: ["pecho", "espalda", "cuádriceps", "hombro", "core"]
  }, {
    n: "Full body B",
    g: ["femoral", "glúteo", "espalda", "pecho", "tríceps"]
  }, {
    n: "Full body C",
    g: ["cuádriceps", "hombro", "espalda", "bíceps", "gemelo"]
  }],
  4: [{
    n: "Torso A",
    g: ["pecho", "espalda", "hombro", "bíceps", "tríceps"]
  }, {
    n: "Pierna A",
    g: ["cuádriceps", "femoral", "glúteo", "gemelo", "core"]
  }, {
    n: "Torso B",
    g: ["pecho", "espalda", "hombro", "bíceps", "tríceps"]
  }, {
    n: "Pierna B",
    g: ["cuádriceps", "femoral", "glúteo", "gemelo", "core"]
  }],
  5: [{
    n: "Torso A",
    g: ["pecho", "espalda", "hombro", "bíceps", "tríceps"]
  }, {
    n: "Pierna A",
    g: ["cuádriceps", "femoral", "glúteo", "gemelo", "core"]
  }, {
    n: "Torso B",
    g: ["pecho", "espalda", "hombro", "bíceps", "tríceps"]
  }, {
    n: "Pierna B",
    g: ["cuádriceps", "femoral", "glúteo", "gemelo", "core"]
  }, {
    n: "Día ligero",
    g: ["hombro", "glúteo", "core", "bíceps"]
  }],
  6: [{
    n: "Empuje A",
    g: ["pecho", "hombro", "tríceps"]
  }, {
    n: "Tirón A",
    g: ["espalda", "bíceps", "core"]
  }, {
    n: "Pierna A",
    g: ["cuádriceps", "femoral", "gemelo"]
  }, {
    n: "Empuje B",
    g: ["pecho", "hombro", "tríceps"]
  }, {
    n: "Tirón B",
    g: ["espalda", "bíceps", "core"]
  }, {
    n: "Pierna B",
    g: ["glúteo", "femoral", "cuádriceps"]
  }]
};
const GOALS = [["deficit", "Perder grasa", "Baja 0,3-0,5 kg por semana"], ["maintain", "Mantener peso", "Menos grasa y más músculo"], ["surplus", "Ganar músculo", "Sube 0,2-0,3 kg por semana"]];
const ACTS = [[1.2, "Sedentario", "Poco movimiento, trabajo sentado"], [1.375, "Ligero", "Camina o entrena 1-2 días"], [1.55, "Moderado", "Entrena 3-4 días"], [1.725, "Alto", "Entrena 5-6 días"], [1.9, "Muy alto", "Trabajo físico y entreno"]];
const LEVELS = [["principiante", "Principiante", "Menos de 6 meses entrenando"], ["intermedio", "Intermedio", "6 meses a 2 años"], ["avanzado", "Avanzado", "Más de 2 años"]];
const PLACES = [["gym", "Gimnasio", "Máquinas, poleas y mancuernas"], ["home", "Casa", "Mancuernas y peso corporal"]];
const MEALS = [["Desayuno", 0.25, "Avena o pan + huevos/tortilla + fruta"], ["Comida", 0.35, "Pollo o pescado + arroz o patata + verdura"], ["Merienda", 0.15, "Queso batido 0% + fruta o frutos secos"], ["Cena", 0.25, "Atún o huevos + verdura + aceite de oliva"]];
const FOODS = [["Pechuga de pollo 150g", 250, 46, 0, 5], ["Huevos ×3", 215, 19, 1, 15], ["Atún al natural 1 lata", 120, 26, 0, 1], ["Queso batido 0% 250g", 175, 31, 10, 1], ["Lentejas cocidas 200g", 230, 18, 40, 1], ["Arroz cocido 200g", 260, 5, 57, 0], ["Avena 60g", 230, 8, 40, 4], ["Plátano", 105, 1, 27, 0], ["Aceite de oliva 1 cda", 120, 0, 0, 14]];
const GUIDE = [["🏋️ ¿Qué es la sobrecarga progresiva?", "Para que el músculo crezca debe recibir un estímulo mayor que el anterior. Cada semana intenta un poco más: +1-2 reps, +2,5 kg o mejor técnica. Si completas todas las series con buena forma, sube peso la semana siguiente. Anota todo: lo que no se mide no progresa."], ["🍗 Cómo contar proteína fácilmente", "Apunta a 0,4-0,5 g por kg de peso en cada una de 4 comidas. Referencias: 150 g de pollo ≈ 45 g, 3 huevos ≈ 19 g, 1 lata de atún ≈ 26 g, 250 g de queso batido ≈ 30 g. Repite 3-4 comidas base y el conteo se vuelve automático."], ["😴 Importancia del sueño", "Dormir menos de 6 h reduce la testosterona, la recuperación y aumenta el hambre. Apunta a 7-9 h, con horarios regulares, sin pantallas 1 h antes y habitación oscura y fresca. Es tan importante como entrenar."], ["🏃 Cardio y pesas", "Las pesas son la base: construyen músculo y suben tu gasto en reposo. El cardio suma (8-10 mil pasos al día, 2 sesiones suaves por semana), pero no sustituye a la fuerza. No se puede 'quemar grasa localizada': el déficit calórico decide."], ["📉 Por qué el peso no baja todos los días", "El agua, la sal y la digestión cambian el peso 1-2 kg de un día a otro. Mide siempre en las mismas condiciones: en ayunas, después del baño y sin ropa. Mira la media de la semana, no el dato de un día."]];
const QUOTES = ["La disciplina vence a la motivación.", "1% mejor cada día.", "Tu yo de dentro de 12 meses te lo agradecerá.", "No tienes que ser extremo, solo constante.", "Hoy suma. Mañana se nota."];

/* ---------- cálculos ---------- */
function calcTargets(p) {
  const bmr = Math.round(10 * p.weight + 6.25 * p.height - 5 * p.age + (p.sex === "m" ? 5 : -161));
  const tdee = Math.round(bmr * (+p.activity || 1.55));
  const f = p.goal === "deficit" ? 0.82 : p.goal === "surplus" ? 1.1 : 1;
  const kcal = Math.round(tdee * f / 10) * 10;
  const prot = Math.round(p.weight * (p.goal === "deficit" ? 2.2 : 1.8));
  const fat = Math.round(p.weight * 0.9);
  const carbs = Math.max(60, Math.round((kcal - prot * 4 - fat * 9) / 4));
  const water = Math.round(p.weight * 35 / 500) * 500;
  return {
    bmr,
    tdee,
    kcal,
    prot,
    fat,
    carbs,
    water
  };
}
function setsFor(p, g) {
  if (g === "core") return "3×30 s";
  const reps = p.goal === "surplus" ? "6-10" : "8-12";
  return (p.level === "avanzado" ? 4 : 3) + "×" + reps;
}
function buildPlan(p) {
  const pool = LIB.filter(e => e.p === "home" || p.place === "gym");
  const split = SPLITS[p.days] || SPLITS[3];
  const size = p.level === "principiante" ? 5 : 6;
  const used = {};
  return split.map((d, di) => ({
    n: "Día " + (di + 1) + " · " + d.n,
    ex: d.g.slice(0, size).map(g => {
      const opts = pool.filter(e => e.g === g);
      const list = opts.length ? opts : LIB.filter(e => e.g === g);
      const k = used[g] || 0;
      used[g] = k + 1;
      const e = list[k % list.length];
      return [e.n, setsFor(p, g), e.w, e.c, e.v];
    })
  }));
}

/* ---------- piezas de interfaz ---------- */
function Ring({
  v,
  max,
  size = 130,
  color = "#3B82F6",
  label,
  sub
}) {
  const r = size / 2 - 10,
    c = 2 * Math.PI * r,
    p = Math.min(v / max, 1);
  return /*#__PURE__*/React.createElement("div", {
    className: "relative",
    style: {
      width: size,
      height: size
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    className: "-rotate-90"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    stroke: "#1e2b4a",
    strokeWidth: "10",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    stroke: color,
    strokeWidth: "10",
    fill: "none",
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: c * (1 - p),
    style: {
      transition: "all .5s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 flex flex-col items-center justify-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold"
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, sub)));
}
function Bar({
  label,
  v,
  max,
  color,
  unit = "g"
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "mb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-sm mb-1"
  }, /*#__PURE__*/React.createElement("span", null, label), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, Math.round(v), "/", max, unit)), /*#__PURE__*/React.createElement("div", {
    className: "h-2.5 rounded-full bg-[#1e2b4a]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-2.5 rounded-full",
    style: {
      width: Math.min(v / max * 100, 100) + "%",
      background: color,
      transition: "width .4s"
    }
  })));
}
function Chip({
  active,
  onClick,
  title,
  sub
}) {
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    className: "w-full text-left px-4 py-3 rounded-lg border mb-2 " + (active ? "border-[#3B82F6] bg-[#3B82F6]/15" : "border-[#243457] bg-[#16213B]")
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold"
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mt-0.5"
  }, sub));
}
function Tape({
  w,
  start,
  target
}) {
  const W = 320,
    p = 12,
    lo = Math.min(start, target) - 1,
    hi = Math.max(start, target) + 1,
    x = v => p + (hi - v) / (hi - lo) * (W - 2 * p);
  const t = [];
  const step = hi - lo > 6 ? 2 : 1;
  for (let v = Math.ceil(lo); v <= hi; v += step) t.push(/*#__PURE__*/React.createElement("g", {
    key: v
  }, /*#__PURE__*/React.createElement("line", {
    x1: x(v),
    x2: x(v),
    y1: "16",
    y2: "34",
    stroke: "#94a3b8",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("text", {
    x: x(v),
    y: "48",
    fontSize: "11",
    fill: "#94a3b8",
    textAnchor: "middle"
  }, v)));
  const c = Math.max(lo, Math.min(hi, w));
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 56",
    className: "w-full"
  }, /*#__PURE__*/React.createElement("rect", {
    x: Math.min(x(target + 1), x(target - 1)),
    y: "12",
    width: Math.abs(x(target - 1) - x(target + 1)),
    height: "24",
    fill: "#10B981",
    opacity: ".2"
  }), t, /*#__PURE__*/React.createElement("line", {
    x1: x(c),
    x2: x(c),
    y1: "6",
    y2: "36",
    stroke: "#F59E0B",
    strokeWidth: "2.5",
    style: {
      transition: "all .5s"
    }
  }), /*#__PURE__*/React.createElement("circle", {
    cx: x(c),
    cy: "6",
    r: "4",
    fill: "#F59E0B"
  }));
}
function Chart({
  data
}) {
  if (data.length < 2) return /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-500 py-8 text-center"
  }, "A\xF1ade al menos 2 pesos para ver la gr\xE1fica.");
  const W = 320,
    H = 140,
    p = 24,
    ws = data.map(d => d.w),
    mn = Math.min(...ws) - 1,
    mx = Math.max(...ws) + 1;
  const pts = data.map((d, i) => [p + i * (W - 2 * p) / (data.length - 1), H - p - (d.w - mn) / (mx - mn) * (H - 2 * p)]);
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 " + W + " " + H,
    className: "w-full"
  }, /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: "#3B82F6",
    strokeWidth: "2.5",
    points: pts.map(q => q.join(",")).join(" ")
  }), pts.map((q, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("circle", {
    cx: q[0],
    cy: q[1],
    r: "4",
    fill: "#10B981"
  }), /*#__PURE__*/React.createElement("text", {
    x: q[0],
    y: q[1] - 8,
    fontSize: "10",
    fill: "#94a3b8",
    textAnchor: "middle"
  }, data[i].w))));
}

/* ---------- cuestionario inicial ---------- */
const EMPTY = {
  name: "",
  sex: "m",
  age: 23,
  height: 180,
  weight: 83,
  target: 79,
  goal: "deficit",
  activity: 1.55,
  place: "gym",
  days: 4,
  level: "principiante"
};
function Onboarding({
  initial,
  edit,
  onDone,
  onCancel
}) {
  const [s, setS] = useState(0);
  const [f, setF] = useState(() => ({
    ...EMPTY,
    ...(initial || {})
  }));
  const set = (k, v) => setF(x => ({
    ...x,
    [k]: v
  }));
  const T = calcTargets(f),
    plan = buildPlan(f),
    steps = 8;
  const next = () => setS(Math.min(steps - 1, s + 1));
  const num = k => v => set(k, Math.max(0, +v || 0));
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-md mx-auto min-h-screen px-4 pt-6 pb-10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "disp text-3xl font-extrabold"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[#3B82F6]"
  }, "GlowUp"), " ", /*#__PURE__*/React.createElement("span", {
    className: "text-[#10B981]"
  }, "23")), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-4"
  }, edit ? "Edita tus datos" : "2 minutos y tu plan está listo"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1 mb-5"
  }, Array.from({
    length: steps
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "h-1 flex-1 rounded " + (i <= s ? "bg-[#3B82F6]" : "bg-[#1e2b4a]")
  }))), s === 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-1"
  }, "\xBFC\xF3mo te llamas?"), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400 mb-3"
  }, "Solo para saludarte dentro de la app."), /*#__PURE__*/React.createElement("input", {
    placeholder: "Tu nombre",
    value: f.name,
    onChange: e => set("name", e.target.value)
  }), /*#__PURE__*/React.createElement("div", {
    className: "font-semibold mt-4 mb-2"
  }, "Sexo"), /*#__PURE__*/React.createElement(Chip, {
    active: f.sex === "m",
    onClick: () => set("sex", "m"),
    title: "Hombre"
  }), /*#__PURE__*/React.createElement(Chip, {
    active: f.sex === "f",
    onClick: () => set("sex", "f"),
    title: "Mujer"
  })), s === 1 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-3"
  }, "Edad y altura"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-1"
  }, "Edad (a\xF1os)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    value: f.age,
    onChange: e => num("age")(e.target.value)
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-1"
  }, "Altura (cm)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    value: f.height,
    onChange: e => num("height")(e.target.value)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500 mt-3"
  }, "Ejemplo: 180 cm. Lo necesito para calcular tus calor\xEDas.")), s === 2 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-3"
  }, "Tu peso"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-1"
  }, "Peso actual (kg)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    step: "0.1",
    inputMode: "decimal",
    value: f.weight,
    onChange: e => num("weight")(e.target.value)
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-1"
  }, "Peso objetivo (kg)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    step: "0.1",
    inputMode: "decimal",
    value: f.target,
    onChange: e => num("target")(e.target.value)
  })))), s === 3 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-3"
  }, "\xBFQu\xE9 quieres conseguir?"), GOALS.map(g => /*#__PURE__*/React.createElement(Chip, {
    key: g[0],
    active: f.goal === g[0],
    onClick: () => set("goal", g[0]),
    title: g[1],
    sub: g[2]
  }))), s === 4 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-3"
  }, "\xBFCu\xE1nto te mueves al d\xEDa?"), ACTS.map(a => /*#__PURE__*/React.createElement(Chip, {
    key: a[0],
    active: +f.activity === a[0],
    onClick: () => set("activity", a[0]),
    title: a[1],
    sub: a[2]
  }))), s === 5 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-3"
  }, "\xBFCu\xE1ntos d\xEDas entrenas por semana?"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-5 gap-2 mb-4"
  }, [2, 3, 4, 5, 6].map(d => /*#__PURE__*/React.createElement("button", {
    key: d,
    onClick: () => set("days", d),
    className: "rounded-lg py-3 disp text-xl font-bold " + (+f.days === d ? "bg-[#3B82F6]" : "bg-[#1e2b4a]")
  }, d))), /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-3"
  }, "\xBFD\xF3nde entrenas?"), PLACES.map(p => /*#__PURE__*/React.createElement(Chip, {
    key: p[0],
    active: f.place === p[0],
    onClick: () => set("place", p[0]),
    title: p[1],
    sub: p[2]
  }))), s === 6 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-3"
  }, "Tu experiencia"), LEVELS.map(l => /*#__PURE__*/React.createElement(Chip, {
    key: l[0],
    active: f.level === l[0],
    onClick: () => set("level", l[0]),
    title: l[1],
    sub: l[2]
  }))), s === 7 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold mb-1"
  }, "Tu plan est\xE1 listo", f.name ? ", " + f.name : ""), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400 mb-3"
  }, "Puedes cambiar estos datos cuando quieras."), /*#__PURE__*/React.createElement("div", {
    className: "card mb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "\uD83C\uDF7D\uFE0F Dieta diaria"), /*#__PURE__*/React.createElement("div", {
    className: "disp text-5xl font-extrabold text-[#3B82F6]"
  }, T.kcal, /*#__PURE__*/React.createElement("span", {
    className: "text-lg text-slate-400 ml-1"
  }, "kcal")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 mt-2 text-center text-sm"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-xl font-bold text-[#10B981]"
  }, T.prot, "g"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "prote\xEDna")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-xl font-bold text-[#3B82F6]"
  }, T.carbs, "g"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "carbos")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-xl font-bold text-[#F59E0B]"
  }, T.fat, "g"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "grasas"))), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mt-2"
  }, "Agua: ", (T.water / 1000).toFixed(1), " L \xB7 Gasto estimado: ", T.tdee, " kcal")), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "\uD83C\uDFCB\uFE0F Entrenamiento \xB7 ", f.days, " d\xEDas"), plan.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "text-sm py-1 border-b border-[#1e2b4a] last:border-0 flex justify-between"
  }, /*#__PURE__*/React.createElement("span", null, d.n), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, d.ex.length, " ej."))))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-6"
  }, s > 0 && /*#__PURE__*/React.createElement("button", {
    className: "btn2 flex-1",
    onClick: () => setS(s - 1)
  }, "Atr\xE1s"), s < steps - 1 ? /*#__PURE__*/React.createElement("button", {
    className: "btn flex-1",
    onClick: next
  }, "Continuar") : /*#__PURE__*/React.createElement("button", {
    className: "btn flex-1",
    onClick: () => onDone(f)
  }, "Empezar")), edit && /*#__PURE__*/React.createElement("button", {
    className: "w-full mt-4 text-xs text-slate-400",
    onClick: onCancel
  }, "Cancelar sin guardar"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-600 mt-4 text-center"
  }, "Datos solo en tu m\xF3vil. No se env\xEDan a ning\xFAn servidor."));
}

/* ---------- inicio ---------- */
function Dashboard({
  profile,
  T,
  day,
  setDay,
  streak,
  weights,
  markDone,
  doneToday,
  plan
}) {
  const prot = day.food.reduce((a, f) => a + f.p, 0);
  const w = weights.length ? weights[weights.length - 1].w : profile.weight;
  const start = weights.length ? weights[0].w : profile.weight;
  const total = start - profile.target;
  const pct = total === 0 ? 100 : Math.max(0, Math.min(100, (start - w) / total * 100));
  const goalTxt = (GOALS.find(g => g[0] === profile.goal) || GOALS[0])[1];
  const items = [["🏋️ Entrenamiento: " + plan[0].n, day.train, () => setDay({
    train: !day.train
  })], ["🍗 Proteína restante: " + Math.max(0, T.prot - Math.round(prot)) + " g", prot >= T.prot, () => {}], ["💧 Agua: " + (day.water / 1000).toFixed(2) + " / " + (T.water / 1000).toFixed(1) + " L", day.water >= T.water, () => {}], ["😴 Descanso (7-9 h)", day.sleep, () => setDay({
    sleep: !day.sleep
  })]];
  const n = items.filter(i => i[1]).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("section", {
    className: "pt-1 pb-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400"
  }, profile.name ? "Hola, " + profile.name + " · " : "", goalTxt), /*#__PURE__*/React.createElement("div", {
    className: "disp text-7xl leading-none font-extrabold"
  }, w, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl text-slate-400 ml-1"
  }, "kg")), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400 mt-2"
  }, profile.age, " a\xF1os \xB7 ", (profile.height / 100).toFixed(2), " m \xB7 meta ", profile.target, " kg. Llevas el ", Math.round(pct), "% del camino."), /*#__PURE__*/React.createElement("div", {
    className: "mt-3"
  }, /*#__PURE__*/React.createElement(Tape, {
    w: w,
    start: start,
    target: profile.target
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 border-y border-[#243457] py-3 text-center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-5xl font-bold text-[#F59E0B]"
  }, streak), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "d\xEDas de racha")), /*#__PURE__*/React.createElement("div", {
    className: "border-l border-[#243457]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "disp text-5xl font-bold text-[#10B981]"
  }, n, "/4"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "tareas de hoy"))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-3"
  }, "Misi\xF3n de hoy"), items.map((it, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: it[2],
    className: "w-full flex items-center gap-3 py-2.5 text-left border-b border-[#1e2b4a] last:border-0"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-6 h-6 rounded-md border-2 flex items-center justify-center text-sm " + (it[1] ? "bg-[#10B981] border-[#10B981]" : "border-slate-600")
  }, it[1] ? "✓" : ""), /*#__PURE__*/React.createElement("span", {
    className: it[1] ? "line-through text-slate-500" : ""
  }, it[0]))), /*#__PURE__*/React.createElement("button", {
    disabled: n < 3 || doneToday,
    onClick: markDone,
    className: "btn w-full mt-3 " + (n < 3 || doneToday ? "opacity-40" : "")
  }, doneToday ? "✅ Día cumplido" : "Marcar día cumplido (mín. 3/4)")), /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl text-center font-semibold text-[#F59E0B] px-2 py-2"
  }, "\u201C", QUOTES[new Date().getDate() % QUOTES.length], "\u201D"));
}
function RestTimer() {
  const [sec, setSec] = useState(0),
    [tot, setTot] = useState(90),
    [run, setRun] = useState(false);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setSec(s => {
      if (s <= 1) {
        clearInterval(id);
        setRun(false);
        beep();
        return 0;
      }
      return s - 1;
    }), 1000);
    return () => clearInterval(id);
  }, [run]);
  const beep = () => {
    try {
      const a = new (window.AudioContext || window.webkitAudioContext)();
      [0, .3, .6].forEach(t => {
        const o = a.createOscillator();
        o.frequency.value = 880;
        o.connect(a.destination);
        o.start(a.currentTime + t);
        o.stop(a.currentTime + t + .2);
      });
      navigator.vibrate && navigator.vibrate([200, 100, 200]);
    } catch (e) {}
  };
  const start = t => {
    setTot(t);
    setSec(t);
    setRun(true);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "card flex items-center gap-4"
  }, /*#__PURE__*/React.createElement(Ring, {
    v: sec,
    max: tot,
    size: 90,
    color: "#F59E0B",
    label: sec + "s",
    sub: "descanso"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 grid grid-cols-2 gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: () => start(60)
  }, "60 s"), /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: () => start(90)
  }, "90 s"), /*#__PURE__*/React.createElement("button", {
    className: "btn2 col-span-2",
    onClick: () => {
      setRun(false);
      setSec(0);
    }
  }, "Parar")));
}
function VideoModal({
  ex,
  onClose
}) {
  const id = ex[4];
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4",
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-full max-w-md",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start justify-between gap-2 mb-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-semibold"
  }, ex[0]), /*#__PURE__*/React.createElement("button", {
    className: "text-slate-300 text-xl leading-none px-1",
    onClick: onClose
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl overflow-hidden bg-black aspect-video"
  }, /*#__PURE__*/React.createElement("iframe", {
    className: "w-full h-full",
    src: "https://www.youtube-nocookie.com/embed/" + id + "?rel=0&playsinline=1&modestbranding=1",
    title: ex[0],
    referrerPolicy: "origin",
    allow: "encrypted-media; picture-in-picture; fullscreen",
    allowFullScreen: true
  })), /*#__PURE__*/React.createElement("a", {
    href: "https://www.youtube.com/watch?v=" + id,
    target: "_blank",
    rel: "noreferrer",
    className: "btn w-full mt-2 block text-center"
  }, "Abrir en YouTube"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500 mt-2"
  }, "V\xEDdeo de t\xE9cnica \xB7 necesita conexi\xF3n a internet")));
}
function Training({
  setTrain,
  plan,
  profile
}) {
  const [d, setD] = useState(0);
  const [w, setW] = useLS("gu_w", {});
  const [prev, setPrev] = useLS("gu_prev", {});
  const [done, setDone] = useLS("gu_done", {});
  const [week, setWeek] = useLS("gu_week", 1);
  const [open, setOpen] = useState(null);
  const [vid, setVid] = useState(null);
  const day = plan[Math.min(d, plan.length - 1)];
  const key = i => d + "-" + i;
  const wt = i => w[key(i)] ?? day.ex[i][2];
  const nDone = day.ex.filter((_, i) => done[key(i)]).length;
  useEffect(() => {
    if (nDone === day.ex.length) setTrain();
  }, [nDone, d]);
  const closeWeek = () => {
    const p = {};
    plan.forEach((dd, a) => dd.ex.forEach((e, i) => {
      p[a + "-" + i] = w[a + "-" + i] ?? e[2];
    }));
    setPrev(p);
    setDone({});
    setWeek(week + 1);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 overflow-x-auto pb-1"
  }, plan.map((x, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => setD(i),
    className: "px-3 py-2 rounded-xl whitespace-nowrap text-sm " + (i === d ? "bg-[#3B82F6] font-bold" : "bg-[#1e2b4a]")
  }, x.n.split(" · ")[0]))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold"
  }, day.n), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-[#10B981]"
  }, nDone, "/", day.ex.length)), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "Semana ", week, " \xB7 ", profile.place === "home" ? "En casa" : "Gimnasio", " \xB7 calienta 5 min \xB7 descansa 60-90 s entre series")), /*#__PURE__*/React.createElement(RestTimer, null), day.ex.map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setDone({
      ...done,
      [key(i)]: !done[key(i)]
    }),
    className: "w-7 h-7 shrink-0 rounded-md border-2 " + (done[key(i)] ? "bg-[#10B981] border-[#10B981]" : "border-slate-600")
  }, done[key(i)] ? "✓" : ""), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold " + (done[key(i)] ? "line-through text-slate-500" : "")
  }, e[0]), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, e[1], " \xB7 semana pasada: ", prev[key(i)] != null ? prev[key(i)] + " kg" : "—")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    onClick: () => setW({
      ...w,
      [key(i)]: Math.max(0, wt(i) - 2.5)
    })
  }, "\u2212"), /*#__PURE__*/React.createElement("div", {
    className: "w-14 text-center font-bold"
  }, wt(i), /*#__PURE__*/React.createElement("span", {
    className: "text-xs text-slate-400"
  }, " kg")), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    onClick: () => setW({
      ...w,
      [key(i)]: wt(i) + 2.5
    })
  }, "+"))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-4 mt-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "text-xs text-blue-400",
    onClick: () => setOpen(open === key(i) ? null : key(i))
  }, open === key(i) ? "Ocultar técnica" : "Ver técnica"), /*#__PURE__*/React.createElement("button", {
    className: "text-xs font-semibold text-[#10B981]",
    onClick: () => setVid(e)
  }, "\u25B6 Ver v\xEDdeo")), open === key(i) && /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-300 mt-1 bg-[#0b1226] rounded-lg p-2"
  }, e[3]))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-1"
  }, "\uD83D\uDCC8 Sobrecarga progresiva"), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400 mb-3"
  }, "Si completaste todas las series con buena t\xE9cnica, sube +2,5 kg la pr\xF3xima semana. Al cerrar la semana se guardan tus pesos y se reinician las casillas."), /*#__PURE__*/React.createElement("button", {
    className: "btn w-full",
    onClick: closeWeek
  }, "Cerrar semana ", week)), vid && /*#__PURE__*/React.createElement(VideoModal, {
    ex: vid,
    onClose: () => setVid(null)
  }));
}
function Nutrition({
  day,
  setDay,
  T,
  profile,
  plan
}) {
  const tot = day.food.reduce((a, f) => ({
    k: a.k + f.k,
    p: a.p + f.p,
    c: a.c + f.c,
    f: a.f + f.f
  }), {
    k: 0,
    p: 0,
    c: 0,
    f: 0
  });
  const [cf, setCf] = useState({
    n: "",
    k: "",
    p: "",
    c: "",
    f: ""
  });
  const add = f => setDay({
    food: [...day.food, {
      n: f[0],
      k: f[1],
      p: f[2],
      c: f[3],
      f: f[4]
    }]
  });
  const goalTxt = (GOALS.find(g => g[0] === profile.goal) || GOALS[0])[1];
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card flex items-center gap-4"
  }, /*#__PURE__*/React.createElement(Ring, {
    v: tot.k,
    max: T.kcal,
    color: "#3B82F6",
    label: Math.round(tot.k),
    sub: "de " + T.kcal + " kcal"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/React.createElement(Bar, {
    label: "Prote\xEDna",
    v: tot.p,
    max: T.prot,
    color: "#10B981"
  }), /*#__PURE__*/React.createElement(Bar, {
    label: "Carbohidratos",
    v: tot.c,
    max: T.carbs,
    color: "#3B82F6"
  }), /*#__PURE__*/React.createElement(Bar, {
    label: "Grasas",
    v: tot.f,
    max: T.fat,
    color: "#F59E0B"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-1"
  }, "\uD83C\uDF7D\uFE0F Tu reparto de comidas"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-2"
  }, goalTxt, " \xB7 ", T.kcal, " kcal y ", T.prot, " g de prote\xEDna al d\xEDa"), MEALS.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "py-2 border-b border-[#1e2b4a] last:border-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-semibold"
  }, m[0]), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, Math.round(T.kcal * m[1]), " kcal \xB7 ", Math.round(T.prot * m[1]), " g P")), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, m[2]))), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500 mt-2"
  }, "Come esa prote\xEDna en cada comida. El resto de calor\xEDas se reparte entre carbohidratos y grasas.")), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "\uD83D\uDCA7 Agua \xB7 ", (day.water / 1000).toFixed(2), " / ", (T.water / 1000).toFixed(1), " L"), /*#__PURE__*/React.createElement("div", {
    className: "h-2.5 rounded-full bg-[#1e2b4a] mb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-2.5 rounded-full bg-[#3B82F6]",
    style: {
      width: Math.min(day.water / T.water * 100, 100) + "%",
      transition: "width .4s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn flex-1",
    onClick: () => setDay({
      water: day.water + 250
    })
  }, "+250 ml"), /*#__PURE__*/React.createElement("button", {
    className: "btn flex-1",
    onClick: () => setDay({
      water: day.water + 500
    })
  }, "+500 ml"), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    onClick: () => setDay({
      water: Math.max(0, day.water - 250)
    })
  }, "\u2212"))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "Calculadora r\xE1pida \xB7 toca para a\xF1adir"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 gap-2"
  }, FOODS.map((f, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    onClick: () => add(f),
    className: "btn2 flex justify-between text-left text-sm"
  }, /*#__PURE__*/React.createElement("span", null, f[0]), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, f[1], " kcal \xB7 ", f[2], "P")))), /*#__PURE__*/React.createElement("div", {
    className: "font-semibold mt-4 mb-2 text-sm"
  }, "Alimento personalizado"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-4 gap-2"
  }, /*#__PURE__*/React.createElement("input", {
    className: "col-span-4",
    placeholder: "Nombre",
    value: cf.n,
    onChange: e => setCf({
      ...cf,
      n: e.target.value
    })
  }), ["k", "p", "c", "f"].map(k => /*#__PURE__*/React.createElement("input", {
    key: k,
    type: "number",
    inputMode: "decimal",
    placeholder: {
      k: "kcal",
      p: "Prot",
      c: "Carb",
      f: "Gras"
    }[k],
    value: cf[k],
    onChange: e => setCf({
      ...cf,
      [k]: e.target.value
    })
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn w-full mt-2",
    onClick: () => {
      if (!cf.n) return;
      add([cf.n, +cf.k || 0, +cf.p || 0, +cf.c || 0, +cf.f || 0]);
      setCf({
        n: "",
        k: "",
        p: "",
        c: "",
        f: ""
      });
    }
  }, "A\xF1adir")), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "Registro de hoy"), day.food.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-500"
  }, "A\xFAn no has registrado comidas."), day.food.map((f, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "flex justify-between items-center py-1.5 text-sm border-b border-[#1e2b4a] last:border-0"
  }, /*#__PURE__*/React.createElement("span", null, f.n), /*#__PURE__*/React.createElement("span", {
    className: "text-slate-400"
  }, f.k, " kcal \xB7 ", f.p, "P ", /*#__PURE__*/React.createElement("button", {
    className: "ml-2 text-red-400",
    onClick: () => setDay({
      food: day.food.filter((_, j) => j !== i)
    })
  }, "\u2715"))))), /*#__PURE__*/React.createElement("div", {
    className: "card text-xs text-slate-400"
  }, "Plan de ", plan.length, " d\xEDas: ", plan.map(p => p.n.split(" · ")[1]).join(" · ")));
}
function Progress({
  weights,
  setWeights,
  meas,
  setMeas,
  profile,
  T
}) {
  const [nw, setNw] = useState(""),
    [m, setM] = useState({
      arm: "",
      sh: "",
      ch: "",
      wa: ""
    }),
    [photos, setPhotos] = useState([]);
  const start = weights.length ? weights[0] : {
    d: today(),
    w: profile.weight
  };
  const cur = weights.length ? weights[weights.length - 1].w : profile.weight;
  const left = +(cur - profile.target).toFixed(1);
  const pace = profile.goal === "surplus" ? 0.25 : profile.goal === "deficit" ? 0.4 : 0.2;
  const weeks = Math.abs(left) == 0 ? 0 : Math.ceil(Math.abs(left) / pace);
  const eta = weeks ? new Date(Date.now() + weeks * 7 * 864e5).toISOString().slice(0, 10) : "—";
  const pick = e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setPhotos(x => [...x, {
      src: r.result,
      d: today()
    }]);
    r.readAsDataURL(f);
  };
  const L = {
    arm: "Brazo",
    sh: "Hombros",
    ch: "Pecho",
    wa: "Cintura"
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "Evoluci\xF3n del peso"), /*#__PURE__*/React.createElement(Chart, {
    data: weights
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    step: "0.1",
    inputMode: "decimal",
    placeholder: "Peso hoy (kg)",
    value: nw,
    onChange: e => setNw(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn",
    onClick: () => {
      if (!+nw) return;
      setWeights([...weights.filter(x => x.d !== today()), {
        d: today(),
        w: +nw
      }].sort((a, b) => a.d.localeCompare(b.d)));
      setNw("");
    }
  }, "Guardar"))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-1"
  }, "\u23F3 Tiempo hasta la meta"), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400 mb-3"
  }, "Est\xE1s en ", cur, " kg y tu meta es ", profile.target, " kg. A un ritmo de ", pace, " kg por semana faltan unas ", weeks, " semanas (\u2248 ", eta, ")."), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 text-center"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold"
  }, start.w), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "inicio")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold text-[#F59E0B]"
  }, cur), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "ahora")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-2xl font-bold text-[#10B981]"
  }, profile.target), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "meta")))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "Medidas semanales (cm)"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-2"
  }, Object.keys(L).map(k => /*#__PURE__*/React.createElement("input", {
    key: k,
    type: "number",
    inputMode: "decimal",
    placeholder: L[k],
    value: m[k],
    onChange: e => setM({
      ...m,
      [k]: e.target.value
    })
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn w-full mt-2",
    onClick: () => {
      if (!Object.values(m).some(Boolean)) return;
      setMeas([...meas, {
        d: today(),
        ...m
      }]);
      setM({
        arm: "",
        sh: "",
        ch: "",
        wa: ""
      });
    }
  }, "Registrar medidas"), /*#__PURE__*/React.createElement("div", {
    className: "mt-3 overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full text-sm"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "text-slate-400 text-left"
  }, /*#__PURE__*/React.createElement("th", null, "Fecha"), Object.values(L).map(l => /*#__PURE__*/React.createElement("th", {
    key: l
  }, l)))), /*#__PURE__*/React.createElement("tbody", null, meas.slice(-6).reverse().map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    className: "border-t border-[#1e2b4a]"
  }, /*#__PURE__*/React.createElement("td", {
    className: "py-1"
  }, r.d.slice(5)), /*#__PURE__*/React.createElement("td", null, r.arm || "-"), /*#__PURE__*/React.createElement("td", null, r.sh || "-"), /*#__PURE__*/React.createElement("td", null, r.ch || "-"), /*#__PURE__*/React.createElement("td", null, r.wa || "-"))))))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "\uD83D\uDCF8 Fotos de progreso mensual"), /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    onChange: pick
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-500 mt-1"
  }, "Las fotos solo se guardan mientras esta pesta\xF1a est\xE9 abierta."), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 mt-2"
  }, photos.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i
  }, /*#__PURE__*/React.createElement("img", {
    src: p.src,
    className: "rounded-lg aspect-[3/4] object-cover w-full"
  }), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-center text-slate-400"
  }, p.d))))));
}
function Backup() {
  const [mode, setMode] = useState(null),
    [txt, setTxt] = useState(""),
    [msg, setMsg] = useState(""),
    [pending, setPending] = useState(null);
  const snapshot = () => {
    const o = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf("gu_") === 0) o[k] = localStorage.getItem(k);
      }
    } catch (e) {}
    return JSON.stringify({
      app: "glowup23",
      formato: 1,
      fecha: today(),
      datos: o
    });
  };
  const copy = async () => {
    const s = snapshot();
    try {
      await navigator.clipboard.writeText(s);
      setMsg("Copia copiada. Pégala en una nota o envíatela por correo.");
    } catch (e) {
      setTxt(s);
      setMode("exporto");
      setMsg("Copia el texto del recuadro y guárdalo.");
    }
  };
  const check = () => {
    try {
      const o = JSON.parse(txt);
      const d = o && (o.datos || o.data);
      if (!d || typeof d !== "object") return setMsg("Ese texto no es una copia válida.");
      const keys = Object.keys(d).filter(k => k.indexOf("gu_") === 0);
      if (!keys.length) return setMsg("La copia no tiene datos de la app.");
      setPending({
        keys,
        d
      });
      setMsg("Copia de " + (o.fecha || "fecha desconocida") + " con " + keys.length + " bloques de datos. Pulsa el botón rojo si es la correcta.");
    } catch (e) {
      setMsg("No se pudo leer el texto. Revisa que esté completo.");
    }
  };
  const restore = () => {
    if (!pending) return;
    try {
      Object.keys(localStorage).filter(k => k.indexOf("gu_") === 0).forEach(k => localStorage.removeItem(k));
      pending.keys.forEach(k => localStorage.setItem(k, pending.d[k]));
      setMsg("Datos restaurados. Recargando…");
      setTimeout(() => location.reload(), 600);
    } catch (e) {
      setMsg("No se pudieron guardar los datos.");
    }
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-1"
  }, "\uD83D\uDCBE Copia de seguridad"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-3"
  }, "Tus datos solo est\xE1n en este m\xF3vil. Haz una copia antes de desinstalar la app o de cambiar de tel\xE9fono."), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn flex-1",
    onClick: copy
  }, "Copiar copia"), /*#__PURE__*/React.createElement("button", {
    className: "btn2 flex-1",
    onClick: () => {
      setTxt(snapshot());
      setMode(mode === "exporto" ? null : "exporto");
      setPending(null);
      setMsg("");
    }
  }, "Ver texto")), /*#__PURE__*/React.createElement("button", {
    className: "btn2 w-full mt-2",
    onClick: () => {
      setTxt("");
      setMode(mode === "importa" ? null : "importa");
      setPending(null);
      setMsg("");
    }
  }, "Restaurar una copia"), mode === "exporto" && /*#__PURE__*/React.createElement("textarea", {
    readOnly: true,
    value: txt,
    className: "w-full mt-2 h-32"
  }), mode === "importa" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("textarea", {
    value: txt,
    onChange: e => {
      setTxt(e.target.value);
      setPending(null);
      setMsg("");
    },
    placeholder: "Pega aqu\xED el texto de tu copia",
    className: "w-full mt-2 h-32"
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn w-full mt-2",
    onClick: check
  }, "Comprobar copia"), pending && /*#__PURE__*/React.createElement("button", {
    className: "btn w-full mt-2",
    style: {
      background: "#DC2626"
    },
    onClick: restore
  }, "Reemplazar mis datos")), msg && /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-300 mt-2"
  }, msg));
}
function Guide({
  profile,
  onEdit
}) {
  const [o, setO] = useState(0);
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-1"
  }, "Tu perfil"), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400"
  }, (GOALS.find(g => g[0] === profile.goal) || GOALS[0])[1], " \xB7 ", profile.days, " d\xEDas \xB7 ", profile.place === "home" ? "casa" : "gimnasio", " \xB7 ", profile.level), /*#__PURE__*/React.createElement("button", {
    className: "btn2 w-full mt-2",
    onClick: onEdit
  }, "Cambiar mis datos y recalcular el plan")), /*#__PURE__*/React.createElement(Backup, null), GUIDE.map((g, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "card"
  }, /*#__PURE__*/React.createElement("button", {
    className: "w-full text-left font-bold flex justify-between",
    onClick: () => setO(o === i ? -1 : i)
  }, /*#__PURE__*/React.createElement("span", null, g[0]), /*#__PURE__*/React.createElement("span", null, o === i ? "−" : "+")), o === i && /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-300 mt-2 leading-relaxed"
  }, g[1]))), /*#__PURE__*/React.createElement("div", {
    className: "card text-xs text-slate-500"
  }, "Esta app es orientativa y no sustituye el consejo de un m\xE9dico o dietista. Consulta con un profesional si tienes dudas de salud."));
}
function App() {
  const [profile, setProfile] = useLS("gu_profile", null);
  const [days, setDays] = useLS("gu_days", {});
  const [weights, setWeights] = useLS("gu_weights", []);
  const [meas, setMeas] = useLS("gu_meas", []);
  const [, setStart] = useLS("gu_start", today());
  const [streakDates, setSD] = useLS("gu_streak", []);
  const [tab, setTab] = useState("home");
  const [edit, setEdit] = useState(false);
  if (!profile || edit) return /*#__PURE__*/React.createElement(Onboarding, {
    initial: profile || null,
    edit: !!profile,
    onDone: p => {
      setProfile(p);
      if (!weights.length) setWeights([{
        d: today(),
        w: p.weight
      }]);
      setStart(today());
      setEdit(false);
    },
    onCancel: () => setEdit(false)
  });
  const T = calcTargets(profile),
    plan = buildPlan(profile);
  const day = {
    food: [],
    water: 0,
    sleep: false,
    train: false,
    ...(days[today()] || {})
  };
  const setDay = p => setDays(d => ({
    ...d,
    [today()]: {
      food: [],
      water: 0,
      sleep: false,
      train: false,
      ...(d[today()] || {}),
      ...p
    }
  }));
  let streak = 0;
  {
    const s = new Set(streakDates);
    const dt = new Date();
    if (!s.has(today())) dt.setDate(dt.getDate() - 1);
    while (s.has(dt.toISOString().slice(0, 10))) {
      streak++;
      dt.setDate(dt.getDate() - 1);
    }
  }
  const tabs = [["home", "Inicio"], ["train", "Entreno"], ["nutri", "Nutrición"], ["prog", "Progreso"], ["guide", "Guía"]];
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-md mx-auto min-h-screen pb-24"
  }, /*#__PURE__*/React.createElement("header", {
    className: "px-4 pt-4 pb-3 sticky top-0 z-10 flex items-center justify-between",
    style: {
      background: "#0F172A"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp text-3xl font-extrabold tracking-tight"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[#3B82F6]"
  }, "GlowUp"), " ", /*#__PURE__*/React.createElement("span", {
    className: "text-[#10B981]"
  }, "23")), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, profile.name ? profile.name + " · " : "", (profile.height / 100).toFixed(2), " m \xB7 ", profile.weight, " kg")), /*#__PURE__*/React.createElement("button", {
    onClick: () => setEdit(true),
    className: "w-9 h-9 rounded-full bg-[#1e2b4a] text-lg",
    "aria-label": "Perfil"
  }, "\u2699\uFE0F")), /*#__PURE__*/React.createElement("main", {
    className: "px-4 mt-2"
  }, tab === "home" && /*#__PURE__*/React.createElement(Dashboard, {
    profile: profile,
    T: T,
    day: day,
    setDay: setDay,
    streak: streak,
    weights: weights,
    markDone: () => setSD([...streakDates, today()]),
    doneToday: streakDates.includes(today()),
    plan: plan
  }), tab === "train" && /*#__PURE__*/React.createElement(Training, {
    setTrain: () => !day.train && setDay({
      train: true
    }),
    plan: plan,
    profile: profile
  }), tab === "nutri" && /*#__PURE__*/React.createElement(Nutrition, {
    day: day,
    setDay: setDay,
    T: T,
    profile: profile,
    plan: plan
  }), tab === "prog" && /*#__PURE__*/React.createElement(Progress, {
    weights: weights,
    setWeights: setWeights,
    meas: meas,
    setMeas: setMeas,
    profile: profile,
    T: T
  }), tab === "guide" && /*#__PURE__*/React.createElement(Guide, {
    profile: profile,
    onEdit: () => setEdit(true)
  })), /*#__PURE__*/React.createElement("nav", {
    className: "fixed bottom-0 inset-x-0 border-t border-[#1e2b4a]",
    style: {
      background: "#0b1226",
      paddingBottom: "env(safe-area-inset-bottom,0px)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-md mx-auto flex"
  }, tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t[0],
    onClick: () => setTab(t[0]),
    className: "flex-1 py-2.5 text-center " + (tab === t[0] ? "text-[#3B82F6]" : "text-slate-500")
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-0.5 mb-2 " + (tab === t[0] ? "bg-[#3B82F6]" : "bg-transparent")
  }), /*#__PURE__*/React.createElement("div", {
    className: "disp text-base font-semibold tracking-wide"
  }, t[1]))))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
