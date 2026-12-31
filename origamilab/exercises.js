const root = document.querySelector("#exercise");
function picture([title, , , shape, creases], hue = 0) {
  if (shape === "crane")
    return '<img src="crane.svg" class="art" alt="Finished paper crane">';
  const faces = shape
    .split("|")
    .map(
      (points, i) =>
        `<polygon points="${points}" fill="${["#438cf0", "#95c8ff", "#2065c9", "#4ca0ff", "#104898"][i % 5]}" stroke="#174e99" stroke-width=".8"/>`,
    )
    .join("");
  return `<svg class="art" role="img" aria-label="${title}" viewBox="0 0 240 160"><g style="filter:hue-rotate(${hue}deg)">${faces}${creases ? `<path d="${creases}" stroke="white" stroke-width="1.7" stroke-dasharray="5 4" fill="none"/>` : ""}</g></svg>`;
}
function thumbnail(l) {
  let layers = [[base, false]];
  for (const f of l.steps) layers = f ? split(layers, f) : [[base, false]];
  let faces = layers
    .map(
      ([points, back]) =>
        `<polygon points="${points.map((p) => p.join(",")).join(" ")}" fill="${back ? "#a4caff" : "#4689f5"}" stroke="#265bbb" stroke-width=".013"/>`,
    )
    .join("");
  return `<svg class="art" viewBox="-1.15 -1.15 2.3 2.3">${faces}${l.steps.at(-1) === null ? '<path d="M0 -1V1" stroke="white" stroke-width=".025"/>' : ""}</svg>`;
}
function completedSteps(id) {
  return JSON.parse(localStorage.getItem("folded-v1-" + id) || "[]");
}
function catalog() {
  root.innerHTML = `<h1>Guided exercises</h1><p>Preview the goal, then follow one fold at a time. Drag the paper on screen or switch to the real-paper guide.</p>
 <h2>Interactive models</h2><div class="grid">${models.map((m, i) => `<a class="tile" href="#${i + 1}/0"><small>MODEL 0${i + 1} ${completedSteps(i + 1).length === m.steps.length ? "✓" : ""}</small>${picture(m.steps.at(-1), [0, 120, 290, 0][i])}<b>${m.title}</b><span>${m.steps.length} steps · ${m.skill}</span></a>`).join("")}</div>
 <h2>Foundations</h2><div class="grid">${course.lessons.map((l, i) => `<a class="tile" href="lab.html?lesson=${i + 1}"><small>EXERCISE 0${i + 1} ${localStorage.getItem("origami" + i) ? "✓" : ""}</small>${thumbnail(l)}<b>${l.goal}</b><span>${l.steps.length} step${l.steps.length === 1 ? "" : "s"} →</span></a>`).join("")}</div>`;
}
function renderModel() {
  const [id, n] = location.hash.slice(1).split("/").map(Number);
  const model = models[id - 1];
  window.scrollTo({ top: 0, behavior: "instant" });
  if (!model || !Number.isInteger(n) || n < 0 || n > model.steps.length + 1)
    return catalog();
  const total = model.steps.length,
    done = n === total + 1,
    active = n > 0 && !done;
  const physical = location.search === "?paper";
  if (done && !physical && completedSteps(id).length !== total) {
    location.replace(
      "#" +
        id +
        "/" +
        (1 +
          model.steps.findIndex((_, i) => !completedSteps(id).includes(i + 1))),
    );
    return;
  }
  const step = active ? model.steps[n - 1] : model.steps.at(-1);
  const image = (s) => picture(s, [0, 120, 290, 0][id - 1]);
  const guided = id === 1 || (id === 2 && n <= 4) || (id === 3 && n <= 2);
  root.innerHTML = `<div class="modeBar"><a href="exercises.html">← All exercises</a><a href="exercises.html${physical ? "" : "?paper"}#${id}/${done ? 0 : n}">${physical ? "Fold on screen" : "Use real paper"} ↗</a></div>
 <div class="workspace"><div><div class="sheet"><small>${active ? "AFTER STEP " + n : "FINISHED MODEL"}</small>${image(step)}<small>${active && step[4] ? "Dashed lines show creases" : model.paper}</small></div>
 <div class="track">${model.steps.map((s, i) => `<a href="#${id}/${i + 1}" aria-label="Step ${i + 1} · ${s[0]}" ${n === i + 1 ? 'aria-current="step"' : ""}>${i + 1}</a>`).join("")}</div></div>
 <div>${active ? `<div class="goal">${image(model.steps.at(-1))}Goal · ${model.title}</div>` : ""}
 <small>${active ? "STEP " + n + " OF " + total : "MODEL 0" + id + " · " + total + " STEPS"}</small>
 <h1>${active ? step[0] : done ? "Model complete" : model.title}</h1>
 <p>${active ? (physical ? step[1] : "Follow the dots on the sheet. " + (moves[id - 1][n - 1].length > 1 ? "Complete each move in order." : "Release inside the ring to finish the move.")) : done ? "Try folding the " + model.title.toLowerCase() + " once more from memory. Use the numbered steps to revisit tricky moves." : model.goal}</p>
 ${active ? `<details ${guided ? "open" : ""}><summary>Hint &amp; shape check</summary><p>${step[2]}</p></details>` : done ? "" : `<p><b>${model.skill}</b><br>${physical ? "Use real paper and compare your work with each diagram." : "Drag the dark dot to the ring. Each move shapes the virtual paper. The lab handles turns and matching layers."} ${id === 1 ? "Hints start open." : "Open hints whenever you need them."}</p>`}
 <div class="actions">${n ? `<a href="#${id}/${n - 1}">← Back</a>` : ""}
 <a class="pill" ${n === total ? 'id="finish"' : ""} href="${done ? (id === models.length ? "exercises.html" : "#" + (id + 1) + "/0") : "#" + id + "/" + (n + 1)}">${done ? (id === models.length ? "All exercises" : "Next model") : !n ? "Start folding" : n === total ? "I finished" : "Next step"} →</a></div>
 ${active && id === 4 ? '<p><a href="https://origami.me/crane/" target="_blank" rel="noopener">See crane photos ↗</a></p>' : active && id === 2 ? '<p><a href="https://origami.me/yoshizawa-butterfly/" target="_blank" rel="noopener">See butterfly photos ↗</a></p>' : ""}</div></div>`;
  if (active && !physical) {
    mountFold(id, n, model, step, [0, 120, 290, 0][id - 1]);
  }
  if (physical && n === total)
    document.querySelector("#finish").onclick = () =>
      localStorage.setItem("paper-" + (id - 1), "done");
}
window.addEventListener("hashchange", renderModel);
renderModel();
