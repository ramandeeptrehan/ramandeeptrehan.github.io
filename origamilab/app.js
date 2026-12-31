const $ = (s) => document.querySelector(s),
  canvas = $("canvas"),
  ctx = canvas.getContext("2d"),
  dialog = $("dialog"),
  pi = Math.PI;
const paths = {
  help: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 2.8Q12 12 12 14M12 17h.01",
  undo: "M9 5L3 11L9 17M3 11H15A6 6 0 0 1 21 17V19",
  redo: "M15 5L21 11L15 17M21 11H9A6 6 0 0 0 3 17V19",
  reset: "M3 10A9 9 0 1 1 5 18M3 4V10H9",
  settings:
    "M3 7H8M12 7H21M3 17H13M17 17H21M12 7a2 2 0 1 1-4 0a2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0a2 2 0 1 1 4 0",
  play: "M7 4L20 12L7 20Z",
  arrow: "M4 12H20M14 6L20 12L14 18",
  back: "M19 12H4M10 6L4 12L10 18",
  list: "M8 6H21M8 12H21M8 18H21M3 6H3.1M3 12H3.1M3 18H3.1",
  bulb: "M9 17C9 14 5 14 5 9A7 7 0 1 1 19 9C19 14 15 14 15 17ZM10 21H14",
  close: "M6 6L18 18M6 18L18 6",
  check: "M4 12L10 18L20 6",
};
function icon(k) {
  return (
    '<svg width="20" height="20" fill="' +
    (k === "play" ? "currentColor" : "none") +
    '" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
    paths[k] +
    '"/></svg>'
  );
}
for (let k of ["help", "settings"]) $("#" + k).innerHTML = icon(k);
const palette = ["#2778ed", "#ef5e42", "#148c7b", "#8d62d4", "#e59b23"];
let color = palette[0],
  speed = 1,
  mode = 0,
  index = 0,
  historyF = [],
  future = [],
  drag = null,
  anim = 0,
  frame = null,
  unit,
  cx,
  cy,
  width,
  height,
  hint = false;
