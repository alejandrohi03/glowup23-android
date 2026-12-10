const {
  useState,
  useEffect,
  useRef
} = React;
const today = () => new Date().toISOString().slice(0, 10);
const C = {
  ochre: "#E0A34A",
  sage: "#8FAF95",
  bone: "#F0E7D8",
  line: "#3A3228",
  mute: "#A79A86"
};
const fmt = n => (Math.round(n * 10) / 10).toString().replace(".", ",");
const dAgo = n => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const isPhotoKey = k => k === "gu_photos" || k.indexOf("gu_photo_") === 0;
const daysBetween = (a, b) => Math.round((new Date(b + "T00:00:00") - new Date(a + "T00:00:00")) / 864e5);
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

/* ---------- biblioteca de ejercicios (g=grupo, p=dónde, v=vídeo, w=peso inicial, c=técnica) ---------- */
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
const fold = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const FOODS = [{
  n: "Pechuga de pollo 150 g",
  k: 250,
  p: 46,
  c: 0,
  f: 5
}, {
  n: "Huevos ×3",
  k: 215,
  p: 19,
  c: 1,
  f: 15
}, {
  n: "Tortilla de 3 huevos",
  k: 250,
  p: 20,
  c: 2,
  f: 18
}, {
  n: "Atún al natural, 1 lata",
  k: 120,
  p: 26,
  c: 0,
  f: 1
}, {
  n: "Queso batido 0% 250 g",
  k: 175,
  p: 31,
  c: 10,
  f: 1
}, {
  n: "Yogur griego 125 g",
  k: 130,
  p: 10,
  c: 4,
  f: 8
}, {
  n: "Leche semidesnatada 250 ml",
  k: 115,
  p: 8,
  c: 12,
  f: 4
}, {
  n: "Salmón 150 g",
  k: 310,
  p: 32,
  c: 0,
  f: 20
}, {
  n: "Merluza 150 g",
  k: 130,
  p: 27,
  c: 0,
  f: 2
}, {
  n: "Carne picada 5% 150 g",
  k: 240,
  p: 32,
  c: 0,
  f: 12
}, {
  n: "Pavo en lonchas 100 g",
  k: 105,
  p: 22,
  c: 1,
  f: 1
}, {
  n: "Lentejas cocidas 200 g",
  k: 230,
  p: 18,
  c: 40,
  f: 1
}, {
  n: "Garbanzos cocidos 200 g",
  k: 270,
  p: 15,
  c: 40,
  f: 4
}, {
  n: "Alubias cocidas 200 g",
  k: 220,
  p: 15,
  c: 34,
  f: 1
}, {
  n: "Arroz cocido 200 g",
  k: 260,
  p: 5,
  c: 57,
  f: 0
}, {
  n: "Pasta cocida 200 g",
  k: 290,
  p: 11,
  c: 58,
  f: 2
}, {
  n: "Patata cocida 200 g",
  k: 170,
  p: 4,
  c: 38,
  f: 0
}, {
  n: "Avena 60 g",
  k: 230,
  p: 8,
  c: 40,
  f: 4
}, {
  n: "Pan integral, 2 rebanadas",
  k: 160,
  p: 7,
  c: 28,
  f: 2
}, {
  n: "Pan de centeno, 2 rebanadas",
  k: 150,
  p: 6,
  c: 28,
  f: 1
}, {
  n: "Tostada integral",
  k: 80,
  p: 3,
  c: 14,
  f: 1
}, {
  n: "Tortitas de maíz ×3",
  k: 90,
  p: 1,
  c: 19,
  f: 1
}, {
  n: "Plátano",
  k: 105,
  p: 1,
  c: 27,
  f: 0
}, {
  n: "Manzana",
  k: 80,
  p: 0,
  c: 20,
  f: 0
}, {
  n: "Naranja",
  k: 65,
  p: 1,
  c: 15,
  f: 0
}, {
  n: "Kiwi",
  k: 45,
  p: 1,
  c: 10,
  f: 0
}, {
  n: "Fresas 150 g",
  k: 50,
  p: 1,
  c: 11,
  f: 0
}, {
  n: "Arándanos 100 g",
  k: 55,
  p: 1,
  c: 14,
  f: 0
}, {
  n: "Aguacate 100 g",
  k: 160,
  p: 2,
  c: 2,
  f: 15
}, {
  n: "Frutos secos 30 g",
  k: 180,
  p: 5,
  c: 5,
  f: 16
}, {
  n: "Crema de cacahuete 15 g",
  k: 90,
  p: 4,
  c: 3,
  f: 8
}, {
  n: "Aceite de oliva, 1 cda",
  k: 120,
  p: 0,
  c: 0,
  f: 14
}, {
  n: "Tomate",
  k: 20,
  p: 1,
  c: 4,
  f: 0
}, {
  n: "Ensalada mixta",
  k: 60,
  p: 2,
  c: 6,
  f: 3
}, {
  n: "Brócoli 200 g",
  k: 60,
  p: 5,
  c: 8,
  f: 1
}, {
  n: "Proteína en polvo 30 g",
  k: 115,
  p: 24,
  c: 2,
  f: 1
}, {
  n: "Barrita de proteína",
  k: 200,
  p: 20,
  c: 20,
  f: 5
}, {
  n: "Chocolate negro 20 g",
  k: 115,
  p: 2,
  c: 9,
  f: 8
}, {
  n: "Miel, 1 cda",
  k: 60,
  p: 0,
  c: 17,
  f: 0
}, {
  n: "Café con leche",
  k: 40,
  p: 2,
  c: 4,
  f: 2
}, {
  n: "Zumo de naranja 250 ml",
  k: 110,
  p: 2,
  c: 26,
  f: 0
}, {
  n: "Gazpacho 250 ml",
  k: 55,
  p: 2,
  c: 8,
  f: 1
}, {
  n: "Bocadillo de pavo",
  k: 300,
  p: 20,
  c: 40,
  f: 6
}, {
  n: "Pizza, 2 porciones",
  k: 480,
  p: 20,
  c: 60,
  f: 18
}, {
  n: "Hamburguesa completa",
  k: 600,
  p: 32,
  c: 45,
  f: 30
}, {
  n: "Tortilla de patata, 1 porción",
  k: 310,
  p: 12,
  c: 25,
  f: 18
}, {
  n: "Cerveza 330 ml",
  k: 140,
  p: 1,
  c: 11,
  f: 0
}, {
  n: "Refresco 330 ml",
  k: 130,
  p: 0,
  c: 33,
  f: 0
}];
const GUIDE = [["¿Qué es la sobrecarga progresiva?", "Para que el músculo crezca debe recibir un estímulo mayor que el anterior. Cada semana intenta un poco más: una o dos repeticiones, 2,5 kg o mejor técnica. Si completas todas las series con buena forma, sube peso la semana siguiente. Anota todo: lo que no se mide no progresa."], ["Cómo contar proteína fácilmente", "Apunta a 0,4-0,5 g por kg de peso en cada una de 4 comidas. Referencias: 150 g de pollo son unos 45 g, 3 huevos unos 19 g, una lata de atún unos 26 g, 250 g de queso batido unos 30 g. Repite tres o cuatro comidas base y el conteo se vuelve automático."], ["Sueño y recuperación", "Dormir menos de 6 h reduce la testosterona, la recuperación y aumenta el hambre. Apunta a 7-9 h, con horarios regulares, sin pantallas 1 h antes y habitación oscura y fresca. Es tan importante como entrenar."], ["Cómo se ajustan tus calorías", "Cada siete días miro la tendencia de tu peso de las dos últimas semanas. Si bajas menos de 0,4 kg por semana con la meta de perder grasa, quito 150 kcal. Si bajas más rápido, añado 150 kcal. En ganancia de músculo es al revés: la meta es subir 0,25 kg por semana. Nunca bajo de tu gasto en reposo ni cambio más de 400 kcal. El aviso sale en Inicio y el historial en Progreso."], ["Cardio y pesas", "Las pesas son la base: construyen músculo y suben tu gasto en reposo. El cardio suma (8-10 mil pasos al día, dos sesiones suaves por semana), pero no sustituye a la fuerza. No se puede quemar grasa localizada: el déficit calórico decide."], ["Por qué el peso no baja todos los días", "El agua, la sal y la digestión cambian el peso 1-2 kg de un día a otro. Mide siempre en las mismas condiciones: en ayunas, después del baño y sin ropa. Mira la media de la semana, no el dato de un día."]];
const QUOTES = ["La disciplina vence a la motivación.", "1% mejor cada día.", "Tu yo de dentro de 12 meses te lo agradecerá.", "No tienes que ser extremo, solo constante.", "Hoy suma. Mañana se nota."];

