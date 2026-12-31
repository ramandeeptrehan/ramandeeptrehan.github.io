// Each move is [instruction, fromX, fromY, toX, toY, motion] in diagram units.
// A group ends at one of the illustrated model checkpoints.
const moves = [
  [
    [
      ["Bring the top edge down to meet the bottom.", 120, 6, 120, 154],
      ["Mark the center, then open the fold.", 28, 80, 212, 80, "crease"],
    ],
    [
      ["Tuck the left corner into the center.", 28, 16, 120, 108],
      ["Match the right corner to the same point.", 212, 16, 120, 108],
    ],
    [
      [
        "Raise the front strip. The back strip follows on the other side.",
        120,
        144,
        120,
        68,
        "flap",
      ],
    ],
    [
      [
        "Push the left tip inward to open the pocket. The opposite tip mirrors it.",
        20,
        125,
        120,
        125,
        "pocket",
      ],
    ],
    [
      [
        "Lift the loose bottom flap to the top. Repeat on the reverse automatically.",
        120,
        155,
        120,
        5,
        "flap",
      ],
    ],
    [
      [
        "Bring the two ends together to flatten the smaller pocket.",
        220,
        125,
        120,
        125,
        "pocket",
      ],
    ],
    [
      [
        "Pull the top tips apart to spread the hull.",
        120,
        5,
        230,
        70,
        "spread",
      ],
    ],
  ],
  [
    [
      ["Crease from left to right and reopen.", 50, 80, 190, 80, "crease"],
      ["Crease from top to bottom and reopen.", 120, 10, 120, 150, "crease"],
    ],
    [
      ["Mark one diagonal on the reverse.", 50, 10, 190, 150, "crease"],
      ["Cross it with the other diagonal.", 190, 10, 50, 150, "crease"],
    ],
    [
      [
        "Push the side midpoints together to collapse the base.",
        50,
        80,
        120,
        80,
        "pocket",
      ],
    ],
    [
      ["Lift the front left corner to the top.", 20, 125, 120, 12, "flap"],
      ["Raise the matching right corner.", 220, 125, 120, 12, "flap"],
    ],
    [
      [
        "The model has been turned over. Lift the point past the top edge.",
        120,
        141,
        120,
        23,
        "flap",
      ],
    ],
    [
      [
        "Wrap the tip over the edge to hold the layers together.",
        120,
        23,
        120,
        73,
        "flap",
      ],
    ],
    [
      [
        "Spread the wing tips while the center stays pinched.",
        73,
        117,
        10,
        21,
        "spread",
      ],
    ],
  ],
  [
    [["Fold the long edges together and reopen.", 69, 80, 171, 80, "crease"]],
    [
      ["Bring the left corner to the spine.", 69, 6, 120, 57],
      ["Match the right corner.", 171, 6, 120, 57],
    ],
    [
      ["Turn the left slanted edge onto the spine.", 69, 57, 120, 78],
      ["Repeat on the right to sharpen the nose.", 171, 57, 120, 78],
    ],
    [
      [
        "Close along the spine. The dart turns sideways for the wing folds.",
        69,
        145,
        171,
        145,
      ],
    ],
    [
      [
        "Lower the top wing. The far wing mirrors it.",
        222,
        39,
        222,
        139,
        "flap",
      ],
    ],
    [["Pull the wing up to open the dart.", 216, 139, 221, 17, "spread"]],
  ],
  [
    [
      ["Mark the first diagonal.", 50, 10, 190, 150, "crease"],
      ["Mark the other diagonal.", 190, 10, 50, 150, "crease"],
      ["Turn over and mark the vertical crease.", 50, 80, 190, 80, "crease"],
      ["Mark the horizontal crease.", 120, 10, 120, 150, "crease"],
    ],
    [
      [
        "Bring the side points inward to collapse the square base.",
        50,
        80,
        120,
        80,
        "pocket",
      ],
    ],
    [
      ["Fold the lower left edge to the center.", 45, 80, 120, 49, "flap"],
      ["Fold the lower right edge to match.", 195, 80, 120, 49, "flap"],
    ],
    [
      [
        "Bend the top triangle down, then reopen the guide folds.",
        120,
        5,
        120,
        111,
        "crease",
      ],
    ],
    [
      [
        "Lift the front bottom point. The sides close along the guide creases.",
        120,
        155,
        120,
        5,
        "petal",
      ],
    ],
    [
      [
        "Lift the bottom point on the reverse to repeat the petal fold.",
        120,
        152,
        120,
        5,
        "petal",
      ],
    ],
    [
      ["Narrow the left edge toward the middle.", 82, 78, 120, 69, "flap"],
      [
        "Match the other edge. The reverse layers follow.",
        158,
        78,
        120,
        69,
        "flap",
      ],
    ],
    [
      ["Mark the upward angle of the neck.", 101, 155, 31, 26, "legCrease"],
      ["Mark the angle of the tail.", 139, 155, 217, 37, "legCrease"],
    ],
    [
      [
        "Reverse the left leg upward between the layers.",
        101,
        155,
        31,
        26,
        "leg",
      ],
      ["Raise the tail between the wings.", 139, 155, 217, 37, "leg"],
    ],
    [["Tuck the neck tip down to form the beak.", 31, 26, 15, 57, "beak"]],
    [["Pull the wing outward to open the crane.", 120, 6, 210, 36, "spread"]],
  ],
];
const sheets = [
  "69,6 171,6 171,154 69,154",
  square,
  "69,6 171,6 171,154 69,154",
  square,
];
function parseFaces(shape) {
  return shape
    .split("|")
    .map((face, i) => [
      face.split(" ").map((p) => p.split(",").map(Number)),
      i,
    ]);
}
function moveFaces(layers, move, t) {
  const [, x, y, u, v, kind] = move,
    fold = [x, y, u, v];
  const amount =
    kind === "crease" || kind === "legCrease" ? Math.sin(Math.PI * t) : t;
  if (kind === "spread" || kind === "pocket") {
    const dx = (u - x) * t,
      dy = (v - y) * t;
    return layers.map(([poly, side]) => [
      poly.map(([a, b]) => {
        const sideSign = (a < 120 ? -1 : 1) * (x < 120 ? -1 : 1);
        if (kind === "spread" && x === 120) {
          const lift = Math.max(0, 1 - Math.abs(b - y) / 125);
          const direction = side === 1 ? -1 : 1;
          return [
            a + direction * dx * lift * Math.max(0, 1 - Math.abs(a - 120) / 95),
            b + dy * lift,
          ];
        }
        const influence = Math.max(
          0,
          1 - Math.hypot(Math.abs(a - 120) - Math.abs(x - 120), b - y) / 145,
        );
        return [
          a + sideSign * dx * influence,
          b + dy * influence - 10 * Math.sin(Math.PI * t) * influence,
        ];
      }),
      side,
    ]);
  }
  if (kind === "leg" || kind === "legCrease" || kind === "beak") {
    const neck = x < 120,
      beak = kind === "beak";
    return layers.map(([poly, face]) => [
      poly.map(([a, b]) => {
        if (a < 120 !== neck) return [a, b];
        let weight = beak
          ? Math.max(0, (60 - b) / 34)
          : Math.max(0, (b - 94) / 61);
        return [a + (u - x) * weight * amount, b + (v - y) * weight * amount];
      }),
      face,
    ]);
  }
  const g = geometry(fold),
    fixed = [],
    moving = [];
  for (const [poly, face] of layers) {
    const near = clip(poly, g, -1),
      far = clip(poly, g, 1);
    if (far.length > 2) fixed.push([far, face]);
    if (near.length > 2) {
      if (kind === "flap" || kind === "petal") fixed.push([near, face]);
      const flap = near.map((p) => {
        const d = g.d(p),
          angle = Math.PI * amount;
        const shift = d * (Math.cos(angle) - 1),
          lift = -d * Math.sin(angle);
        return [
          p[0] + g.a * shift + 0.08 * lift,
          p[1] + g.b * shift - 0.21 * lift,
        ];
      });
      moving.push([flap, amount > 0.5 ? 1 : face]);
    }
  }
  return fixed.concat(moving.reverse());
}
function moveStart(id, n) {
  if (id === 2 && n === 5) return parseFaces("18,48 222,48 120,141");
  if (id === 1 && n === 1) return parseFaces(sheets[0]);
  return parseFaces(n === 1 ? sheets[id - 1] : models[id - 1].steps[n - 2][3]);
}
function mountFold(id, n, model, step, hue) {
  const sequence = moves[id - 1][n - 1],
    total = model.steps.length;
  const sheet = document.querySelector(".sheet"),
    next = document.querySelector(".actions .pill");
  const initial = moveStart(id, n);
  let count = 0,
    layers = initial,
    drag = null,
    animation = 0,
    paths = [];
  const original = next.textContent,
    route = next.getAttribute("href");
  const key = "folded-v1-" + id;
  const getProgress = () => JSON.parse(localStorage.getItem(key) || "[]");
  sheet.innerHTML = `<small id="motion"></small><svg id="paper" viewBox="-18 -22 276 204" role="img" aria-label="Interactive folding surface"><g id="layers" style="filter:hue-rotate(${hue}deg)"></g><g id="guides"></g></svg><div id="feedback" role="status"></div><div class="foldTools"><button id="rewind">↶ Undo</button><button id="assist">Fold for me</button></div>`;
  const find = (s) => sheet.querySelector(s);
  const svg = find("#paper"),
    layersEl = find("#layers"),
    guides = find("#guides"),
    status = find("#feedback"),
    undo = find("#rewind"),
    assist = find("#assist");
  const colors = ["#438cf0", "#a3d2ff", "#2065c9", "#4ca0ff", "#104898"];
  function paint(t = 0) {
    let move = sequence[count];
    const faces = move ? moveFaces(layers, move, t) : layers;
    layersEl.innerHTML =
      faces
        .map(
          ([poly, face]) =>
            `<polygon points="${poly.map((p) => p.join(",")).join(" ")}" fill="${colors[face % 5]}" stroke="#1c5799" stroke-width=".6" stroke-linejoin="round"/>`,
        )
        .join("") +
      paths
        .map(
          (d) =>
            `<path d="${d}" stroke="white" stroke-dasharray="4 3" fill="none"/>`,
        )
        .join("");
    if (!move) return;
    const [, x, y, u, v] = move;
    let a = x + (u - x) * t,
      b = y + (v - y) * t;
    guides.innerHTML = `<path d="M${x} ${y}L${u} ${v}" stroke="#183e79" stroke-width="2.6" opacity=".35"/><path d="M${x} ${y}L${u} ${v}" stroke="white" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${u}" cy="${v}" r="9" fill="#fff9" stroke="#143c79" stroke-width="1.5"/><circle cx="${a}" cy="${b}" r="12" fill="#fff6"/><circle cx="${a}" cy="${b}" r="7" fill="#082e69" stroke="white" stroke-width="2"/>`;
  }
  function reset() {
    layers = initial;
    paths = [];
    for (let i = 0; i < count; i++) {
      const m = sequence[i];
      if (m[5] === "crease") {
        const { a, b, c } = geometry(m.slice(1, 5));
        let edges = clip(layers[0][0], geometry(m.slice(1, 5)), 1).filter(
          ([x, y]) => Math.abs(x * a + y * b - c) < 0.01,
        );
        if (edges.length >= 2) paths.push("M" + edges[0] + "L" + edges.at(-1));
      } else layers = moveFaces(layers, m, 1);
      if (id === 1 && n === 1 && i === 0)
        layers = parseFaces("28,16 212,16 212,145 28,145");
    }
    const done = count === sequence.length;
    next.href = route;
    next.hidden = !done;
    next.textContent = n === total ? "Finish model →" : original;
    assist.hidden = done;
    undo.disabled = count === 0;
    find("#motion").textContent = done
      ? "STEP COMPLETE"
      : `MOVE ${count + 1} OF ${sequence.length}`;
    status.textContent = done
      ? "Compare your fold with the goal, then continue."
      : sequence[count][0];
    svg.style.display = done ? "none" : "block";
    sheet.querySelector(".finished")?.remove();
    if (done) {
      svg.insertAdjacentHTML(
        "afterend",
        '<div class="finished">' + picture(step, hue) + "</div>",
      );
      let progress = new Set(getProgress());
      progress.add(n);
      localStorage.setItem(key, JSON.stringify([...progress]));
      const missing = model.steps.findIndex((_, i) => !progress.has(i + 1));
      if (n === total && missing !== -1) {
        next.href = "#" + id + "/" + (missing + 1);
        next.textContent = "Return to step " + (missing + 1) + " →";
      }
    } else paint();
  }
  function settle(from, to) {
    const start = performance.now(),
      duration = matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : Math.max(140, 760 * Math.abs(to - from));
    function tick(now) {
      if (!sheet.isConnected) return;
      let t = duration ? Math.min(1, (now - start) / duration) : 1;
      paint(from + ((to - from) * (1 - Math.cos(t * Math.PI))) / 2);
      if (t < 1) animation = requestAnimationFrame(tick);
      else {
        animation = 0;
        if (to) {
          count++;
          reset();
        } else
          status.textContent =
            "Almost. Drag the dark dot all the way to the ring.";
      }
    }
    animation = requestAnimationFrame(tick);
  }
  function point(e) {
    return new DOMPoint(e.clientX, e.clientY).matrixTransform(
      svg.getScreenCTM().inverse(),
    );
  }
  svg.onpointerdown = (e) => {
    if (drag || animation || !sequence[count]) return;
    const p = point(e),
      [, x, y] = sequence[count];
    if (Math.hypot(p.x - x, p.y - y) > 19) {
      status.textContent = "Start on the dark dot. " + sequence[count][0];
      return;
    }
    drag = e.pointerId;
    svg.setPointerCapture(drag);
  };
  function progress(e) {
    const [, x, y, u, v] = sequence[count],
      p = point(e);
    return Math.max(
      0,
      Math.min(
        1,
        ((p.x - x) * (u - x) + (p.y - y) * (v - y)) /
          ((u - x) ** 2 + (v - y) ** 2),
      ),
    );
  }
  svg.onpointermove = (e) => {
    if (e.pointerId === drag) paint(progress(e));
  };
  svg.onpointerup = (e) => {
    if (e.pointerId !== drag) return;
    const [, , , u, v] = sequence[count],
      p = point(e),
      t = progress(e);
    drag = null;
    settle(t, t > 0.65 && Math.hypot(p.x - u, p.y - v) < 21 ? 1 : 0);
  };
  svg.onpointercancel = () => {
    drag = null;
    paint();
  };
  assist.onclick = () => {
    if (!animation && drag === null) settle(0, 1);
  };
  undo.onclick = () => {
    if (count && !animation && drag === null) {
      count--;
      reset();
    }
  };
  reset();
}
