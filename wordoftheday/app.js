const icons = {
  Today: "M3 5Q7 3 12 6Q17 3 21 5V19Q17 17 12 20Q7 17 3 19ZM12 6V20",
  Calendar: "M3 4H21V9H3ZM5 9V20H19V9M10 13H14",
  Saved: "M5 3H19V21L12 16L5 21Z",
  sound: "M3 9H7L12 4V20L7 15H3ZM16 8Q20 12 16 16M19 5Q26 12 19 19",
  quiz: "M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2ZM4 2V6M2 4H6",
  date: "M3 5H21V21H3ZM3 10H21M8 3V7M16 3V7",
};
function icon(k, f = false) {
  return (
    '<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" fill="' +
    (f ? "currentColor" : "none") +
    '"><path d="' +
    icons[k] +
    '"/></svg>'
  );
}
const main = document.querySelector("main"),
  modal = document.querySelector("dialog"),
  day = 86400000;
function today(at = new Date()) {
  return (
    Date.parse(
      at.toLocaleDateString("sv-SE", { timeZone: "America/Los_Angeles" }) +
        "T00:00:00Z",
    ) / day
  );
}
let now = today(),
  selected = now,
  w,
  bookmarks = JSON.parse(localStorage.getItem("favorites") || "[]");
const launch = Date.UTC(2026, 11, 30) / day;
function calendar(d) {
  document
    .querySelectorAll("#menu button")
    .forEach((b, i) => b.classList.toggle("active", i == 1));
  window.scrollTo(0, 0);
  let dt = new Date(d * day),
    y = dt.getUTCFullYear(),
    m = dt.getUTCMonth(),
    start = Date.UTC(y, m, 1) / day,
    end = Date.UTC(y, m + 1, 1) / day;
  let cells = "<span></span>".repeat(new Date(start * day).getUTCDay());
  for (let x = start; x < end; x++) {
    let available = x >= launch && x <= now && lesson(x);
    cells += available
      ? `<button aria-label="${date(x)}" class="${x === now ? "active" : ""}" onclick="show('Calendar',${x})">${x - start + 1}</button>`
      : `<span>${x - start + 1}</span>`;
  }
  main.innerHTML = `<section class=calendar><div class=row><button aria-label="Previous month" ${start <= launch ? "disabled" : ""} onclick="calendar(${start - 1})">←</button><h3>${dt.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}</h3><button aria-label="Next month" ${end > now ? "disabled" : ""} onclick="calendar(${end})">→</button></div><div class=days>${"Sun Mon Tue Wed Thu Fri Sat"
    .split(" ")
    .map((a) => "<b>" + a + "</b>")
    .join(
      "",
    )}${cells}</div><p>Choose a date to revisit its word. Lessons began December 30, 2026. A new word appears at midnight Pacific time.</p></section>`;
}
const lesson = (d) => words[d - launch],
  date = (d) =>
    new Date(d * day).toLocaleDateString("en-US", {
      timeZone: "UTC",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
function show(page = "Today", d = now) {
  window.scrollTo(0, 0);
  selected = d;
  w = lesson(d);
  icons.Calendar = icons.date;
  menu.innerHTML = ["Today", "Calendar", "Saved"]
    .map(
      (k) =>
        `<button class="${page === k ? "active" : ""}" onclick="show('${k}')">${icon(k)}${k}</button>`,
    )
    .join("");
  if (page == "Calendar" && arguments.length < 2) return calendar(selected);
  if (page == "Saved" && arguments.length < 2) {
    let dates = Array.from(
      { length: Math.min(words.length, Math.max(0, now - launch + 1)) },
      (_, i) => now - i,
    ).filter((x) => bookmarks.includes(lesson(x)?.[0]));
    main.innerHTML =
      "<h2>" +
      (page == "Calendar" ? "Word archive" : "Saved words") +
      "</h2>" +
      (dates
        .map(
          (x) =>
            `<button class=entry onclick="show('${page}',${x})">${lesson(x)[0]}<small>${date(x)} →</small></button>`,
        )
        .join("") || "Use the bookmark on a word to save it here.");
    return;
  }
  if (!w) {
    main.innerHTML =
      '<h2>Today’s lesson is pending</h2><button onclick="location.reload()">Refresh</button>';
    return;
  }
  main.innerHTML = `<section class="hero">
<img class="art" src="land.svg" alt="">
<div class="inner">
<div class="tools"><button class="date" onclick="calendar(selected)">${icon("date")}${date(d)}</button><button class="save" onclick="save()"></button></div>
<h1 style="--letters:${w[0].length}">${w[0]}</h1>
<div class="pron"><button class="sound" aria-label="Hear ${w[0]}" onclick="hear()">${icon("sound")}</button>${w[1]} <i>${w[2]}</i></div>
<p class="definition">${w[3]}</p></div></section>
<div class="row tabs"><nav aria-label="Lesson sections">${["Examples", "Related words", "Literature"].map((v, i) => `<button onclick="tab(${i})">${v}</button>`).join("")}</nav><button class="primary" onclick="quiz()">Take the quiz <span aria-hidden="true">→</span></button></div><section class="content"></section>`;
  save(false);
  tab(0);
}
function save(toggle = true) {
  let b = document.querySelector(".save"),
    on = bookmarks.includes(w[0]);
  if (toggle) {
    bookmarks = on ? bookmarks.filter((x) => x != w[0]) : [...bookmarks, w[0]];
    on = !on;
    localStorage.setItem("favorites", JSON.stringify(bookmarks));
  }
  b.innerHTML = icon("Saved", on);
  b.setAttribute("aria-pressed", on);
  b.title = on ? "Remove from saved" : "Save word";
  b.setAttribute("aria-label", b.title);
}
function hear(word = w[0]) {
  let fail = () => alert("Audio unavailable for " + word + " on this device.");
  if (!window.speechSynthesis) return fail();
  speechSynthesis.cancel();
  let u = new SpeechSynthesisUtterance(word);
  u.lang = "en-US";
  u.rate = 0.8;
  u.onerror = (e) => {
    if (!["interrupted", "canceled"].includes(e.error)) fail();
  };
  speechSynthesis.speak(u);
}
function tab(i) {
  document
    .querySelectorAll(".tabs nav button")
    .forEach((b, j) => b.setAttribute("aria-pressed", j == i));
  const current = document.querySelector(".tabs nav button[aria-pressed=true]");
  const strip = current.parentElement;
  function align() {
    strip.style.setProperty("--left", current.offsetLeft + "px");
    strip.style.setProperty("--width", current.offsetWidth + "px");
  }
  align();
  window.onresize = align;
  let highlight = (t) => t.replace(new RegExp(w[0], "ig"), "<mark>$&</mark>");
  document.querySelector(".content").innerHTML = [
    w
      .slice(5, 7)
      .map(
        (x, j) =>
          `<div class=example><span class=num>0${j + 1}</span><span>${highlight(x)}</span></div>`,
      )
      .join("") +
      "<div class=tip><b>Usage note</b> &nbsp;" +
      highlight(w[4]) +
      "</div>",
    ["Synonyms", "Antonyms"]
      .map(
        (x, j) =>
          "<h3>" +
          x +
          "</h3><div class=chips>" +
          w[7 + j]
            .split(",")
            .map(
              (a) =>
                `<span>${a.trim()}<button aria-label="Hear ${a.trim()}" onclick="hear(this.parentElement.textContent.trim())">${icon("sound")}</button></span>`,
            )
            .join("") +
          "</div>",
      )
      .join(""),
    `<p>“${highlight(w[9])}”</p><div class=tip>${w[11]}, <i>${w[10]}</i> &nbsp; <a href="${w[12]}" target="_blank" rel="noopener">Read the book ↗</a></div>`,
  ][i];
}
function shuffle(a) {
  for (let i = a.length - 1; i; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function quiz() {
  let others = shuffle(words.filter((x) => x[0] != w[0])).slice(0, 2);
  let questions = [
      ["What does “" + w[0] + "” mean?", ...[w, ...others].map((x) => x[3])],
      ["Which situation best illustrates “" + w[0] + "”?", ...w.slice(13, 16)],
      [
        "Which word means the opposite of “" + w[0] + "”?",
        w[8].split(",")[0],
        ...w[7].split(",").slice(0, 2),
      ],
    ],
    score = 0;
  function step(n) {
    modal.scrollTop = 0;
    modal.innerHTML =
      "<div class=row><span class=label>" +
      w[0] +
      " · " +
      (n == 3 ? "Results" : n + 1 + " of 3") +
      '</span><button aria-label="Close" onclick="modal.close()">✕</button></div>';
    modal.innerHTML += `<progress aria-label="Quiz progress" value="${n}" max="3"></progress>`;
    if (n == 3) {
      modal.innerHTML +=
        "<h2>" +
        score +
        " out of 3</h2><p>" +
        w[4] +
        '</p><button class=primary onclick="modal.close()">Back to lesson</button><button onclick="quiz()">Try again</button>';
      return;
    }
    let [q, ...a] = questions[n];
    modal.innerHTML +=
      "<h3>" +
      q +
      "</h3>" +
      shuffle(
        a.map((v, j) => `<button class=choice data-id="${j}">${v}</button>`),
      ).join("") +
      "<p aria-live=polite></p>";
    let buttons = modal.querySelectorAll(".choice");
    buttons.forEach(
      (b) =>
        (b.onclick = () => {
          buttons.forEach((x) => {
            x.disabled = true;
            if (x.dataset.id == 0) x.classList.add("good");
          });
          let ok = b.dataset.id == 0;
          if (ok) score++;
          else b.classList.add("bad");
          modal.querySelector("p").textContent =
            (ok ? "Correct! " : "The answer is “" + a[0] + "”. ") +
            (n == 1 ? w[4] : w[5]);
          let next = document.createElement("button");
          next.className = "primary";
          next.textContent = n == 2 ? "See results" : "Next question →";
          next.onclick = () => step(n + 1);
          modal.append(next);
          next.focus();
        }),
    );
  }
  step(0);
  if (!modal.open) modal.showModal();
}
const feed = ["localhost", "127.0.0.1"].includes(location.hostname)
  ? "lessons.json"
  : "https://raw.githubusercontent.com/ramandeeptrehan/WordOfTheDay/main/lessons.json";
function fromFeed(item, index) {
  const {
    date,
    word,
    pronunciation,
    partOfSpeech,
    definition,
    usage,
    examples,
    synonyms,
    antonyms,
    literature: l,
    quiz: q,
  } = item;
  if (
    date !== new Date((launch + index) * day).toISOString().slice(0, 10) ||
    !/^[a-z-]+$/.test(word) ||
    !/^https:\/\//.test(l.url) ||
    examples.length !== 2 ||
    q.distractors.length !== 2 ||
    synonyms.length < 2 ||
    !antonyms.length
  )
    throw Error("Invalid lesson");
  return [
    word,
    pronunciation,
    partOfSpeech,
    definition,
    usage,
    ...examples,
    synonyms.join(", "),
    antonyms.join(", "),
    l.excerpt,
    l.title,
    l.author,
    l.url,
    q.correctScenario,
    ...q.distractors,
  ].map((s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  );
}
async function sync() {
  try {
    const res = await fetch(feed, {
      cache: "no-cache",
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) throw Error("Feed unavailable");
    const rows = (await res.json()).slice(0, now - launch + 1).map(fromFeed);
    const changed =
      JSON.stringify(lesson(selected)) !==
      JSON.stringify(rows[selected - launch]);
    rows.forEach((row, i) => (words[i] = row));
    if (
      changed &&
      lesson(selected) &&
      !modal.open &&
      main.querySelector(".hero, h2") &&
      !main.querySelector(".entry") &&
      document.querySelector("#menu .active")?.textContent.trim() === "Today"
    )
      show();
    if (rows.length <= now - launch) setTimeout(sync, 60000);
  } catch {
    setTimeout(sync, 60000);
  }
}
show();
sync();
setInterval(() => {
  if (today() != now && !modal.open) {
    location.reload();
  }
}, 1000);
