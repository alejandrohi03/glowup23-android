const {
  useState,
  useEffect,
  useRef
} = React;
const T = {
  kcal: 2300,
  p: 155,
  c: 250,
  f: 70,
  water: 3000
};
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
const DAYS = [{
  n: "Día 1 · Torso A",
  ex: [["Press banca con mancuernas", "3×8-10", 16, "Escápulas atrás y abajo, codos a 45°, baja controlado 2s.", "jrDDz7x1Dpo"], ["Remo con mancuerna", "3×10", 16, "Espalda recta, tira con el codo hacia la cadera.", "Pkr1WW3p05A"], ["Press militar sentado", "3×10", 12, "Core apretado, no arquees la zona lumbar.", "bTqxQNOxhXE"], ["Jalón al pecho", "3×10-12", 40, "Lleva la barra a la clavícula, saca pecho.", "DRZGCgv7N7g"], ["Curl de bíceps", "2×12", 8, "Codos pegados al cuerpo, sin balanceo.", "vyrtAfr1JBY"], ["Extensión tríceps en polea", "2×12", 20, "Codos fijos, extiende por completo.", "dRkTreltpnc"]]
}, {
  n: "Día 2 · Pierna A",
  ex: [["Sentadilla goblet", "3×10", 16, "Talones firmes, rodillas siguen la punta del pie, pecho alto.", "5HHITKuLxUs"], ["Peso muerto rumano", "3×10", 30, "Cadera atrás, espalda neutra, barra cerca de las piernas.", "GQziNv1Qpd4"], ["Prensa de piernas", "3×12", 80, "No bloquees rodillas, rango cómodo y controlado.", "0DfbUuNxwXM"], ["Curl femoral", "2×12", 25, "Pausa 1s arriba, baja lento.", "RQveaxgomSA"], ["Elevación de gemelos", "3×15", 30, "Sube explosivo, estira abajo.", "Z27RhPA66_8"], ["Plancha (segundos)", "3×30", 0, "Cuerpo en línea, glúteo y abdomen apretados.", "hAqEhJb9oDs"]]
}, {
  n: "Día 3 · Torso B",
  ex: [["Press inclinado mancuernas", "3×10", 14, "Banco a 30°, mismo control que el press plano.", "qhKStczz27Q"], ["Remo en polea baja", "3×10", 35, "Pecho arriba, junta escápulas al final.", "R2ZjMO4YEMA"], ["Elevaciones laterales", "3×12-15", 5, "Sube hasta la altura del hombro, codo ligeramente flexionado.", "yUJN62SBW08"], ["Dominadas asistidas / jalón", "3×8", 35, "Agarre algo más ancho que hombros.", "lgE47t3dr2Q"], ["Face pull", "2×15", 15, "Tira hacia la frente, codos altos.", "tIuXc_X8T4I"], ["Curl martillo", "2×12", 8, "Palmas enfrentadas, sin impulso.", "RHdacbwKbTo"]]
}, {
  n: "Día 4 · Pierna B",
  ex: [["Prensa de piernas (pies altos)", "3×12", 80, "Más trabajo de glúteo y femoral.", "xR5GRg_E6kk"], ["Hip thrust", "3×10", 40, "Barbilla al pecho, pausa 1s arriba.", "1lNuXVeJ1X8"], ["Zancadas con mancuernas", "3×10", 10, "Paso largo, torso erguido.", "bG5T65o7wW8"], ["Extensión de cuádriceps", "2×12", 30, "Control en la bajada.", "GMFFZnDz6wE"], ["Curl femoral", "2×12", 25, "Pausa 1s arriba.", "RQveaxgomSA"], ["Crunch en polea", "3×12", 20, "Redondea la columna, no tires con los brazos.", "ui3iEsYbXtI"]]
}];
const FOODS = [["Pechuga de pollo 150g", 250, 46, 0, 5], ["Huevos ×3", 215, 19, 1, 15], ["Atún al natural 1 lata", 120, 26, 0, 1], ["Queso batido 0% 250g", 175, 31, 10, 1], ["Lentejas cocidas 200g", 230, 18, 40, 1], ["Arroz cocido 200g", 260, 5, 57, 0], ["Avena 60g", 230, 8, 40, 4], ["Plátano", 105, 1, 27, 0], ["Aceite de oliva 1 cda", 120, 0, 0, 14]];
const GUIDE = [["🏋️ ¿Qué es la sobrecarga progresiva?", "Para que el músculo crezca debe recibir un estímulo mayor que el anterior. Cada semana intenta un poco más: +1-2 reps, +2.5 kg o mejor técnica. Si completas todas las series con buena forma, sube peso la semana siguiente. Anota todo: lo que no se mide no progresa."], ["🍗 Cómo contar proteína fácilmente", "Apunta a ~0.4-0.5 g por kg en cada una de 4 comidas (30-40 g). Referencias: 150 g pollo ≈ 45 g, 3 huevos ≈ 19 g, 1 lata de atún ≈ 26 g, 250 g queso batido ≈ 30 g. Repite 3-4 comidas base y el conteo se vuelve automático."], ["😴 Importancia del sueño y la testosterona", "Dormir menos de 6 h reduce de forma notable la testosterona, la recuperación y aumenta el hambre. Apunta a 7-9 h, horarios regulares, sin pantallas 1 h antes y habitación oscura y fresca. Es tan importante como entrenar."], ["🏃 Mitos: cardio vs pesas", "Las pesas son la base: construyen músculo y elevan tu gasto calórico en reposo. El cardio suma (caminar 8-10k pasos/día, 2 sesiones suaves por semana) pero no sustituye al entrenamiento de fuerza. Además, no se puede 'quemar grasa localizada': el déficit calórico decide."]];
const PHASES = [["0-3 meses", "Adaptación y técnica", "83 → 81 kg", 0, 3], ["3-6 meses", "Fuerza base y déficit suave", "81 → 80 kg", 3, 6], ["6-12 meses", "Hipertrofia visible", "80 → 79 kg", 6, 12], ["12-18 meses", "Definición final (12-14% grasa)", "78-80 kg", 12, 18]];
const QUOTES = ["La disciplina vence a la motivación.", "1% mejor cada día.", "Tu yo de dentro de 12 meses te lo agradecerá.", "No tienes que ser extremo, solo constante.", "Hoy suma. Mañana se nota."];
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
function Tape({
  w
}) {
  const W = 320,
    p = 12,
    c = Math.max(77, Math.min(84, w)),
    x = v => p + (84 - v) / 7 * (W - 2 * p);
  const t = [];
  for (let v = 84; v >= 77; v -= .5) {
    const big = v % 1 === 0;
    t.push(/*#__PURE__*/React.createElement("g", {
      key: v
    }, /*#__PURE__*/React.createElement("line", {
      x1: x(v),
      x2: x(v),
      y1: big ? 16 : 24,
      y2: 34,
      stroke: big ? "#94a3b8" : "#3a4a6e",
      strokeWidth: "1.5"
    }), big && /*#__PURE__*/React.createElement("text", {
      x: x(v),
      y: "48",
      fontSize: "11",
      fill: "#94a3b8",
      textAnchor: "middle"
    }, v)));
  }
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 320 56",
    className: "w-full"
  }, /*#__PURE__*/React.createElement("rect", {
    x: x(80),
    y: "12",
    width: x(78) - x(80),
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
    fill: "#F59E0B",
    style: {
      transition: "all .5s"
    }
  }));
}
function Dashboard({
  day,
  setDay,
  streak,
  weights,
  start,
  go,
  markDone,
  doneToday
}) {
  const prot = day.food.reduce((a, f) => a + f.p, 0);
  const w = weights.length ? weights[weights.length - 1].w : 83;
  const pct = Math.max(0, Math.min(100, (83 - w) / (83 - 79) * 100));
  const items = [["🏋️ Entrenamiento de hoy", day.train, () => setDay({
    train: !day.train
  })], ["🍗 Proteína restante: " + Math.max(0, T.p - Math.round(prot)) + " g", prot >= T.p, () => go("nutri")], ["💧 Agua: " + (day.water / 1000).toFixed(2) + " / 3 L", day.water >= T.water, () => go("nutri")], ["😴 Descanso (7-9 h)", day.sleep, () => setDay({
    sleep: !day.sleep
  })]];
  const n = items.filter(i => i[1]).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement("section", {
    className: "pt-1 pb-2"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400"
  }, "Peso actual"), /*#__PURE__*/React.createElement("div", {
    className: "disp text-7xl leading-none font-extrabold"
  }, w, /*#__PURE__*/React.createElement("span", {
    className: "text-2xl text-slate-400 ml-1"
  }, "kg")), /*#__PURE__*/React.createElement("div", {
    className: "text-sm text-slate-400 mt-2"
  }, "23 a\xF1os, 1.80 m. Recomposici\xF3n corporal: la zona verde es tu meta (78-80 kg, 12-14% de grasa). Llevas el ", Math.round(pct), "% del camino."), /*#__PURE__*/React.createElement("div", {
    className: "mt-3"
  }, /*#__PURE__*/React.createElement(Tape, {
    w: w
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
  setTrain
}) {
  const [d, setD] = useState(0);
  const [w, setW] = useLS("gu_w", {});
  const [prev, setPrev] = useLS("gu_prev", {});
  const [done, setDone] = useLS("gu_done", {});
  const [week, setWeek] = useLS("gu_week", 1);
  const [open, setOpen] = useState(null);
  const [vid, setVid] = useState(null);
  const day = DAYS[d];
  const key = i => d + "-" + i;
  const wt = i => w[key(i)] ?? day.ex[i][2];
  const nDone = day.ex.filter((_, i) => done[key(i)]).length;
  useEffect(() => {
    if (nDone === day.ex.length) setTrain();
  }, [nDone, d]);
  const closeWeek = () => {
    const p = {};
    DAYS.forEach((dd, a) => dd.ex.forEach((e, i) => {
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
  }, DAYS.map((x, i) => /*#__PURE__*/React.createElement("button", {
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
  }, "Semana ", week, " \xB7 Calienta 5 min antes \xB7 descansa 60-90 s entre series")), /*#__PURE__*/React.createElement(RestTimer, null), day.ex.map((e, i) => /*#__PURE__*/React.createElement("div", {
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
  }, "Si completaste todas las series con buena t\xE9cnica, sube +2.5 kg la pr\xF3xima semana. Al cerrar la semana se guardan tus pesos y se reinician las casillas."), /*#__PURE__*/React.createElement("button", {
    className: "btn w-full",
    onClick: closeWeek
  }, "Cerrar semana ", week)), vid && /*#__PURE__*/React.createElement(VideoModal, {
    ex: vid,
    onClose: () => setVid(null)
  }));
}
function Nutrition({
  day,
  setDay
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
    max: T.p,
    color: "#10B981"
  }), /*#__PURE__*/React.createElement(Bar, {
    label: "Carbohidratos",
    v: tot.c,
    max: T.c,
    color: "#3B82F6"
  }), /*#__PURE__*/React.createElement(Bar, {
    label: "Grasas",
    v: tot.f,
    max: T.f,
    color: "#F59E0B"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-2"
  }, "\uD83D\uDCA7 Agua \xB7 ", (day.water / 1000).toFixed(2), " / 3 L"), /*#__PURE__*/React.createElement("div", {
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
  }, "\u2715"))))));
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
    viewBox: `0 0 ${W} ${H}`,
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
function Progress({
  weights,
  setWeights,
  meas,
  setMeas,
  start
}) {
  const [nw, setNw] = useState(""),
    [m, setM] = useState({
      arm: "",
      sh: "",
      ch: "",
      wa: ""
    }),
    [photos, setPhotos] = useState([]);
  const months = Math.max(0, (Date.now() - new Date(start)) / (30.4 * 864e5));
  const ph = PHASES.findIndex(p => months < p[4]);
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
  }, p.d))))), /*#__PURE__*/React.createElement("div", {
    className: "card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-bold mb-1"
  }, "\u23F3 Tiempo hasta la meta"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400 mb-3"
  }, "Llevas ", months.toFixed(1), " meses"), PHASES.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "p-3 rounded-xl mb-2 border " + (i === ph ? "border-[#10B981] bg-[#10B981]/10" : "border-[#1e2b4a]")
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex justify-between text-sm font-semibold"
  }, /*#__PURE__*/React.createElement("span", null, p[0]), /*#__PURE__*/React.createElement("span", {
    className: "text-[#F59E0B]"
  }, p[2])), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, p[1], i === ph ? " · ¡estás aquí!" : "")))));
}
function Guide() {
  const [o, setO] = useState(0);
  return /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, GUIDE.map((g, i) => /*#__PURE__*/React.createElement("div", {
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
  const [tab, setTab] = useState("home");
  const [days, setDays] = useLS("gu_days", {});
  const [weights, setWeights] = useLS("gu_weights", [{
    d: today(),
    w: 83
  }]);
  const [meas, setMeas] = useLS("gu_meas", []);
  const [start] = useLS("gu_start", today());
  const [streakDates, setSD] = useLS("gu_streak", []);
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
  const tabs = [["home", "🏠", "Inicio"], ["train", "🏋️", "Entreno"], ["nutri", "🍗", "Nutrición"], ["prog", "📈", "Progreso"], ["guide", "📘", "Guía"]];
  return /*#__PURE__*/React.createElement("div", {
    className: "max-w-md mx-auto min-h-screen pb-24"
  }, /*#__PURE__*/React.createElement("header", {
    className: "px-4 pt-4 pb-3 sticky top-0 z-10",
    style: {
      background: "#0F172A"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "disp text-3xl font-extrabold tracking-tight"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[#3B82F6]"
  }, "GlowUp"), " ", /*#__PURE__*/React.createElement("span", {
    className: "text-[#10B981]"
  }, "23")), /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, "Transformaci\xF3n 1.80 m / 83 kg")), /*#__PURE__*/React.createElement("main", {
    className: "px-4 mt-2"
  }, tab === "home" && /*#__PURE__*/React.createElement(Dashboard, {
    day: day,
    setDay: setDay,
    streak: streak,
    weights: weights,
    start: start,
    go: setTab,
    doneToday: streakDates.includes(today()),
    markDone: () => setSD([...streakDates, today()])
  }), tab === "train" && /*#__PURE__*/React.createElement(Training, {
    setTrain: () => !day.train && setDay({
      train: true
    })
  }), tab === "nutri" && /*#__PURE__*/React.createElement(Nutrition, {
    day: day,
    setDay: setDay
  }), tab === "prog" && /*#__PURE__*/React.createElement(Progress, {
    weights: weights,
    setWeights: setWeights,
    meas: meas,
    setMeas: setMeas,
    start: start
  }), tab === "guide" && /*#__PURE__*/React.createElement(Guide, null)), /*#__PURE__*/React.createElement("nav", {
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
  }, t[2]))))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