const lessons = course.lessons.map((l) => [
  l.title,
  l.instruction,
  l.concept,
  l.explanation,
  l.steps,
]);
const puzzles = course.challenges.map((c) => [
  c.title,
  c.instruction,
  c.targets,
]);
const half = lessons[0][4][0];
function state(h = historyF) {
  let layers = [[base, false]],
    creases = [];
  for (let f of h) {
    if (f) layers = split(layers, f);
    else {
      layers = [[base, false]];
    }
  }
  for (let i = 0; i < h.length; i++)
    if (h[i] && !h[i + 1] && i + 1 < h.length && (i === 0 || !h[i - 1]))
      creases.push(h[i]);
  return { layers, creases };
}
function resize() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  let scale = Math.min(2, devicePixelRatio || 1);
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  unit = Math.min(width * 0.315, (height - (width < 500 ? 139 : 196)) / 2);
  cx = width / 2;
  cy = height / 2;
  draw();
}
function xy([x, y]) {
  return [cx + x * unit, cy + y * unit];
}
function path(poly) {
  ctx.beginPath();
  poly.forEach((p, i) => ctx[i ? "lineTo" : "moveTo"](...xy(p)));
}
function line(points, stroke, w = 1, dash = []) {
  path(points);
  ctx.setLineDash(dash);
  ctx.lineWidth = w;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.setLineDash([]);
}
function crease(f, solid) {
  let g = geometry(f),
    p = [g.a * g.c, g.b * g.c];
  ctx.save();
  path(base);
  ctx.clip();
  line(
    [
      [p[0] - 3 * g.b, p[1] + 3 * g.a],
      [p[0] + 3 * g.b, p[1] - 3 * g.a],
    ],
    solid ? "#10346760" : "#ffffffce",
    solid ? 2 : 1.6,
    solid ? [] : [7, 7],
  );
  ctx.restore();
}
function dot(p, r, fill, stroke) {
  ctx.beginPath();
  ctx.arc(...xy(p), r, 0, pi * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();
}
function guideArrow(f) {
  let p = f.slice(0, 2),
    q = f.slice(2),
    a = xy(p),
    b = xy(q),
    len = Math.hypot(a[0] - b[0], a[1] - b[1]);
  crease(f, false);
  ctx.save();
  ctx.translate(...a);
  ctx.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]));
  let l = len - 21,
    h = Math.min(65, len * 0.21);
  ctx.beginPath();
  ctx.moveTo(19, -7);
  ctx.quadraticCurveTo(len / 2, -h * 1.75, l, -7);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "white";
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.translate(l, -7);
  ctx.rotate(Math.atan2(h * 1.75 - 7, l - len / 2));
  ctx.beginPath();
  ctx.moveTo(-12, -7);
  ctx.lineTo(0, 0);
  ctx.lineTo(-12, 7);
  ctx.stroke();
  ctx.restore();
  dot(q, 9, "#ffffff44", "white");
  dot(p, 18, "#ffffff42", "#ffffff75");
  dot(p, 10, "white", "#fff");
}
function target() {
  return mode === 0
    ? lessons[index][4][historyF.length]
    : mode === 2 && hint
      ? puzzles[index][2][Math.floor(historyF.length / 2)]
      : undefined;
}
function draw() {
  ctx.clearRect(0, 0, width, height);
  let { layers, creases } = state(frame ? frame.h : historyF);
  if (frame) layers = split(layers, frame.f, frame.t);
  for (let [poly, side] of layers) {
    ctx.save();
    path(poly);
    ctx.closePath();
    ctx.shadowColor = "#102e5b36";
    ctx.shadowBlur = unit * 0.12;
    ctx.shadowOffsetY = unit * 0.075;
    let g = ctx.createLinearGradient(
      cx - unit,
      cy - unit,
      cx + unit,
      cy + unit,
    );
    g.addColorStop(0, side ? "#ffffff" : color);
    g.addColorStop(1, side ? "#c6dcff" : color);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.shadowColor = "transparent";
    let sheen = ctx.createLinearGradient(
      cx - unit,
      cy - unit,
      cx + unit,
      cy + unit,
    );
    sheen.addColorStop(0, "#ffffff32");
    sheen.addColorStop(0.55, "#ffffff00");
    sheen.addColorStop(1, "#00267935");
    ctx.fillStyle = sheen;
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#102e5b20";
    ctx.stroke();
    ctx.restore();
  }
  if (!frame) {
    if (!historyF.at(-1)) creases.forEach((f) => crease(f, true));
    if (target()) guideArrow(target());
    if (drag?.f && mode !== 0) {
      crease(drag.f, false);
      line([drag.p, drag.q], "white", 2, [5, 4]);
      dot(drag.q, 6, "white", color);
    }
  }
}
function run(f, reverse = false, commit = () => {}) {
  if (anim) return;
  let start = performance.now(),
    h = reverse ? historyF.slice(0, -1) : historyF.slice();
  function tick(now) {
    let t = Math.min(
      1,
      (now - start) /
        (matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 1
          : 820 / speed),
    );
    frame = {
      h,
      f,
      t: reverse ? 1 - (1 - Math.cos(pi * t)) / 2 : (1 - Math.cos(pi * t)) / 2,
    };
    draw();
    if (t < 1) anim = requestAnimationFrame(tick);
    else {
      anim = 0;
      frame = null;
      commit();
      render();
    }
  }
  anim = requestAnimationFrame(tick);
}
function add(f) {
  if (anim) return;
  let done = () => {
    historyF.push(f);
    future = [];
    hint = false;
  };
  if (f) run(f, false, done);
  else if (historyF.at(-1) && !historyF.at(-2))
    run(historyF.at(-1), true, done);
  else {
    done();
    render();
  }
}
function undo() {
  if (
    anim ||
    drag ||
    !historyF.length ||
    (!mode && index === 1 && historyF.length === 1)
  )
    return;
  future.push(historyF.pop());
  hint = false;
  render();
}
function redo() {
  if (anim || drag || !future.length) return;
  historyF.push(future.pop());
  render();
}
function start(m = mode, i = index) {
  cancelAnimationFrame(anim);
  anim = 0;
  frame = null;
  drag = null;
  historyF = [];
  future = [];
  mode = m;
  index = i;
  hint = false;
  dialog.close();
  if (!m && i === 1) historyF = [half];
  render();
}
function message(t) {
  $(".status").textContent = t;
}
function point(e) {
  let r = canvas.getBoundingClientRect();
  return [(e.clientX - r.left - cx) / unit, (e.clientY - r.top - cy) / unit];
}
function snap(p) {
  return p.map((v) => {
    let n = Math.round(v * 2) / 2;
    return Math.max(-1, Math.min(1, Math.abs(n - v) < 0.11 ? n : v));
  });
}
function inside(p, poly) {
  let signs = poly.map(([x, y], i) => {
    let [a, b] = poly[(i + 1) % poly.length];
    return (a - x) * (p[1] - y) - (b - y) * (p[0] - x);
  });
  return signs.every((s) => s >= -0.001) || signs.every((s) => s <= 0.001);
}
canvas.onpointerdown = (e) => {
  if (anim || drag || (!mode && !target())) return;
  let p = snap(point(e)),
    f = target();
  if (mode === 0 && !f) return;
  if (mode === 2 && (historyF.at(-1) || historyF.length >= 4)) return;
  if (mode === 1 && historyF.filter(Boolean).length >= 12)
    return message("Reset to start a fresh sheet.");
  if (mode !== 0 && !state().layers.some(([poly]) => inside(p, poly))) return;
  drag = { p, id: e.pointerId };
  canvas.setPointerCapture(e.pointerId);
  message("");
};
canvas.onpointermove = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  let q = snap(point(e)),
    p = drag.p;
  drag.q = q;
  if (mode === 0) {
    let f = target(),
      [x, y, a, b] = f;
    drag.t = Math.max(
      0,
      Math.min(
        1,
        ((q[0] - p[0]) * (a - x) + (q[1] - p[1]) * (b - y)) /
          ((a - x) ** 2 + (b - y) ** 2),
      ),
    );
    frame = { h: historyF, f, t: Math.acos(1 - 2 * drag.t) / pi };
  } else
    drag.f = Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.15 ? [...p, ...q] : null;
  draw();
};
canvas.onpointerup = (e) => {
  if (!drag || drag.id !== e.pointerId) return;
  let { t, f } = drag;
  drag = null;
  frame = null;
  if (!mode) {
    if (t > 0.68) {
      historyF.push(target());
      future = [];
      render();
    } else {
      draw();
      message("Drag along the arrow to the other dot.");
    }
    return;
  }
  if (f) {
    let g = geometry(f),
      pts = state().layers.flatMap(([p]) => p.map(g.d));
    if (Math.max(...pts) > 0.001 && Math.min(...pts) < -0.001) add(f);
    else message("Choose two points across the paper.");
  }
  draw();
};
canvas.onpointercancel = () => {
  drag = null;
  frame = null;
  draw();
};
function solved() {
  let fs = historyF.filter(Boolean);
  return (
    fs.length === 2 &&
    puzzles[index][2].every((ref) =>
      fs.some((f) => {
        let a = geometry(ref),
          b = geometry(f);
        return (
          Math.abs(a.a * b.a + a.b * b.b) > 0.99999 && Math.abs(b.c) < 0.001
        );
      }),
    )
  );
}
function btn(text, action, cls = "", label = "") {
  return (
    '<button class="' +
    cls +
    '" onclick="' +
    action +
    '" ' +
    (label ? 'title="' + label + '" aria-label="' + label + '"' : "") +
    ">" +
    text +
    "</button>"
  );
}
function render() {
  message("");
  $("nav").innerHTML = ["Learn", "Playground", "Challenges"]
    .map((k, i) => btn(k, "start(" + i + ",0)", mode === i ? "active" : ""))
    .join("");
  $(".tools").innerHTML = ["undo", "redo", "reset"]
    .map((k, i) =>
      btn(
        icon(k),
        ["undo()", "redo()", "start()"][i],
        "round",
        ["Undo", "Redo", "Reset"][i],
      ),
    )
    .join("");
  let tools = $(".tools").children;
  tools[0].disabled =
    !historyF.length || (!mode && index === 1 && historyF.length === 1);
  tools[1].disabled = !future.length;
  let n = historyF.length,
    folded = !!historyF.at(-1),
    title,
    body,
    note,
    desc,
    action,
    foot = "",
    label,
    list = "",
    steps = "",
    sub = "";
  let primary = (t, a) => btn(t + " " + icon("arrow"), a, "primary");
  if (!mode) {
    let plan;
    [title, body, note, desc, plan] = lessons[index];
    let complete = n === plan.length;
    label = "Lesson 0" + (index + 1) + " / 0" + lessons.length;
    list = btn(icon("list") + " Lessons", "menuList()");
    steps =
      "<div class=steps>" +
      lessons
        .map((_, i) => '<i class="' + (i <= index ? "on" : "") + '"></i>')
        .join("") +
      "</div>";
    if (complete) {
      localStorage.setItem("origami" + index, "done");
      title = [
        "Fold complete",
        "Two equal halves",
        "A diagonal fold",
        "Your first model",
      ][index];
      body = [
        "The two edges now meet. Open the paper in the next lesson to see where it bent.",
        "Every point on the crease is the same distance from the left and right edges.",
        "The two triangles match exactly. The corners on the crease stayed still.",
        "Two triangular flaps make a roof above a rectangular wall. Try the same folds with a real sheet.",
      ][index];
      action = primary(
        index === 3 ? "Try a challenge" : "Next lesson",
        index === 3 ? "start(2,0)" : "start(0," + (index + 1) + ")",
      );
      foot = btn(icon("reset") + " Replay lesson", "start()");
    } else {
      if (index === 3 && n === 1)
        body =
          "Now bring the <strong>top right corner</strong> to the center. Match the tip of the first flap.";
      action = primary(
        index === 1
          ? "Unfold paper"
          : index === 3
            ? "Fold corner " + (n + 1) + " of 2"
            : "Fold paper",
        "add(target())",
      );
      foot = btn(icon("play") + " Watch demo", "demo()");
    }
    if (index)
      action =
        btn(
          icon("back"),
          "start(0," + (index - 1) + ")",
          "round",
          "Previous lesson",
        ) + action;
  } else if (mode === 1) {
    label = "Playground";
    title = "Free fold";
    body =
      "Drag a point on the sheet to another point. The dashed line shows where your fold will land.";
    note = "Try a corner";
    desc =
      "Bring a corner to the center. Then fold the opposite corner to meet it. All layers on the moving side fold together.";
    action = primary("New sheet", "start()");
    foot =
      btn(icon("undo") + " Undo", "undo()") +
      btn(icon("redo") + " Redo", "redo()");
    sub = historyF.filter(Boolean).length + " / 12 folds";
  } else {
    label = "Challenge 0" + (index + 1) + " / 02";
    list = btn(icon("list") + " Challenges", "menuList()");
    [title, body] = puzzles[index];
    note = "Think about symmetry";
    desc =
      "A fold leaves a line exactly halfway between the points you bring together.";
    if (n === 4) {
      let win = solved();
      if (window.useAPI) verifyResult(win);
      title = win ? "You solved it!" : "Almost there";
      body = win
        ? "Your two creases meet at the center at a right angle. Each piece covers one quarter of the square."
        : "Look at where the creases meet. Do they make four matching " +
          (index ? "triangles" : "squares") +
          "?";
      if (win) localStorage.setItem("challenge" + index, "done");
      action = win
        ? primary(
            index ? "Explore freely" : "Next challenge",
            index ? "start(1,0)" : "start(2,1)",
          )
        : primary("Try again", "start()");
    } else if (folded) {
      body = "Open your fold to see the crease.";
      action = primary("Unfold", "add(null)");
    } else {
      action = primary(
        hint ? "Use suggested fold" : "Show hint",
        hint ? "add(target())" : "giveHint()",
      );
      sub = "Drag on the paper to make your fold.";
    }
    foot =
      '<span style="background:white;padding:10px 18px;border-radius:28px;font-size:14px">' +
      Math.floor(n / 2) +
      " of 2 creases</span>";
  }
  $("footer").innerHTML = foot;
  $("aside").innerHTML =
    `<div class=fade><div class=top><span class=eyebrow>${label}</span>${list}</div>${steps}<h1>${title}</h1><p>${body}</p><div class=note>${icon("bulb")}<div><strong>${note}</strong><p>${desc}</p></div></div><div class=pair>${action}</div><p class=sub>${sub}</p></div>`;
  draw();
}
function giveHint() {
  let first = historyF[0];
  if (first) {
    let g = geometry(first),
      other = geometry(puzzles[index][2][1]);
    if (
      Math.abs(g.a * other.a + g.b * other.b) > 0.99999 &&
      Math.abs(g.c) < 0.001
    ) {
      puzzles[index][2].reverse();
    }
  }
  hint = true;
  render();
}
function demo() {
  if (anim) return;
  let f = target(),
    reverse = !f;
  let h = reverse ? [] : historyF;
  let start = performance.now();
  function tick(now) {
    let progress = Math.min(1, (now - start) / (2100 / speed));
    let t = (1 - Math.cos(2 * pi * progress)) / 2;
    frame = { h, f: f || half, t: reverse ? 1 - t : t };
    draw();
    if (progress < 1) anim = requestAnimationFrame(tick);
    else {
      frame = null;
      anim = 0;
      draw();
    }
  }
  anim = requestAnimationFrame(tick);
}
function pop(title, html) {
  dialog.innerHTML =
    "<div class=top><h2>" +
    title +
    "</h2>" +
    btn(icon("close"), "dialog.close()", "round", "Close") +
    "</div>" +
    html;
  if (!dialog.open) dialog.showModal();
}
function menuList() {
  pop(
    mode ? "Challenges" : "Lessons",
    (mode ? puzzles : lessons)
      .map((l, i) =>
        btn(
          "<span>0" +
            (i + 1) +
            "</span>" +
            l[0] +
            (localStorage.getItem((mode ? "challenge" : "origami") + i)
              ? icon("check")
              : ""),
          "start(mode," + i + ")",
          "entry",
        ),
      )
      .join(""),
  );
}
function guide() {
  pop(
    "How to fold",
    "<p>In Learn, drag in the direction of the curved arrow, or press the blue button. Watch demo previews the motion without changing your sheet.</p><p>In Playground and Challenges, drag between two points. Corners, midpoints and the center snap into place. Release to fold all layers on that side.</p><p>Undo reverses a step. Reset starts the current activity over. Use the sliders icon to change color and speed.</p>",
  );
}
function options() {
  pop(
    "Paper settings",
    "<div class=colors>" +
      palette
        .map(
          (c, i) =>
            '<button aria-label="' +
            ["Blue", "Coral", "Jade", "Purple", "Gold"][i] +
            '" class="' +
            (c === color ? "chosen" : "") +
            '" style="background:' +
            c +
            '" onclick="color=palette[' +
            i +
            '];draw();options()"></button>',
        )
        .join("") +
      '</div><label>Fold speed <input type=range min=".5" max="2" step=".25" value="' +
      speed +
      '" oninput="speed=+this.value;this.nextElementSibling.value=speed+\'×\'"><output>' +
      speed +
      "×</output></label>" +
      btn("Done", "dialog.close()", "primary"),
  );
}
window.addEventListener("keydown", (e) => {
  if (dialog.open) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
    e.preventDefault();
    e.shiftKey ? redo() : undo();
  }
});
new ResizeObserver(resize).observe(canvas);
resize();
const query = new URLSearchParams(location.search);
const entry = Number(query.get("lesson")) - 1;
start(
  { free: 1, challenge: 2 }[query.get("mode")] || 0,
  Number.isInteger(entry) && lessons[entry] && !query.has("mode") ? entry : 0,
);

async function verifyResult(localResult) {
  const attempt = historyF;
  const snapshot = JSON.stringify(historyF);
  try {
    const res = await fetch("api/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        challenge: index,
        folds: historyF.filter(Boolean),
      }),
    });
    if (!res.ok) throw Error();
    const result = await res.json();
    if (
      attempt === historyF &&
      snapshot === JSON.stringify(historyF) &&
      result.solved !== localResult
    )
      message("Results differ. Reset the puzzle to try again.");
  } catch {
    if (attempt === historyF) message("Checked locally. Server unavailable.");
  }
}