/* ---------- cálculos ---------- */
function calcTargets(p, adj = 0) {
  const bmr = Math.round(10 * p.weight + 6.25 * p.height - 5 * p.age + (p.sex === "m" ? 5 : -161));
  const tdee = Math.round(bmr * (+p.activity || 1.55));
  const f = p.goal === "deficit" ? 0.82 : p.goal === "surplus" ? 1.1 : 1;
  const base = Math.round(tdee * f / 10) * 10;
  const kcal = Math.max(Math.round(bmr * 1.05 / 10) * 10, Math.round((base + (+adj || 0)) / 10) * 10);
  const prot = Math.round(p.weight * (p.goal === "deficit" ? 2.2 : 1.8));
  const fat = Math.round(p.weight * 0.9);
  const carbs = Math.max(60, Math.round((kcal - prot * 4 - fat * 9) / 4));
  const water = Math.round(p.weight * 35 / 500) * 500;
  return {
    bmr,
    tdee,
    kcal,
    base,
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

/* ---------- ajuste semanal ---------- */
function weightTrend(weights) {
  const cut = dAgo(14);
  const ws = weights.filter(x => x.d >= cut).sort((a, b) => a.d.localeCompare(b.d));
  if (ws.length < 3 || daysBetween(ws[0].d, ws[ws.length - 1].d) < 5) return null;
  const n = ws.length,
    xs = ws.map(x => daysBetween(ws[0].d, x.d));
  const mx = xs.reduce((a, b) => a + b, 0) / n,
    my = ws.reduce((a, x) => a + x.w, 0) / n;
  let num = 0,
    den = 0;
  xs.forEach((x, i) => {
    const dx = x - mx;
    num += dx * (ws[i].w - my);
    den += dx * dx;
  });
  if (!den) return null;
  return {
    rate: +(num / den * 7).toFixed(2),
    n
  };
}
function weeklyDecision(profile, weights, adj) {
  const t = weightTrend(weights);
  if (!t) return null;
  const want = profile.goal === "deficit" ? -0.4 : profile.goal === "surplus" ? 0.25 : 0;
  const err = t.rate - want,
    tol = profile.goal === "maintain" ? 0.2 : 0.15;
  const T0 = calcTargets(profile);
  const cur = +(adj.delta || 0);
  let next = cur + (err > tol ? -150 : err < -tol ? 150 : 0);
  next = Math.max(next, Math.ceil((T0.bmr * 1.05 - T0.base) / 10) * 10);
  next = Math.max(-400, Math.min(400, next));
  return {
    rate: t.rate,
    want,
    step: next - cur,
    delta: next,
    changed: next !== cur,
    kcal: T0.base + next
  };
}
function trendText(profile, e) {
  const r = Math.abs(e.trend).toFixed(1).replace(".", ",");
  const move = Math.abs(e.trend) < 0.05 ? "Tu peso se mantiene" : e.trend > 0 ? "Tu peso sube " + r + " kg por semana" : "Tu peso baja " + r + " kg por semana";
  const aim = profile.goal === "deficit" ? "La meta es bajar 0,4 kg por semana." : profile.goal === "surplus" ? "La meta es subir 0,25 kg por semana." : "La meta es mantener el peso.";
  return move + ". " + aim;
}

/* ---------- piezas ---------- */
function Ring({
  v,
  max,
  size = 118,
  color,
  label,
  sub
}) {
  const r = size / 2 - 5,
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
    className: "-rotate-90",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: C.line,
    strokeWidth: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r: r,
    fill: "none",
    stroke: color,
    strokeWidth: "4",
    strokeDasharray: c,
    strokeDashoffset: c * (1 - p),
    style: {
      transition: "stroke-dashoffset .5s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 flex flex-col items-center justify-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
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
    className: "mb-3 last:mb-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-baseline"
  }, /*#__PURE__*/React.createElement("span", {
    className: "small"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "small mute num"
  }, Math.round(v), " / ", max, " ", unit)), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 2,
      background: C.line,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 2,
      width: Math.min(v / max * 100, 100) + "%",
      background: color,
      transition: "width .4s"
    }
  })));
}
function Opt({
  on,
  onClick,
  title,
  sub
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: "opt",
    "data-on": on ? 1 : 0,
    onClick: onClick
  }, /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, title), sub && /*#__PURE__*/React.createElement("div", {
    className: "d"
  }, sub));
}
function Tape({
  w,
  start,
  target
}) {
  const W = 320,
    p = 14,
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
    y1: "33",
    y2: "42",
    stroke: C.line,
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("text", {
    x: x(v),
    y: "55",
    fontSize: "10",
    fill: C.mute,
    textAnchor: "middle"
  }, v)));
  const c = Math.max(lo, Math.min(hi, w));
  const gx = Math.min(x(target - 1), x(target + 1)),
    gw = Math.abs(x(target - 1) - x(target + 1));
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 61",
    className: "w-full",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("line", {
    x1: p,
    y1: "42",
    x2: W - p,
    y2: "42",
    stroke: C.line,
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: gx,
    y: "32",
    width: gw,
    height: "10",
    fill: C.sage,
    opacity: ".22"
  }), /*#__PURE__*/React.createElement("line", {
    x1: gx,
    y1: "32",
    x2: gx + gw,
    y2: "32",
    stroke: C.sage,
    strokeWidth: "1"
  }), t, /*#__PURE__*/React.createElement("line", {
    x1: x(c),
    x2: x(c),
    y1: "6",
    y2: "42",
    stroke: C.ochre,
    strokeWidth: "2",
    style: {
      transition: "all .5s"
    }
  }), /*#__PURE__*/React.createElement("circle", {
    cx: x(c),
    cy: "6",
    r: "2.5",
    fill: C.ochre
  }));
}
function Chart({
  data
}) {
  if (data.length < 2) return /*#__PURE__*/React.createElement("div", {
    className: "small mute py-6"
  }, "A\xF1ade al menos dos pesos para ver la gr\xE1fica.");
  const W = 320,
    H = 132,
    p = 22,
    ws = data.map(d => d.w),
    mn = Math.min(...ws) - 1,
    mx = Math.max(...ws) + 1;
  const pts = data.map((d, i) => [p + i * (W - 2 * p) / (data.length - 1), H - p - (d.w - mn) / (mx - mn) * (H - 2 * p)]);
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 " + W + " " + H,
    className: "w-full",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: H - p,
    x2: W,
    y2: H - p,
    stroke: C.line,
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("polyline", {
    fill: "none",
    stroke: C.ochre,
    strokeWidth: "2",
    points: pts.map(q => q.join(",")).join(" ")
  }), pts.map((q, i) => /*#__PURE__*/React.createElement("g", {
    key: i
  }, /*#__PURE__*/React.createElement("circle", {
    cx: q[0],
    cy: q[1],
    r: "3",
    fill: C.bone
  }), /*#__PURE__*/React.createElement("text", {
    x: q[0],
    y: q[1] - 9,
    fontSize: "10",
    fill: C.mute,
    textAnchor: "middle"
  }, fmt(data[i].w)))));
}

