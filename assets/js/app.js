(function () {
  const STORAGE = "dmnp-seen-v1";
  const SEGMENTS = 8;
  const COLORS = ["#ff5d7a", "#ffd56a", "#5ef0c3", "#7aa7ff", "#ff8dc7", "#cbb6ff", "#ffb14a", "#7dffd0"];

  const moodEl = document.getElementById("mood");
  const runtimeEl = document.getElementById("runtime");
  const ratingEl = document.getElementById("rating");
  const decadeEl = document.getElementById("decade");
  const hideSeenEl = document.getElementById("hide-seen");
  const countEl = document.getElementById("count");
  const wheel = document.getElementById("wheel");
  const labelsEl = document.getElementById("wheel-labels");
  const spinBtn = document.getElementById("spin");
  const resultKicker = document.getElementById("result-kicker");
  const resultTitle = document.getElementById("result-title");
  const resultMeta = document.getElementById("result-meta");
  const resultNote = document.getElementById("result-note");
  const markSeen = document.getElementById("mark-seen");
  const seenWrap = document.getElementById("seen-wrap");
  const seenList = document.getElementById("seen-list");
  const toast = document.getElementById("toast");
  const card = document.getElementById("result-card");

  let films = [];
  let wheelFilms = [];
  let current = null;
  let spinning = false;
  let rotation = 0;

  function loadSeen() {
    try { return JSON.parse(localStorage.getItem(STORAGE) || "[]"); }
    catch (e) { return []; }
  }
  function saveSeen(ids) { localStorage.setItem(STORAGE, JSON.stringify(ids)); }

  function decadeOf(year) { return Math.floor(year / 10) * 10; }

  function matches(f) {
    const mood = moodEl.value;
    const runtime = runtimeEl.value;
    const rating = ratingEl.value;
    const decade = decadeEl.value;
    const hide = hideSeenEl.checked;
    const seen = loadSeen();
    if (hide && seen.indexOf(f.id) !== -1) return false;
    if (mood !== "all" && f.moods.indexOf(mood) === -1) return false;
    if (rating !== "all" && f.rating !== rating) return false;
    if (decade !== "all" && String(decadeOf(f.year)) !== decade) return false;
    if (runtime === "short" && f.runtime >= 90) return false;
    if (runtime === "medium" && (f.runtime < 90 || f.runtime > 110)) return false;
    if (runtime === "long" && f.runtime <= 110) return false;
    return true;
  }

  function filtered() { return films.filter(matches); }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast.t);
    showToast.t = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function fillFilters() {
    const moods = Array.from(new Set(films.flatMap((f) => f.moods))).sort();
    moods.forEach((m) => {
      const o = document.createElement("option");
      o.value = m;
      o.textContent = m.charAt(0).toUpperCase() + m.slice(1);
      moodEl.appendChild(o);
    });
    const decades = Array.from(new Set(films.map((f) => decadeOf(f.year)))).sort();
    decades.forEach((d) => {
      const o = document.createElement("option");
      o.value = String(d);
      o.textContent = d + "s";
      decadeEl.appendChild(o);
    });
  }

  function paintWheel(list) {
    const n = Math.max(1, Math.min(SEGMENTS, list.length || 1));
    wheelFilms = list.slice(0, n);
    const step = 360 / n;
    const stops = wheelFilms.map((_, i) => {
      const color = COLORS[i % COLORS.length];
      return color + " " + (i * step) + "deg " + ((i + 1) * step) + "deg";
    }).join(", ");
    wheel.style.background = "conic-gradient(from -90deg, " + stops + ")";
    labelsEl.innerHTML = "";
    wheelFilms.forEach((f, i) => {
      const span = document.createElement("span");
      span.textContent = f.title;
      const mid = i * step + step / 2;
      const rad = (mid - 90) * Math.PI / 180;
      const r = 33;
      span.style.left = (50 + r * Math.cos(rad)) + "%";
      span.style.top = (50 + r * Math.sin(rad)) + "%";
      span.style.transform = "translate(-50%, -50%)";
      labelsEl.appendChild(span);
    });
  }

  function refreshWheel() {
    const list = shuffle(filtered());
    countEl.textContent = list.length + " film" + (list.length === 1 ? "" : "s") + " match your filters";
    spinBtn.disabled = list.length === 0;
    if (!list.length) {
      paintWheel([{ title: "No matches", id: "", year: 0, runtime: 0, rating: "", moods: [] }]);
      resultKicker.textContent = "No matches";
      resultTitle.textContent = "Try a wider filter";
      resultMeta.innerHTML = "";
      resultNote.textContent = "";
      markSeen.disabled = true;
      return;
    }
    paintWheel(list);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function showFilm(f) {
    current = f;
    resultKicker.textContent = f.studio === "pixar" ? "Pixar" : "Walt Disney Animation / Disney";
    if (f.title === "Mary Poppins") resultKicker.textContent = "Disney live action";
    resultTitle.textContent = f.title;
    resultMeta.innerHTML = "";
    [f.year, f.runtime + " min", f.rating === "NR" ? "Not rated" : f.rating].concat(f.moods).forEach((t) => {
      const s = document.createElement("span");
      s.textContent = t;
      resultMeta.appendChild(s);
    });
    const seen = loadSeen().indexOf(f.id) !== -1;
    markSeen.classList.toggle("hidden", !f.id);
    markSeen.disabled = !f.id;
    markSeen.textContent = seen ? "Remove from seen list" : "Mark as seen";
    resultNote.textContent = seen ? "This one is already on your seen list." : "";
    card.classList.remove("pop");
    void card.offsetWidth;
    card.classList.add("pop");
  }

  function renderSeen() {
    const ids = loadSeen();
    const items = ids.map((id) => films.find((f) => f.id === id)).filter(Boolean);
    seenWrap.hidden = items.length === 0;
    seenList.innerHTML = "";
    items.forEach((f) => {
      const li = document.createElement("li");
      li.innerHTML = "<span>" + f.title + " (" + f.year + ")</span>";
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = "Remove";
      b.dataset.remove = f.id;
      li.appendChild(b);
      seenList.appendChild(li);
    });
  }

  function spin() {
    const list = filtered();
    if (!list.length || spinning) return;
    const winner = list[Math.floor(Math.random() * list.length)];
    // Put the winner on the wheel if it isn't in the visible segments
    let segs = wheelFilms.slice();
    if (!segs.some((f) => f.id === winner.id)) {
      segs[0] = winner;
    }
    // Rebuild wheel so the winner is at a known index
    const idx = segs.findIndex((f) => f.id === winner.id);
    if (idx === -1) segs[0] = winner;
    const useIdx = segs.findIndex((f) => f.id === winner.id);
    paintWheel(segs);
    const n = segs.length;
    const step = 360 / n;
    // Pointer is at top. conic-gradient starts at -90deg (top).
    // Segment i occupies [i*step, (i+1)*step] from the top, clockwise, at rotation 0.
    // After rotating the wheel by `rotation` clockwise, the segment that sits under the
    // pointer is the one whose mid was rotated to 0. We want segment useIdx at the top.
    const mid = useIdx * step + step / 2;
    const extra = 360 * (5 + Math.floor(Math.random() * 3));
    // Rotate so mid ends at 0 (top). Clockwise rotation of `mid` brings mid to the top? 
    // If we rotate the wheel clockwise by X, a point at angle A (from top, clockwise)
    // moves to A+X. To bring mid to top (0), we need mid+X = 0 + 360k, so X = -mid.
    // CSS rotate is clockwise for positive values... actually CSS rotate is clockwise
    // in the visual of the element. A slice at mid goes toward the right as we add rotate.
    // Pointer is at top. We need the mid of the winning slice to land at the top,
    // so we rotate by (360 - mid) plus full turns, because a clockwise rotation moves
    // the slice at `mid` downward to the right, and the slice that was at (360-something)
    // arrives at top. If slice mid is at `mid` clockwise from top, we rotate
    // clockwise by (360 - mid) to bring it to the top.
    const target = extra + (360 - mid);
    spinning = true;
    spinBtn.disabled = true;
    rotation = rotation + (360 - (rotation % 360)) + target;
    wheel.style.transition = "transform 3.6s cubic-bezier(0.12, 0.7, 0.15, 1)";
    labelsEl.style.transition = "transform 3.6s cubic-bezier(0.12, 0.7, 0.15, 1)";
    wheel.style.transform = "rotate(" + rotation + "deg)";
    labelsEl.style.transform = "rotate(" + rotation + "deg)";
    setTimeout(() => {
      spinning = false;
      spinBtn.disabled = filtered().length === 0;
      showFilm(winner);
    }, 3700);
  }

  spinBtn.addEventListener("click", spin);
  ["change"].forEach((ev) => {
    moodEl.addEventListener(ev, refreshWheel);
    runtimeEl.addEventListener(ev, refreshWheel);
    ratingEl.addEventListener(ev, refreshWheel);
    decadeEl.addEventListener(ev, refreshWheel);
    hideSeenEl.addEventListener(ev, refreshWheel);
  });

  markSeen.addEventListener("click", () => {
    if (!current || !current.id) return;
    const ids = loadSeen();
    const i = ids.indexOf(current.id);
    if (i === -1) ids.unshift(current.id);
    else ids.splice(i, 1);
    saveSeen(ids);
    showFilm(current);
    renderSeen();
    if (hideSeenEl.checked) refreshWheel();
    showToast(i === -1 ? "Added to the seen list." : "Removed from the seen list.");
  });

  seenList.addEventListener("click", (e) => {
    const b = e.target.closest("[data-remove]");
    if (!b) return;
    saveSeen(loadSeen().filter((id) => id !== b.getAttribute("data-remove")));
    if (current) showFilm(current);
    renderSeen();
    if (hideSeenEl.checked) refreshWheel();
  });

  fetch("data/films.json")
    .then((r) => {
      if (!r.ok) throw new Error("films " + r.status);
      return r.json();
    })
    .then((data) => {
      films = data.films || [];
      fillFilters();
      refreshWheel();
      renderSeen();
    })
    .catch(() => {
      countEl.textContent = "The film list could not be loaded. Try a local server, or refresh.";
      spinBtn.disabled = true;
    });
})();
