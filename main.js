(() => {
  "use strict";
  const config = window.DEMO_CONFIG;
  if (!config) return;
  const $ = (id) => document.getElementById(id);
  const el = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const pathFor = (section, example, key, fallback) =>
    "assets/audio/" + section + "/" + example.id + "/" + (example.files?.[key] ?? fallback);

  // The actual recording is never synthesized, guessed, or replaced by another clip.
  // On HTTP(S), a lazy HEAD request prevents showing broken media controls.
  // file:// previews keep playback available; an error displays the missing-file status.
  let observer = null;
  const loadSlot = async (slot) => {
    if (slot.dataset.checked === "true") return;
    slot.dataset.checked = "true";
    const path = slot.dataset.path;
    const audio = slot.querySelector("audio");
    const status = slot.querySelector(".status");
    const hint = slot.querySelector(".file-hint");
    const missing = () => {
      audio.hidden = true;
      status.hidden = false;
      status.textContent = "Audio not available";
      if (hint) hint.hidden = !config.showPathHints;
    };
    const available = () => {
      audio.hidden = false;
      status.hidden = true;
      if (hint) hint.hidden = true;
      audio.preload = "none";
      audio.src = path;
    };
    audio.addEventListener("error", missing);
    if (location.protocol === "file:") {
      available();
      // Keep filenames visible in local setup previews when requested.
      if (hint && config.showPathHints) hint.hidden = false;
      return;
    }
    try {
      const response = await fetch(path, { method: "HEAD" });
      if (response.ok && !response.headers.get("content-type")?.startsWith("text/html")) available();
      else missing();
    } catch (error) {
      // Network constraints may prevent existence checks; native playback can still be tried.
      available();
    }
  };
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          loadSlot(entry.target);
        }
      });
    }, { rootMargin: "200px" });
  }
  function audioSlot(path, label) {
    const slot = el("div", "audio-slot");
    slot.dataset.path = path;
    const audio = el("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.hidden = true;
    audio.setAttribute("aria-label", label);
    const status = el("span", "status", "Audio sample");
    const hint = el("span", "file-hint", path);
    hint.hidden = !config.showPathHints;
    slot.append(audio, status, hint);
    // Observe after insertion in DOM.
    queueMicrotask(() => observer ? observer.observe(slot) : loadSlot(slot));
    return slot;
  }
  function createTable(headers, extraClass = "") {
    const table = el("table", "audio-demo-table " + extraClass);
    const head = el("thead");
    const tr = el("tr");
    headers.forEach((header) => {
      const th = el("th");
      th.scope = "col";
      if (typeof header === "string") th.textContent = header;
      else {
        th.append(el("span", "", header.label));
        th.append(el("small", "", header.subtitle));
      }
      tr.append(th);
    });
    head.append(tr);
    const body = el("tbody");
    table.append(head, body);
    return { table, body };
  }
  function appendAudioCell(row, path, label, title) {
    const td = el("td");
    if (title) td.append(el("div", "", title));
    td.append(audioSlot(path, label));
    row.append(td);
  }
  function rowLabel(row, label) {
    const th = el("th", "", label);
    th.scope = "row";
    row.append(th);
  }
  function zeroShot() {
    const { table, body } = createTable(["Example", "Source speaker", "Target reference", "Fast-VGAN NoReg", "Fast-VGAN Reg"]);
    config.zeroShot.forEach((ex) => {
      const row = el("tr");
      rowLabel(row, ex.label);
      for (const [key, file, label, title] of [
        ["source", "source.wav", "source speech", ex.sourceLabel],
        ["target", "target.wav", "target reference", ex.targetLabel],
        ["noreg", "fvg_noreg.wav", "Fast-VGAN without regularization", null],
        ["reg", "fvg_reg.wav", "Fast-VGAN with regularization", null]
      ]) appendAudioCell(row, pathFor("zero_shot", ex, key, file), ex.label + " — " + label, title);
      body.append(row);
    });
    $("zero-shot-audio").append(table);
    if (!config.showBaselineAudio) {
      $("baseline-audio-section").hidden = true;
      return;
    }
    // Baseline listening examples are independent of the Reg/NoReg comparison above.
    // These are the four actual source/target pairs provided for the baseline demo.
    const baselineExamples = [
  {
    "id": "example_01",
    "label": "LibriTTS 32 (F), u89 → VCTK p261 (F), ref 2",
    "suffix": "LibriTTS_32_F_u89_trgVCTK-speaker-p261-female_2"
  },
  {
    "id": "example_02",
    "label": "LibriTTS 32 (F), u89 → VCTK p254 (M), ref 22",
    "suffix": "LibriTTS_32_F_u89_trgVCTK-speaker-p254-male_22"
  },
  {
    "id": "example_03",
    "label": "LibriTTS 39 (F), u24 → VCTK p238 (F), ref 7",
    "suffix": "LibriTTS_39_F_u24_trgVCTK-speaker-p238-female_7"
  },
  {
    "id": "example_04",
    "label": "LibriTTS 39 (F), u24 → VCTK p251 (M), ref 22",
    "suffix": "LibriTTS_39_F_u24_trgVCTK-speaker-p251-male_22"
  }
];
    const baseline = createTable(["Source → Target", "EZ-VC", "Seed-VC", "GenVC", "kNN-VC", "Fast-VGAN"]);
    baselineExamples.forEach((ex) => {
      const row = el("tr");
      rowLabel(row, ex.label);
      row.firstChild.style.whiteSpace = "normal";
      for (const [prefix, label] of [
        ["ezvc", "EZ-VC"],
        ["seedvc", "Seed-VC"],
        ["genvc", "GenVC"],
        ["knnvc", "kNN-VC"],
        ["fvg", "Fast-VGAN"]
      ]) {
        const path = "assets/audio/baselines/" + ex.id + "/" + prefix + "_src" + ex.suffix + ".wav";
        appendAudioCell(row, path, ex.label + " — " + label);
      }
      baseline.body.append(row);
    });
    $("baseline-audio").append(baseline.table);
  }
  const stepCode = (t) => "t" + t.toFixed(2).replace(".", "p");
  function interpolation(container, section, examples, oneShot = false) {
    examples.forEach((ex) => {
      const article = el("article", "interpolation-example");
      article.append(el("h3", "", ex.label));
      const reference = el("div", "reference-audios");
      [
        ["source", "source.wav", "Source speech"],
        ["speaker_a", "speaker_a.wav", (ex.speakerA || "Speaker A") + (oneShot ? " (~1 s reference)" : " (reference example)")],
        ["speaker_b", "speaker_b.wav", (ex.speakerB || "Speaker B") + (oneShot ? " (~1 s reference)" : " (reference example)")]
      ].forEach(([key, file, label]) => {
        const card = el("div");
        card.append(el("strong", "", label), audioSlot(pathFor(section, ex, key, file), ex.label + " — " + label));
        reference.append(card);
      });
      article.append(reference);
      const headers = ["Model", ...config.steps.map((t) => ({
        label: "t = " + t.toFixed(2),
        subtitle: Math.round((1-t)*100) + "% A / " + Math.round(t*100) + "% B"
      }))];
      const { table, body } = createTable(headers, "interpolation-table");
      for (const [model, label] of [["noreg", "NoReg"], ["reg", "Reg"]]) {
        const row = el("tr");
        rowLabel(row, label);
        config.steps.forEach((t) => {
          const key = model + "/" + stepCode(t);
          appendAudioCell(row, pathFor(section, ex, key, key + ".wav"), ex.label + " — " + label + ", t = " + t.toFixed(2));
        });
        body.append(row);
      }
      const scroll = el("div", "table-scroll");
      scroll.append(table);
      article.append(scroll);
      container.append(article);
    });
  }
  zeroShot();
  interpolation($("interpolation-audio"), "interpolation", config.interpolation, false);
  interpolation($("one-shot-audio"), "one_shot", config.oneShot, true);
  document.querySelectorAll(".setup-only").forEach((node) => node.hidden = !config.showPathHints);

  // Match the fixed desktop contents menu and mobile collapsible menu of the original site.
  const nav = document.querySelector("nav");
  const trigger = document.querySelector(".nav-trigger");
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
    trigger.setAttribute("aria-label", open ? "Close contents" : "Open contents");
  };
  trigger.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  // Stop other recordings when a new one starts (as in a standard demo comparison page).
  document.addEventListener("play", (event) => {
    if (event.target instanceof HTMLAudioElement) {
      document.querySelectorAll("audio").forEach((audio) => {
        if (audio !== event.target) audio.pause();
      });
    }
  }, true);
})();