/* ---------- cuestionario ---------- */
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
    className: "hd"
  }, "GlowUp ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.ochre
    }
  }, "23")), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, edit ? "Edita tus datos" : "2 minutos y tu plan está listo"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1.5 mt-4 mb-7"
  }, Array.from({
    length: steps
  }).map((_, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      height: 2,
      background: i <= s ? C.ochre : C.line
    }
  }))), s === 0 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, "\xBFC\xF3mo te llamas?"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-5"
  }, "Solo para saludarte dentro de la app."), /*#__PURE__*/React.createElement("input", {
    placeholder: "Tu nombre",
    value: f.name,
    onChange: e => set("name", e.target.value)
  }), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-6 mb-2"
  }, "Sexo"), /*#__PURE__*/React.createElement(Opt, {
    on: f.sex === "m",
    onClick: () => set("sex", "m"),
    title: "Hombre"
  }), /*#__PURE__*/React.createElement(Opt, {
    on: f.sex === "f",
    onClick: () => set("sex", "f"),
    title: "Mujer"
  })), s === 1 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, "Edad y altura"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-5"
  }, "Con esto calculo tu gasto diario."), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "small mute mb-1"
  }, "Edad (a\xF1os)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    value: f.age,
    onChange: e => num("age")(e.target.value)
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "small mute mb-1"
  }, "Altura (cm)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    value: f.height,
    onChange: e => num("height")(e.target.value)
  })))), s === 2 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, "Tu peso"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-5"
  }, "El objetivo marca el final del camino."), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "small mute mb-1"
  }, "Peso actual (kg)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    step: "0.1",
    inputMode: "decimal",
    value: f.weight,
    onChange: e => num("weight")(e.target.value)
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "small mute mb-1"
  }, "Peso objetivo (kg)"), /*#__PURE__*/React.createElement("input", {
    type: "number",
    step: "0.1",
    inputMode: "decimal",
    value: f.target,
    onChange: e => num("target")(e.target.value)
  })))), s === 3 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, "\xBFQu\xE9 quieres conseguir?"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-4"
  }, "Puedes cambiarlo m\xE1s adelante."), /*#__PURE__*/React.createElement("div", {
    className: "mt-3"
  }, GOALS.map(g => /*#__PURE__*/React.createElement(Opt, {
    key: g[0],
    on: f.goal === g[0],
    onClick: () => set("goal", g[0]),
    title: g[1],
    sub: g[2]
  })))), s === 4 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, "\xBFCu\xE1nto te mueves al d\xEDa?"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-5"
  }, "Cuenta el trabajo y el deporte."), ACTS.map(a => /*#__PURE__*/React.createElement(Opt, {
    key: a[0],
    on: +f.activity === a[0],
    onClick: () => set("activity", a[0]),
    title: a[1],
    sub: a[2]
  }))), s === 5 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, "\xBFCu\xE1ntos d\xEDas entrenas?"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-5"
  }, "Elige un n\xFAmero que puedas mantener."), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mb-7"
  }, [2, 3, 4, 5, 6].map(d => /*#__PURE__*/React.createElement("button", {
    key: d,
    className: "seg",
    "data-on": +f.days === d ? 1 : 0,
    onClick: () => set("days", d)
  }, d))), /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 22,
      fontWeight: 700
    }
  }, "\xBFD\xF3nde entrenas?"), /*#__PURE__*/React.createElement("div", {
    className: "mt-3"
  }, PLACES.map(p => /*#__PURE__*/React.createElement(Opt, {
    key: p[0],
    on: f.place === p[0],
    onClick: () => set("place", p[0]),
    title: p[1],
    sub: p[2]
  })))), s === 6 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 26,
      fontWeight: 700
    }
  }, "Tu experiencia"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-5"
  }, "Ajusta el volumen, no el esfuerzo."), LEVELS.map(l => /*#__PURE__*/React.createElement(Opt, {
    key: l[0],
    on: f.level === l[0],
    onClick: () => set("level", l[0]),
    title: l[1],
    sub: l[2]
  }))), s === 7 && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "disp",
    style: {
      fontSize: 28,
      fontWeight: 700
    }
  }, "Tu plan est\xE1 listo", f.name ? ", " + f.name : ""), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-4"
  }, "Puedes cambiar estos datos cuando quieras."), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Dieta diaria"), /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 54,
      fontWeight: 800,
      marginTop: 8
    }
  }, T.kcal, /*#__PURE__*/React.createElement("span", {
    className: "disp",
    style: {
      fontSize: 17,
      color: C.mute,
      marginLeft: 6
    }
  }, "kcal")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 mt-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 22,
      fontWeight: 700,
      color: C.sage
    }
  }, T.prot, " g"), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "prote\xEDna")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 22,
      fontWeight: 700
    }
  }, T.carbs, " g"), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "carbos")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 22,
      fontWeight: 700
    }
  }, T.fat, " g"), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "grasas"))), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-4"
  }, "Agua ", (T.water / 1000).toFixed(1).replace(".", ","), " L. Gasto estimado ", T.tdee, " kcal.")), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Entrenamiento, ", f.days, " d\xEDas"), /*#__PURE__*/React.createElement("div", {
    className: "mt-2"
  }, plan.map((d, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "flex justify-between small",
    style: {
      padding: "7px 0",
      borderBottom: i < plan.length - 1 ? "1px solid " + C.line : "none"
    }
  }, /*#__PURE__*/React.createElement("span", null, d.n), /*#__PURE__*/React.createElement("span", {
    className: "mute"
  }, d.ex.length, " ejercicios")))))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-8"
  }, s > 0 && /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => setS(s - 1)
  }, "Atr\xE1s"), s < steps - 1 ? /*#__PURE__*/React.createElement("button", {
    className: "btn",
    style: {
      flex: 2
    },
    onClick: next
  }, "Continuar") : /*#__PURE__*/React.createElement("button", {
    className: "btn",
    style: {
      flex: 2
    },
    onClick: () => onDone(f)
  }, "Empezar")), edit && /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost mt-4",
    onClick: onCancel
  }, "Cancelar sin guardar"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-6"
  }, "Tus datos se quedan en este m\xF3vil. No se env\xEDan a ning\xFAn servidor."));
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
  plan,
  notice,
  onDismiss
}) {
  const prot = day.food.reduce((a, f) => a + f.p, 0);
  const w = weights.length ? weights[weights.length - 1].w : profile.weight;
  const start = weights.length ? weights[0].w : profile.weight;
  const total = start - profile.target;
  const pct = total === 0 ? 100 : Math.max(0, Math.min(100, (start - w) / total * 100));
  const goalTxt = (GOALS.find(g => g[0] === profile.goal) || GOALS[0])[1];
  const items = [[plan[0].n, day.train, () => setDay({
    train: !day.train
  })], ["Proteína restante " + Math.max(0, T.prot - Math.round(prot)) + " g", prot >= T.prot, () => {}], ["Agua " + fmt(day.water / 1000) + " de " + (T.water / 1000).toFixed(1) + " L", day.water >= T.water, () => {}], ["Descanso de 7 a 9 h", day.sleep, () => setDay({
    sleep: !day.sleep
  })]];
  const n = items.filter(i => i[1]).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, notice && /*#__PURE__*/React.createElement("section", {
    className: "card",
    style: {
      borderLeft: "3px solid " + C.ochre
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Revisi\xF3n semanal"), /*#__PURE__*/React.createElement("div", {
    className: "small mt-1"
  }, trendText(profile, notice)), /*#__PURE__*/React.createElement("div", {
    className: "small mt-1"
  }, notice.step === 0 ? "Las calorías no cambian: " + notice.kcal + " kcal al día." : "Las calorías " + (notice.step > 0 ? "suben" : "bajan") + " " + Math.abs(notice.step) + " kcal. Ahora " + notice.kcal + " kcal al día."), /*#__PURE__*/React.createElement("button", {
    className: "link",
    style: {
      marginTop: 8
    },
    onClick: onDismiss
  }, "Entendido")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, profile.name ? "Hola, " + profile.name + "." : "Hoy.", " Plan para ", goalTxt.toLowerCase(), "."), /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 66,
      fontWeight: 800,
      marginTop: 2
    }
  }, fmt(w), /*#__PURE__*/React.createElement("span", {
    className: "disp",
    style: {
      fontSize: 18,
      color: C.mute,
      marginLeft: 6
    }
  }, "kg")), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, profile.age, " a\xF1os. Meta ", profile.target, " kg. Llevas el ", Math.round(pct), "% del camino."), /*#__PURE__*/React.createElement("div", {
    className: "mt-3"
  }, /*#__PURE__*/React.createElement(Tape, {
    w: w,
    start: start,
    target: profile.target
  }))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2",
    style: {
      borderTop: "1px solid " + C.line,
      borderBottom: "1px solid " + C.line
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "py-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 36,
      fontWeight: 700
    }
  }, streak), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "d\xEDas de racha")), /*#__PURE__*/React.createElement("div", {
    className: "py-3",
    style: {
      borderLeft: "1px solid " + C.line,
      paddingLeft: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 36,
      fontWeight: 700
    }
  }, n, /*#__PURE__*/React.createElement("span", {
    className: "small mute"
  }, " / 4")), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "tareas de hoy"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl mb-1"
  }, "Misi\xF3n de hoy"), items.map((it, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    className: "row",
    onClick: it[2]
  }, /*#__PURE__*/React.createElement("span", {
    className: "check",
    "data-on": it[1] ? 1 : 0
  }, "\u2713"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: it[1] ? C.mute : C.bone,
      textDecoration: it[1] ? "line-through" : "none"
    }
  }, it[0]))), /*#__PURE__*/React.createElement("button", {
    className: "btn mt-4 w-full",
    disabled: n < 3 || doneToday,
    onClick: markDone
  }, doneToday ? "Día cumplido" : "Marcar día cumplido"), n < 3 && !doneToday && /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-2"
  }, "Completa 3 de las 4 tareas para cerrar el d\xEDa.")), /*#__PURE__*/React.createElement("div", {
    className: "quote disp",
    style: {
      fontSize: 19
    }
  }, QUOTES[new Date().getDate() % QUOTES.length]));
}
let AC = null;
function primeAudio() {
  try {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return;
    AC = AC || new A();
    if (AC.state === "suspended") AC.resume();
  } catch (e) {}
}
function beep() {
  try {
    if (AC) {
      [0, .3, .6].forEach(t => {
        const o = AC.createOscillator();
        o.frequency.value = 880;
        o.connect(AC.destination);
        o.start(AC.currentTime + t);
        o.stop(AC.currentTime + t + .2);
      });
    }
  } catch (e) {}
  try {
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  } catch (e) {}
}
function RestTimer({
  rest,
  setRest,
  len,
  setLen
}) {
  const [, tick] = useState(0);
  useEffect(() => {
    if (!rest) return;
    const id = setInterval(() => tick(n => n + 1), 500);
    return () => clearInterval(id);
  }, [rest && rest.end]);
  const left = rest ? Math.max(0, Math.ceil((rest.end - Date.now()) / 1000)) : 0;
  const start = t => {
    primeAudio();
    setLen(t);
    setRest({
      end: Date.now() + t * 1000,
      tot: t
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-4"
  }, /*#__PURE__*/React.createElement(Ring, {
    v: rest ? left : 0,
    max: rest ? rest.tot : len,
    size: 88,
    color: rest ? C.ochre : C.line,
    label: left + " s",
    sub: "descanso"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => start(60)
  }, "60 s"), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => start(90)
  }, "90 s"), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => start(120)
  }, "120 s")), rest ? /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost mt-2",
    onClick: () => setRest(null)
  }, "Parar el descanso") : /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-2"
  }, "Marca una serie y arranca con el descanso del ejercicio.")));
}
function VideoModal({
  ex,
  onClose
}) {
  const id = ex[4];
  return /*#__PURE__*/React.createElement("div", {
    className: "fixed inset-0 z-50 flex items-center justify-center p-4",
    style: {
      background: "rgba(12,10,8,.92)"
    },
    onClick: onClose
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-full max-w-md",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-start justify-between gap-3 mb-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, ex[0]), /*#__PURE__*/React.createElement("button", {
    className: "btn-ghost",
    onClick: onClose
  }, "Cerrar")), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#000",
      aspectRatio: "16 / 9"
    }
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
    className: "btn mt-3 block text-center"
  }, "Abrir en YouTube"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-2"
  }, "V\xEDdeo de t\xE9cnica. Necesita conexi\xF3n a internet.")));
}
function parseSets(s) {
  const m = /^(\d+)×(\d+)(?:-(\d+))?/.exec(s) || [];
  const n = +m[1] || 3,
    lo = +m[2] || 8,
    hi = +m[3] || lo;
  return {
    n,
    lo,
    hi,
    unit: /s\b|seg/.test(s) ? " s" : ""
  };
}
function Training({
  setTrain,
  plan,
  profile,
  rest,
  setRest,
  restLen,
  setRestLen
}) {
  const [d, setD] = useState(0);
  const [sets, setSets] = useLS("gu_sets", {});
  const [log, setLog] = useLS("gu_log", []);
  const [week, setWeek] = useLS("gu_week", 1);
  const [excfg, setExcfg] = useLS("gu_excfg", {});
  const cfgOf = n => excfg[n] || {
    mode: "rir",
    val: 2,
    rest: 90,
    rm: 0
  };
  const setCfg = (n, patch) => setExcfg(o => ({
    ...o,
    [n]: {
      ...(o[n] || {
        mode: "rir",
        val: 2,
        rest: 90,
        rm: 0
      }),
      ...patch
    }
  }));
  const swapMode = (n, m) => {
    const c = cfgOf(n),
      v = m === "rir" ? c.val > 5 ? 2 : c.val : m === "rpe" ? c.val < 6 || c.val > 10 ? 8 : c.val : c.val < 40 ? 75 : c.val;
    setCfg(n, {
      mode: m,
      val: v
    });
  };
  const [open, setOpen] = useState(null);
  const [vid, setVid] = useState(null);
  const day = plan[Math.min(d, plan.length - 1)];
  const key = (i, si) => d + "-" + i + "-" + si;
  const todayLog = log.filter(x => x.d === today() && x.day === d);
  const prevAll = log.filter(x => x.day === d && x.d < today());
  const lastD = prevAll.length ? prevAll.map(x => x.d).sort().pop() : null;
  const prevRows = lastD ? prevAll.filter(x => x.d === lastD) : [];
  const info = i => {
    const e = day.ex[i],
      sp = parseSets(e[1]);
    const ps = prevRows.filter(x => x.ex === e[0]).sort((a, b) => a.set - b.set);
    const top = ps.length > 0 && ps.every(x => x.r >= sp.hi);
    const full = ps.length >= sp.n;
    const start = !ps.length ? e[2] : top ? Math.max(...ps.map(x => x.w)) + 2.5 : Math.max(...ps.map(x => x.w));
    const why = !ps.length ? "Primera vez. Empieza con un peso que controles en todas las series." : top ? "La semana pasada llegaste al tope de repeticiones. Sube 2,5 kg." : full ? "Completa todas las series a " + sp.hi + " repeticiones. Después sube 2,5 kg." : "La semana pasada faltó alguna serie. Repite el mismo peso.";
    return {
      e,
      sp,
      ps,
      start,
      why,
      top
    };
  };
  const rec = (ex, si) => todayLog.some(x => x.ex === ex && x.set === si);
  const val = (i, si) => {
    const o = sets[key(i, si)] || {},
      inf = info(i),
      lg = todayLog.find(x => x.ex === inf.e[0] && x.set === si);
    return {
      w: lg ? lg.w : o.w != null ? o.w : inf.start,
      r: lg ? lg.r : o.r != null ? o.r : inf.sp.lo
    };
  };
  const put = (i, si, patch) => {
    const nv = {
        ...val(i, si),
        ...patch
      },
      e = day.ex[i][0];
    setSets({
      ...sets,
      [key(i, si)]: nv
    });
    setLog(log.map(x => x.d === today() && x.day === d && x.ex === e && x.set === si ? {
      ...x,
      w: nv.w,
      r: nv.r
    } : x));
  };
  const toggle = (i, si) => {
    const e = day.ex[i][0],
      v = val(i, si),
      on = rec(e, si);
    const keep = log.filter(x => !(x.d === today() && x.day === d && x.ex === e && x.set === si));
    setLog(on ? keep : [...keep, {
      d: today(),
      day: d,
      ex: e,
      set: si,
      w: v.w,
      r: v.r
    }]);
    if (!on) {
      primeAudio();
      const len = cfgOf(e).rest || 90;
      setRest({
        end: Date.now() + len * 1000,
        tot: len
      });
    }
  };
  const total = day.ex.reduce((a, e) => a + parseSets(e[1]).n, 0);
  const nDone = todayLog.filter(x => day.ex.some(e => e[0] === x.ex)).length;
  useEffect(() => {
    if (nDone === total && total > 0) setTrain();
  }, [nDone, total]);
  const closeWeek = () => {
    setSets({});
    setWeek(week + 1);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 overflow-x-auto pb-1"
  }, plan.map((x, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    className: "seg",
    style: {
      flex: "0 0 auto",
      padding: "10px 16px",
      fontSize: 15
    },
    "data-on": i === d ? 1 : 0,
    onClick: () => setD(i)
  }, x.n.split(" · ")[0]))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-baseline"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, day.n), /*#__PURE__*/React.createElement("div", {
    className: "small mute num"
  }, nDone, " / ", total, " series")), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Semana ", week, ". ", profile.place === "home" ? "En casa" : "En el gimnasio", ". Calienta 5 minutos. El descanso de cada ejercicio est\xE1 en su fila."), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Marca cada serie con su peso y sus repeticiones. Se guardan al momento.")), /*#__PURE__*/React.createElement(RestTimer, {
    rest: rest,
    setRest: setRest,
    len: restLen,
    setLen: setRestLen
  }), /*#__PURE__*/React.createElement("div", null, day.ex.map((e, i) => {
    const inf = info(i);
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        borderTop: "1px solid " + C.line,
        padding: "14px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "ttl"
    }, e[0]), /*#__PURE__*/React.createElement("div", {
      className: "small mute mt-0.5"
    }, e[1], inf.ps.length ? " · Semana pasada (" + lastD.slice(8) + "/" + lastD.slice(5, 7) + "): " + inf.ps.map(s => fmt(s.w) + "×" + s.r).join(", ") : ""), /*#__PURE__*/React.createElement("div", {
      className: "small mt-1",
      style: {
        color: inf.ps.length && inf.top ? C.ochre : C.mute
      }
    }, inf.why), (() => {
      const cfg = cfgOf(e[0]),
        rm = +cfg.rm || 0,
        v = +cfg.val || 0;
      const load = cfg.mode === "rm" && rm > 0 ? Math.round(rm * v / 100 / 2.5) * 2.5 : 0;
      const hint = cfg.mode === "rm" ? rm > 0 ? "Carga al " + fmt(v) + "% de tu máximo: " + fmt(load) + " kg." : "Escribe tu peso máximo para calcular la carga." : cfg.mode === "rpe" ? v >= 10 ? "Esfuerzo máximo, sin repeticiones de sobra." : "Esfuerzo " + fmt(v) + " de 10. 10 es el fallo." : v <= 0 ? "Sin repeticiones de sobra." : "Te quedan " + fmt(v) + (v === 1 ? " repetición" : " repeticiones") + " antes del fallo.";
      return /*#__PURE__*/React.createElement("div", {
        className: "mt-2"
      }, /*#__PURE__*/React.createElement("div", {
        className: "flex items-center gap-2"
      }, /*#__PURE__*/React.createElement("span", {
        className: "small mute",
        style: {
          width: 62,
          flex: "0 0 auto"
        }
      }, "Intensidad"), [["rir", "RIR"], ["rpe", "RPE"], ["rm", "%RM"]].map(m => /*#__PURE__*/React.createElement("button", {
        key: m[0],
        className: "chip",
        "data-on": cfg.mode === m[0] ? 1 : 0,
        onClick: () => swapMode(e[0], m[0]),
        "aria-pressed": cfg.mode === m[0]
      }, m[1])), /*#__PURE__*/React.createElement("input", {
        className: "setin",
        style: {
          marginLeft: "auto"
        },
        type: "number",
        inputMode: "numeric",
        value: cfg.val,
        onChange: ev => setCfg(e[0], {
          val: +ev.target.value || 0
        }),
        "aria-label": "Intensidad de " + e[0]
      })), cfg.mode === "rm" && /*#__PURE__*/React.createElement("div", {
        className: "flex items-center gap-2 mt-1"
      }, /*#__PURE__*/React.createElement("span", {
        className: "small mute",
        style: {
          width: 62,
          flex: "0 0 auto"
        }
      }, "1RM"), /*#__PURE__*/React.createElement("input", {
        className: "setin",
        type: "number",
        step: "2.5",
        inputMode: "decimal",
        value: cfg.rm || "",
        placeholder: "0",
        onChange: ev => setCfg(e[0], {
          rm: +ev.target.value || 0
        }),
        "aria-label": "Peso máximo de " + e[0]
      }), /*#__PURE__*/React.createElement("span", {
        className: "small mute"
      }, "kg"), load > 0 && /*#__PURE__*/React.createElement("span", {
        className: "small num",
        style: {
          color: C.sage,
          marginLeft: "auto"
        }
      }, fmt(load), " kg")), /*#__PURE__*/React.createElement("div", {
        className: "flex items-center gap-2 mt-1"
      }, /*#__PURE__*/React.createElement("span", {
        className: "small mute",
        style: {
          width: 62,
          flex: "0 0 auto"
        }
      }, "Descanso"), /*#__PURE__*/React.createElement("input", {
        className: "setin",
        type: "number",
        inputMode: "numeric",
        value: cfg.rest,
        onChange: ev => setCfg(e[0], {
          rest: +ev.target.value || 0
        }),
        "aria-label": "Descanso de " + e[0] + " en segundos"
      }), /*#__PURE__*/React.createElement("span", {
        className: "small mute"
      }, "s entre series")), /*#__PURE__*/React.createElement("div", {
        className: "small mute mt-1"
      }, hint));
    })(), /*#__PURE__*/React.createElement("div", {
      className: "mt-2"
    }, Array.from({
      length: inf.sp.n
    }).map((_, si) => {
      const v = val(i, si),
        on = rec(e[0], si);
      return /*#__PURE__*/React.createElement("div", {
        className: "set",
        key: si
      }, /*#__PURE__*/React.createElement("span", {
        className: "small mute",
        style: {
          width: 34
        }
      }, "S", si + 1), /*#__PURE__*/React.createElement("input", {
        className: "setin",
        type: "number",
        step: "2.5",
        inputMode: "decimal",
        value: v.w,
        onChange: ev => put(i, si, {
          w: +ev.target.value || 0
        }),
        "aria-label": "Peso de la serie " + (si + 1) + " de " + e[0]
      }), /*#__PURE__*/React.createElement("span", {
        className: "small mute"
      }, "kg \xD7"), /*#__PURE__*/React.createElement("input", {
        className: "setin",
        type: "number",
        inputMode: "numeric",
        value: v.r,
        onChange: ev => put(i, si, {
          r: +ev.target.value || 0
        }),
        "aria-label": "Repeticiones de la serie " + (si + 1) + " de " + e[0]
      }), /*#__PURE__*/React.createElement("span", {
        className: "small mute"
      }, inf.sp.unit), /*#__PURE__*/React.createElement("button", {
        className: "check",
        "data-on": on ? 1 : 0,
        onClick: () => toggle(i, si),
        "aria-label": on ? "Quitar la serie " + (si + 1) + " de " + e[0] : "Guardar la serie " + (si + 1) + " de " + e[0]
      }, "\u2713"));
    })), /*#__PURE__*/React.createElement("div", {
      className: "flex gap-5 mt-2"
    }, /*#__PURE__*/React.createElement("button", {
      className: "link",
      onClick: () => setOpen(open === i ? null : i)
    }, open === i ? "Ocultar técnica" : "Ver técnica"), /*#__PURE__*/React.createElement("button", {
      className: "link",
      style: {
        color: C.sage
      },
      onClick: () => setVid(e)
    }, "Ver v\xEDdeo")), open === i && /*#__PURE__*/React.createElement("div", {
      className: "small mt-2"
    }, e[3]));
  })), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Progresi\xF3n con datos reales"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "RIR = repeticiones que te quedan antes del fallo. RPE = esfuerzo de 1 a 10. %RM = porcentaje de tu peso m\xE1ximo. El descanso se guarda por ejercicio y arranca al marcar la serie."), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Cada serie guardada lleva fecha, peso y repeticiones. La pr\xF3xima semana la app compara con esa sesi\xF3n. Si llegaste al tope de repeticiones en todas las series, propone 2,5 kg m\xE1s. Si falt\xF3 alguna, propone repetir."), /*#__PURE__*/React.createElement("button", {
    className: "btn2 mt-3",
    onClick: closeWeek
  }, "Cerrar semana ", week)), vid && /*#__PURE__*/React.createElement(VideoModal, {
    ex: vid,
    onClose: () => setVid(null)
  }));
}
function Nutrition({
  day,
  setDay,
  days,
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
  const [q, setQ] = useState("");
  const [mi, setMi] = useState(() => {
    const h = new Date().getHours();
    return h < 11 ? 0 : h < 16 ? 1 : h < 20 ? 2 : 3;
  });
  const [mn, setMn] = useState("");
  const [msg, setMsg] = useState("");
  const [favs, setFavs] = useLS("gu_favs", []);
  const [meals, setMeals] = useLS("gu_meals", []);
  const [extra, setExtra] = useLS("gu_foods", []);
  const all = [...FOODS, ...extra];
  const add = f => {
    setDay({
      food: [...day.food, {
        n: f.n,
        k: f.k,
        p: f.p,
        c: f.c,
        f: f.f,
        m: mi
      }]
    });
    setMsg("Añadido a " + MEALS[mi][0].toLowerCase() + ": " + f.n);
  };
  const yKey = dAgo(1),
    yFood = days && days[yKey] && days[yKey].food || [];
  const yK = yFood.reduce((a, f) => a + f.k, 0);
  const copyYesterday = () => {
    if (!yFood.length) return;
    setDay({
      food: [...day.food, ...yFood.map(f => ({
        ...f,
        m: f.m >= 0 && f.m < 4 ? f.m : mi
      }))]
    });
    setMsg("Copiados " + yFood.length + (yFood.length === 1 ? " alimento" : " alimentos") + " de ayer.");
  };
  const groups = MEALS.map((m, i) => ({
    i,
    name: m[0],
    items: [],
    k: 0,
    p: 0
  }));
  const orphans = {
    i: 4,
    name: "Sin asignar",
    items: [],
    k: 0,
    p: 0
  };
  day.food.forEach(f => {
    const g = f.m >= 0 && f.m < 4 ? groups[f.m] : orphans;
    g.items.push(f);
    g.k += f.k;
    g.p += f.p;
  });
  const toggle = n => setFavs(x => x.indexOf(n) >= 0 ? x.filter(y => y !== n) : [...x, n]);
  const terms = fold(q).trim().split(/\s+/).filter(Boolean);
  const hits = terms.length ? all.filter(f => {
    const s = fold(f.n);
    return terms.every(t => s.indexOf(t) >= 0);
  }).slice(0, 8) : [];
  const fav = all.filter(f => favs.indexOf(f.n) >= 0);
  const saveMeal = () => {
    if (!mn.trim() || !day.food.length) return;
    setMeals([...meals, {
      n: mn.trim(),
      items: day.food
    }]);
    setMn("");
    setMsg("Comida guardada. Ya puedes repetirla otro día.");
  };
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(""), 2600);
    return () => clearTimeout(t);
  }, [msg]);
  const goalTxt = (GOALS.find(g => g[0] === profile.goal) || GOALS[0])[1];
  const row = (f, i) => /*#__PURE__*/React.createElement("div", {
    className: "row",
    key: i
  }, /*#__PURE__*/React.createElement("button", {
    className: "star",
    "data-on": favs.indexOf(f.n) >= 0 ? 1 : 0,
    "aria-pressed": favs.indexOf(f.n) >= 0,
    "aria-label": (favs.indexOf(f.n) >= 0 ? "Quitar de favoritos: " : "Añadir a favoritos: ") + f.n,
    onClick: () => toggle(f.n)
  }, "\u2605"), /*#__PURE__*/React.createElement("button", {
    className: "rowbtn",
    onClick: () => add(f)
  }, f.n), /*#__PURE__*/React.createElement("span", {
    className: "small mute num"
  }, f.k, " kcal \xB7 ", f.p, " g"));
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-5"
  }, /*#__PURE__*/React.createElement(Ring, {
    v: tot.k,
    max: T.kcal,
    color: C.ochre,
    label: Math.round(tot.k),
    sub: "de " + T.kcal + " kcal"
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex-1"
  }, /*#__PURE__*/React.createElement(Bar, {
    label: "Prote\xEDna",
    v: tot.p,
    max: T.prot,
    color: C.sage
  }), /*#__PURE__*/React.createElement(Bar, {
    label: "Carbohidratos",
    v: tot.c,
    max: T.carbs,
    color: C.ochre
  }), /*#__PURE__*/React.createElement(Bar, {
    label: "Grasas",
    v: tot.f,
    max: T.fat,
    color: C.bone
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Buscar alimento"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-2 mb-1"
  }, "A\xF1adir a"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mb-2",
    style: {
      flexWrap: "wrap"
    }
  }, MEALS.map((m, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    className: "chip",
    "data-on": mi === i ? 1 : 0,
    onClick: () => setMi(i)
  }, m[0]))), /*#__PURE__*/React.createElement("input", {
    type: "search",
    placeholder: "Pollo, arroz, huevo\u2026",
    value: q,
    onChange: e => setQ(e.target.value)
  }), terms.length > 0 ? /*#__PURE__*/React.createElement("div", {
    className: "mt-2"
  }, hits.length ? hits.map(row) : /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-3"
  }, "Ning\xFAn alimento coincide. Prueba otra palabra o a\xF1\xE1delo en \xABAlimento propio\xBB.")) : /*#__PURE__*/React.createElement("div", {
    className: "mt-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "small mute mb-1"
  }, fav.length > 0 ? "Favoritos" : "Sugerencias"), (fav.length > 0 ? fav : all.slice(0, 6)).map(row), fav.length === 0 && /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-2"
  }, "Toca la estrella para guardar un alimento en favoritos."))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Reparto de comidas"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-2"
  }, goalTxt, ". ", T.kcal, " kcal y ", T.prot, " g de prote\xEDna al d\xEDa."), MEALS.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: "10px 0",
      borderTop: "1px solid " + C.line
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-baseline"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600
    }
  }, m[0]), /*#__PURE__*/React.createElement("span", {
    className: "small mute num"
  }, Math.round(T.kcal * m[1]), " kcal \xB7 ", Math.round(T.prot * m[1]), " g")), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, m[2]))), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-2"
  }, "Come esa prote\xEDna en cada comida. El resto de calor\xEDas va a carbohidratos y grasas.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between items-baseline"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Agua"), /*#__PURE__*/React.createElement("div", {
    className: "small mute num"
  }, fmt(day.water / 1000), " / ", (T.water / 1000).toFixed(1), " L")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 3,
      background: C.line,
      marginTop: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 3,
      width: Math.min(day.water / T.water * 100, 100) + "%",
      background: C.ochre,
      transition: "width .4s"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => setDay({
      water: day.water + 250
    })
  }, "+250 ml"), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => setDay({
      water: day.water + 500
    })
  }, "+500 ml"), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    onClick: () => setDay({
      water: Math.max(0, day.water - 250)
    })
  }, "\u2212"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl mb-1"
  }, "Alimento propio"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-4 gap-3"
  }, /*#__PURE__*/React.createElement("input", {
    className: "col-span-4",
    placeholder: "Nombre y cantidad",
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
      p: "prot",
      c: "carb",
      f: "gras"
    }[k],
    value: cf[k],
    onChange: e => setCf({
      ...cf,
      [k]: e.target.value
    })
  }))), /*#__PURE__*/React.createElement("button", {
    className: "btn2 mt-4",
    onClick: () => {
      if (!cf.n.trim()) return;
      const f = {
        n: cf.n.trim(),
        k: +cf.k || 0,
        p: +cf.p || 0,
        c: +cf.c || 0,
        f: +cf.f || 0
      };
      add(f);
      if (!all.some(x => fold(x.n) === fold(f.n))) setExtra([...extra, f]);
      setCf({
        n: "",
        k: "",
        p: "",
        c: "",
        f: ""
      });
    }
  }, "A\xF1adir y guardar"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Se guarda en tu lista para buscarlo otro d\xEDa.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Registro de hoy"), /*#__PURE__*/React.createElement("button", {
    className: "btn2 w-full mt-2",
    disabled: !yFood.length,
    onClick: copyYesterday
  }, "Copiar el d\xEDa de ayer"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1 mb-1"
  }, yFood.length ? "Ayer: " + yFood.length + (yFood.length === 1 ? " alimento, " : " alimentos, ") + yK + " kcal." : "Ayer no registraste comida."), [...groups, orphans].filter(g => g.i < 4 || g.items.length > 0).map(g => /*#__PURE__*/React.createElement("div", {
    key: g.i
  }, /*#__PURE__*/React.createElement("div", {
    className: "mealhead"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ttl"
  }, g.name), /*#__PURE__*/React.createElement("span", {
    className: "small mute num"
  }, Math.round(g.k), " kcal \xB7 ", Math.round(g.p), " g")), g.items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "small mute",
    style: {
      padding: "2px 0"
    }
  }, "Nada registrado.") : g.items.map(f => {
    const j = day.food.indexOf(f);
    return /*#__PURE__*/React.createElement("div", {
      key: j,
      className: "row"
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, f.n), /*#__PURE__*/React.createElement("span", {
      className: "small mute num"
    }, f.k, " kcal \xB7 ", f.p, " g"), /*#__PURE__*/React.createElement("button", {
      className: "btn-ghost",
      onClick: () => setDay({
        food: day.food.filter((_, x) => x !== j)
      })
    }, "Quitar"));
  }), g.i === 4 && /*#__PURE__*/React.createElement("button", {
    className: "link",
    onClick: () => setDay({
      food: day.food.map(f => f.m >= 0 && f.m < 4 ? f : {
        ...f,
        m: mi
      })
    })
  }, "Pasar a ", MEALS[mi][0].toLowerCase())))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Comidas de siempre"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Guarda lo que comes a menudo y a\xF1\xE1delo con un toque."), meals.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "mt-2"
  }, meals.map((m, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "row"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", null, m.n), /*#__PURE__*/React.createElement("div", {
    className: "small mute num"
  }, m.items.length, " ", m.items.length === 1 ? "alimento" : "alimentos", " \xB7 ", m.items.reduce((a, x) => a + x.k, 0), " kcal \xB7 ", m.items.reduce((a, x) => a + x.p, 0), " g de prote\xEDna")), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      minHeight: 38,
      padding: "6px 12px"
    },
    onClick: () => {
      setDay({
        food: [...day.food, ...m.items.map(x => ({
          ...x,
          m: mi
        }))]
      });
      setMsg("Añadida a " + MEALS[mi][0].toLowerCase() + ": " + m.n);
    }
  }, "A\xF1adir"), /*#__PURE__*/React.createElement("button", {
    className: "star",
    "aria-label": "Borrar la comida " + m.n,
    onClick: () => setMeals(meals.filter((_, j) => j !== i))
  }, "\xD7")))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-3"
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "Nombre de la comida",
    value: mn,
    onChange: e => setMn(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    disabled: !mn.trim() || !day.food.length,
    onClick: saveMeal
  }, "Guardar")), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Guarda el registro de hoy para repetirlo otro d\xEDa.")), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "Plan de ", plan.length, " d\xEDas: ", plan.map(p => p.n.split(" · ")[1]).join(" · ")), msg && /*#__PURE__*/React.createElement("div", {
    className: "toast",
    role: "status"
  }, msg));
}
function Progress({
  weights,
  setWeights,
  meas,
  setMeas,
  profile,
  T,
  adj,
  setAdj
}) {
  const [nw, setNw] = useState(""),
    [m, setM] = useState({
      arm: "",
      sh: "",
      ch: "",
      wa: ""
    }),
    [amsg, setAmsg] = useState("");
  const [photos, setPhotos] = useLS("gu_photos", []);
  const [srcs, setSrcs] = useState({});
  const [pmsg, setPmsg] = useState("");
  const FS = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem;
  useEffect(() => {
    if (!FS || !photos.length) return;
    let live = true;
    (async () => {
      const next = {};
      for (const p of photos) {
        if (!p.name) continue;
        try {
          const r = await FS.readFile({
            path: p.name,
            directory: "DATA"
          });
          next[p.id] = "data:image/jpeg;base64," + r.data;
        } catch (e) {}
      }
      if (live) setSrcs(s => ({
        ...s,
        ...next
      }));
    })();
    return () => {
      live = false;
    };
  }, [photos.length]);
  const log = adj.log || [];
  const apply = e => {
    setAdj({
      delta: e.delta,
      log: [...log, e].slice(-12)
    });
    setAmsg(e.step === 0 ? "Revisado. Las calorías no cambian: " + e.kcal + " kcal al día." : "Revisado. Ahora " + e.kcal + " kcal al día.");
  };
  const check = () => {
    const d = weeklyDecision(profile, weights, adj);
    if (!d) return setAmsg("Necesito al menos 3 pesajes en los últimos 14 días, con 5 días entre el primero y el último.");
    apply({
      d: today(),
      trend: d.rate,
      step: d.step,
      delta: d.delta,
      kcal: d.kcal
    });
  };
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
    const id = String(Date.now()),
      name = "photos/" + id + ".jpg";
    const r = new FileReader();
    r.onload = async () => {
      const url = String(r.result || ""),
        b64 = url.slice(url.indexOf(",") + 1);
      setPmsg("");
      if (FS) {
        try {
          await FS.writeFile({
            path: name,
            data: b64,
            directory: "DATA",
            recursive: true
          });
          setPhotos(x => [...x, {
            id,
            d: today(),
            name
          }]);
          setSrcs(s => ({
            ...s,
            [id]: url
          }));
          setPmsg("Foto guardada en el móvil.");
        } catch (err) {
          setPmsg("No pude guardar la foto.");
        }
        return;
      }
      try {
        localStorage.setItem("gu_photo_" + id, url);
        setPhotos(x => [...x, {
          id,
          d: today(),
          name: ""
        }]);
        setPmsg("Foto guardada.");
      } catch (err) {
        setPmsg("Foto demasiado grande para el navegador. En el móvil sí se guarda.");
      }
    };
    r.onerror = () => setPmsg("No pude leer la imagen.");
    r.readAsDataURL(f);
    e.target.value = "";
  };
  const removePhoto = async p => {
    if (FS && p.name) {
      try {
        await FS.deleteFile({
          path: p.name,
          directory: "DATA"
        });
      } catch (e) {}
    } else {
      try {
        localStorage.removeItem("gu_photo_" + p.id);
      } catch (e) {}
    }
    setPhotos(x => x.filter(y => y.id !== p.id));
    setPmsg("Foto borrada.");
  };
  const srcOf = p => p.name ? srcs[p.id] || "" : localStorage.getItem("gu_photo_" + p.id) || "";
  const L = {
    arm: "Brazo",
    sh: "Hombros",
    ch: "Pecho",
    wa: "Cintura"
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl mb-2"
  }, "Evoluci\xF3n del peso"), /*#__PURE__*/React.createElement(Chart, {
    data: weights
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-3 mt-2"
  }, /*#__PURE__*/React.createElement("input", {
    type: "number",
    step: "0.1",
    inputMode: "decimal",
    placeholder: "Peso de hoy",
    value: nw,
    onChange: e => setNw(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    onClick: () => {
      if (!+nw) return;
      setWeights([...weights.filter(x => x.d !== today()), {
        d: today(),
        w: +nw
      }].sort((a, b) => a.d.localeCompare(b.d)));
      setNw("");
    }
  }, "Guardar"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Tiempo hasta la meta"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Est\xE1s en ", fmt(cur), " kg y tu meta es ", profile.target, " kg. A ", fmt(pace), " kg por semana faltan unas ", weeks, " semanas. Fecha aproximada: ", eta, "."), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 mt-4",
    style: {
      borderTop: "1px solid " + C.line,
      borderBottom: "1px solid " + C.line
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "py-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 24,
      fontWeight: 700
    }
  }, fmt(start.w)), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "inicio")), /*#__PURE__*/React.createElement("div", {
    className: "py-3",
    style: {
      borderLeft: "1px solid " + C.line,
      paddingLeft: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 24,
      fontWeight: 700,
      color: C.ochre
    }
  }, fmt(cur)), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "ahora")), /*#__PURE__*/React.createElement("div", {
    className: "py-3",
    style: {
      borderLeft: "1px solid " + C.line,
      paddingLeft: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "num",
    style: {
      fontSize: 24,
      fontWeight: 700,
      color: C.sage
    }
  }, fmt(profile.target)), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "meta")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Ajuste de calor\xEDas"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Cada semana miro tu tendencia de peso y cambio las calor\xEDas si hace falta. Ahora comes ", T.kcal, " kcal al d\xEDa", adj.delta ? adj.delta > 0 ? " (" + adj.delta + " kcal más que el cálculo base)" : " (" + Math.abs(adj.delta) + " kcal menos que el cálculo base)" : "", "."), log.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "mt-2"
  }, log.slice(-3).reverse().map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "row small"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, e.d), /*#__PURE__*/React.createElement("span", {
    className: "mute num"
  }, Math.abs(e.trend) < 0.05 ? "igual" : (e.trend > 0 ? "sube " : "baja ") + Math.abs(e.trend).toFixed(1).replace(".", ",") + " kg/sem"), /*#__PURE__*/React.createElement("span", {
    className: "num",
    style: {
      marginLeft: 12,
      color: e.step < 0 ? C.ochre : e.step > 0 ? C.sage : C.mute
    }
  }, e.step === 0 ? "sin cambio" : (e.step > 0 ? "+" : "") + e.step + " kcal")))), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-3"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: check
  }, "Revisar ahora"), !!adj.delta && /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => apply({
      d: today(),
      trend: log.length ? log[log.length - 1].trend : 0,
      step: -adj.delta,
      delta: 0,
      kcal: calcTargets(profile).kcal
    })
  }, "Quitar el ajuste")), amsg && /*#__PURE__*/React.createElement("div", {
    className: "small mt-2",
    style: {
      color: C.sage
    }
  }, amsg)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl mb-2"
  }, "Medidas semanales (cm)"), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-2 gap-x-5"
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
    className: "btn2 mt-4",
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
  }, "Registrar medidas"), meas.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "mt-5 overflow-x-auto"
  }, /*#__PURE__*/React.createElement("table", {
    className: "w-full small"
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", {
    className: "mute text-left"
  }, /*#__PURE__*/React.createElement("th", {
    style: {
      paddingBottom: 6
    }
  }, "Fecha"), Object.values(L).map(l => /*#__PURE__*/React.createElement("th", {
    key: l,
    style: {
      paddingBottom: 6
    }
  }, l)))), /*#__PURE__*/React.createElement("tbody", null, meas.slice(-6).reverse().map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      borderTop: "1px solid " + C.line
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      padding: "6px 0"
    }
  }, r.d.slice(5)), /*#__PURE__*/React.createElement("td", null, r.arm || "—"), /*#__PURE__*/React.createElement("td", null, r.sh || "—"), /*#__PURE__*/React.createElement("td", null, r.ch || "—"), /*#__PURE__*/React.createElement("td", null, r.wa || "—"))))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl mb-2"
  }, "Fotos de progreso"), /*#__PURE__*/React.createElement("input", {
    type: "file",
    accept: "image/*",
    onChange: pick
  }), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-2"
  }, FS ? "Se guardan dentro de la app y siguen ahí al cerrarla. Al desinstalar la app se borran." : "En el móvil se guardan dentro de la app. En el navegador, solo mientras la pestaña esté abierta."), pmsg && /*#__PURE__*/React.createElement("div", {
    className: "small mt-1",
    style: {
      color: C.sage
    }
  }, pmsg), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-2 mt-3"
  }, photos.slice().reverse().map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id
  }, /*#__PURE__*/React.createElement("img", {
    src: srcOf(p),
    alt: "Foto del " + p.d,
    className: "w-full",
    style: {
      aspectRatio: "3 / 4",
      objectFit: "cover",
      border: "1px solid " + C.line
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "small mute num mt-1"
  }, p.d.slice(8) + "/" + p.d.slice(5, 7)), /*#__PURE__*/React.createElement("button", {
    className: "link",
    style: {
      color: C.mute
    },
    onClick: () => removePhoto(p)
  }, "Quitar"))))));
}
function Backup() {
  const [mode, setMode] = useState(null),
    [txt, setTxt] = useState(""),
    [msg, setMsg] = useState(""),
    [pending, setPending] = useState(null);
  const fileRef = useRef(null);
  const snapshot = () => {
    const o = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.indexOf("gu_") === 0 && !isPhotoKey(k)) o[k] = localStorage.getItem(k);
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
  const checkText = s => {
    try {
      const o = JSON.parse(s);
      const d = o && (o.datos || o.data);
      if (!d || typeof d !== "object") return setMsg("Ese texto no es una copia válida.");
      const keys = Object.keys(d).filter(k => k.indexOf("gu_") === 0);
      if (!keys.length) return setMsg("La copia no tiene datos de la app.");
      setPending({
        keys,
        d
      });
      setMsg("Copia de " + (o.fecha || "fecha desconocida") + " con " + keys.length + " bloques de datos. Pulsa Reemplazar si es la correcta.");
    } catch (e) {
      setMsg("No se pudo leer el texto. Revisa que esté completo.");
    }
  };
  const check = () => checkText(txt);
  const saveFile = async () => {
    const s = snapshot(),
      name = "glowup-" + today() + ".json";
    const F = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem;
    if (F) {
      try {
        await F.writeFile({
          path: "GlowUp23/" + name,
          data: s,
          directory: "DOCUMENTS",
          encoding: "utf8",
          recursive: true
        });
        setMsg("Copia guardada en Documentos/GlowUp23/" + name + ".");
        return;
      } catch (e) {}
      try {
        await F.writeFile({
          path: name,
          data: s,
          directory: "EXTERNAL",
          encoding: "utf8",
          recursive: true
        });
        setMsg("Copia guardada en la carpeta de la app: " + name + ". Ábrela con un explorador de archivos.");
        return;
      } catch (e) {}
    }
    try {
      const b = new Blob([s], {
          type: "application/json"
        }),
        a = document.createElement("a");
      a.href = URL.createObjectURL(b);
      a.download = name;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(a.href);
        a.remove();
      }, 1500);
      setMsg("Archivo descargado: " + name + ".");
    } catch (e) {
      setMsg("No pude guardar el archivo. Usa Copiar o Ver texto.");
    }
  };
  const openFile = e => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const s = String(r.result || "");
      setTxt(s);
      setMode("importa");
      setPending(null);
      setMsg("");
      checkText(s);
    };
    r.onerror = () => setMsg("No pude leer el archivo.");
    r.readAsText(f);
    e.target.value = "";
  };
  const restore = () => {
    if (!pending) return;
    try {
      Object.keys(localStorage).filter(k => k.indexOf("gu_") === 0 && !isPhotoKey(k)).forEach(k => localStorage.removeItem(k));
      pending.keys.forEach(k => localStorage.setItem(k, pending.d[k]));
      setMsg("Datos restaurados. Recargando…");
      setTimeout(() => location.reload(), 600);
    } catch (e) {
      setMsg("No se pudieron guardar los datos.");
    }
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Copia de seguridad"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Tus datos solo est\xE1n en este m\xF3vil. Haz una copia antes de desinstalar la app o de cambiar de tel\xE9fono."), /*#__PURE__*/React.createElement("button", {
    className: "btn w-full mt-3",
    onClick: saveFile
  }, "Guardar archivo .json"), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, "Se guarda en la carpeta Documentos del m\xF3vil. Tambi\xE9n sirve para copiarlo a otro tel\xE9fono. Las fotos de progreso no van en el archivo."), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-3"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: copy
  }, "Copiar"), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => {
      setTxt(snapshot());
      setMode(mode === "exporto" ? null : "exporto");
      setPending(null);
      setMsg("");
    }
  }, "Ver texto")), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => fileRef.current && fileRef.current.click()
  }, "Abrir archivo .json"), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: () => {
      setTxt("");
      setMode(mode === "importa" ? null : "importa");
      setPending(null);
      setMsg("");
    }
  }, "Pegar una copia")), /*#__PURE__*/React.createElement("input", {
    ref: fileRef,
    type: "file",
    accept: "*/*",
    style: {
      display: "none"
    },
    onChange: openFile
  }), mode === "exporto" && /*#__PURE__*/React.createElement("textarea", {
    readOnly: true,
    value: txt,
    className: "mt-3",
    style: {
      height: 120
    }
  }), mode === "importa" && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("textarea", {
    value: txt,
    onChange: e => {
      setTxt(e.target.value);
      setPending(null);
      setMsg("");
    },
    placeholder: "Pega aqu\xED el texto de tu copia",
    className: "mt-3",
    style: {
      height: 120
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2 mt-3"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      flex: 1
    },
    onClick: check
  }, "Comprobar"), pending && /*#__PURE__*/React.createElement("button", {
    className: "btn",
    style: {
      flex: 1,
      background: "#B4462F",
      borderColor: "#B4462F",
      color: "#FBEDE7"
    },
    onClick: restore
  }, "Reemplazar"))), msg && /*#__PURE__*/React.createElement("div", {
    className: "small mt-2",
    style: {
      color: C.bone,
      opacity: .8
    }
  }, msg));
}
function Guide({
  profile,
  onEdit
}) {
  const [o, setO] = useState(0);
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-5"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl"
  }, "Tu perfil"), "        ", /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, (GOALS.find(g => g[0] === profile.goal) || GOALS[0])[1], ". ", profile.days, " d\xEDas en ", profile.place === "home" ? "casa" : "el gimnasio", ". Nivel ", profile.level, "."), /*#__PURE__*/React.createElement("button", {
    className: "btn2 mt-3",
    onClick: onEdit
  }, "Cambiar mis datos")), /*#__PURE__*/React.createElement(Backup, null), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "ttl mb-1"
  }, "Gu\xEDa"), GUIDE.map((g, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      borderTop: "1px solid " + C.line
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "row",
    style: {
      justifyContent: "space-between"
    },
    onClick: () => setO(o === i ? -1 : i)
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      textAlign: "left"
    }
  }, g[0]), /*#__PURE__*/React.createElement("span", {
    className: "mute"
  }, o === i ? "−" : "+")), o === i && /*#__PURE__*/React.createElement("p", {
    className: "small",
    style: {
      margin: "0 0 14px",
      opacity: .85
    }
  }, g[1])))), /*#__PURE__*/React.createElement("div", {
    className: "small mute"
  }, "Esta app es orientativa y no sustituye el consejo de un m\xE9dico o dietista. Consulta con un profesional si tienes dudas de salud."));
}
function App() {
  const [profile, setProfile] = useLS("gu_profile", null);
  const [days, setDays] = useLS("gu_days", {});
  const [weights, setWeights] = useLS("gu_weights", []);
  const [meas, setMeas] = useLS("gu_meas", []);
  const [, setStart] = useLS("gu_start", today());
  const [streakDates, setSD] = useLS("gu_streak", []);
  const [adj, setAdj] = useLS("gu_adj", {
    delta: 0,
    log: []
  });
  const [rest, setRest] = useLS("gu_rest", null);
  const [restLen, setRestLen] = useLS("gu_rest_len", 90);
  const [tab, setTab] = useState("home");
  const [edit, setEdit] = useState(false);
  const [notice, setNotice] = useState(null);
  useEffect(() => {
    if (!rest) return;
    const check = () => {
      const now = Date.now();
      if (now >= rest.end) {
        setRest(null);
        if (now - rest.end < 6000) beep();
      }
    };
    check();
    const id = setInterval(check, 1000);
    return () => clearInterval(id);
  }, [rest && rest.end]);
  useEffect(() => {
    if (!profile) return;
    const log = adj.log || [];
    const last = log.length ? log[log.length - 1].d : null;
    if (last && daysBetween(last, today()) < 7) return;
    const d = weeklyDecision(profile, weights, adj);
    if (!d) return;
    const e = {
      d: today(),
      trend: d.rate,
      step: d.step,
      delta: d.delta,
      kcal: d.kcal
    };
    setAdj({
      delta: d.delta,
      log: [...log, e].slice(-12)
    });
    setNotice(e);
  }, []);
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
      if (adj.delta) setAdj({
        delta: 0,
        log: [...(adj.log || []), {
          d: today(),
          trend: 0,
          step: -adj.delta,
          delta: 0,
          kcal: calcTargets(p).kcal
        }]
      });
    },
    onCancel: () => setEdit(false)
  });
  const T = calcTargets(profile, adj.delta || 0),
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
    className: "px-4 pt-4 pb-3 sticky top-0 z-10 flex items-end justify-between",
    style: {
      background: "var(--ink)",
      borderBottom: "1px solid " + C.line
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "hd"
  }, "GlowUp ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.ochre
    }
  }, "23")), /*#__PURE__*/React.createElement("div", {
    className: "small mute mt-1"
  }, (profile.height / 100).toFixed(2), " m, ", profile.weight, " kg")), /*#__PURE__*/React.createElement("button", {
    className: "btn2",
    style: {
      minHeight: 34,
      padding: "0 12px",
      fontSize: 13
    },
    onClick: () => setEdit(true)
  }, "Perfil")), /*#__PURE__*/React.createElement("main", {
    className: "px-4 mt-5"
  }, tab === "home" && /*#__PURE__*/React.createElement(Dashboard, {
    profile: profile,
    T: T,
    day: day,
    setDay: setDay,
    streak: streak,
    weights: weights,
    markDone: () => setSD([...streakDates, today()]),
    doneToday: streakDates.includes(today()),
    plan: plan,
    notice: notice,
    onDismiss: () => setNotice(null)
  }), tab === "train" && /*#__PURE__*/React.createElement(Training, {
    setTrain: () => !day.train && setDay({
      train: true
    }),
    plan: plan,
    profile: profile,
    rest: rest,
    setRest: setRest,
    restLen: restLen,
    setRestLen: setRestLen
  }), tab === "nutri" && /*#__PURE__*/React.createElement(Nutrition, {
    day: day,
    setDay: setDay,
    days: days,
    T: T,
    profile: profile,
    plan: plan
  }), tab === "prog" && /*#__PURE__*/React.createElement(Progress, {
    weights: weights,
    setWeights: setWeights,
    meas: meas,
    setMeas: setMeas,
    profile: profile,
    T: T,
    adj: adj,
    setAdj: setAdj
  }), tab === "guide" && /*#__PURE__*/React.createElement(Guide, {
    profile: profile,
    onEdit: () => setEdit(true)
  })), /*#__PURE__*/React.createElement("nav", {
    className: "tabbar"
  }, /*#__PURE__*/React.createElement("div", null, tabs.map(t => /*#__PURE__*/React.createElement("button", {
    key: t[0],
    className: "tab",
    "data-on": tab === t[0] ? 1 : 0,
    onClick: () => setTab(t[0])
  }, t[1])))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
