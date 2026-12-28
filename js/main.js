// main.js

;(() => {
  const $ = (s, e = document) => e.querySelector(s),
    $$ = (s, e = document) => [...e.querySelectorAll(s)]
  const P = (f, cap = "", cls = "") =>
    `<figure class="photo ${cls}"><img loading="lazy" src="assets/images/${f}.jpeg" data-name="${f}.jpeg" alt="${cap || "Photo of " + C.name}">${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`
  const map = (a, f) => a.map(f).join(""),
    H = (t) => `<h2>${t}</h2>`
  const reveal = (label, text, cls = "") =>
    `<button class="reveal ${cls}" aria-expanded="false"><b>${label}</b><span>${text}</span></button>`
  const pages = [
    [
      "The beginning",
      `<div class="center"><p class="hand">for ${C.name}</p><h1>A Little World Made for You</h1><p>${C.welcome}</p><button class="btn" data-go="1">Open your little surprise</button></div>`,
    ],
    [
      "A special day",
      `<div class="split"><div><h1>${C.date}</h1><p>${C.special}</p></div>${P("special", "", "arch")}</div>`,
    ],
    [
      "Twenty two",
      `<div class="center"><div class="huge">22</div><p class="hand">a new chapter starts here</p></div>`,
    ],
    [
      "A little introduction",
      `<div class="split">${P("portrait", "", "tilt")}<div>${H("Meet " + C.name)}<p>${C.intro}</p>${map(C.details, (d) => `<p class="hand">✎ ${d}</p>`)}</div></div>`,
    ],
    [
      "Photo memories",
      H("Photo memories") +
        `<div class="grid2">${map(C.captions, (c, i) => P("memory-" + (i + 1), c, "polaroid"))}</div>`,
    ],
    [
      "Little things",
      H("Little things") +
        `<div class="notes">${map(C.little, (t) => `<p class="note">${t}</p>`)}</div>`,
    ],
    [
      "Things I appreciate",
      H("Things I appreciate") +
        `<div class="grid2">${map(C.thanks, (t, i) => reveal("Card " + (i + 1), t, "flip"))}</div>`,
    ],
    [
      "Timeline",
      H("Along the way") +
        `<ol class="line">${map(C.timeline, ([y, t, d], i) => `<li><b>${y}</b><h3>${t}</h3><p>${d}</p>${P("timeline-" + (i + 1))}</li>`)}</ol>`,
    ],
    [
      "Playlist",
      H("Your playlist") +
        map(
          C.songs,
          ([t, a, n, u], i) =>
            `<div class="song">${P("album-" + (i + 1))}<div><h3>${t}</h3><p>${a}</p><p class="hand">${n}</p><a href="${u}" target="_blank" rel="noopener">Listen</a></div></div>`,
        ),
    ],
    [
      "Random memories",
      H("Bits and pieces") +
        `<div class="collage">${map([1, 2, 3, 4, 5], (i) => P("collage-" + i, "", "tape"))}</div>`,
    ],
    [
      "Reasons",
      H("Why you deserve good things") +
        map(
          C.reasons,
          ([t, d]) => `<details><summary>${t}</summary><p>${d}</p></details>`,
        ),
    ],
    [
      "Open when",
      H("Open when…") +
        map(Object.entries(C.letters), ([k, v]) =>
          reveal("✉ Open when " + k, v, "envelope"),
        ),
    ],
    ["A little quiz", H("A little quiz") + `<div id="quiz"></div>`],
    [
      "This or that",
      H("This or that") +
        map(
          C.choices,
          (p) =>
            `<div class="pair">${map(p, (o) => `<button aria-pressed="false">${o}</button>`)}</div>`,
        ) +
        `<p id="fb" class="hand" aria-live="polite"></p><button class="btn" id="again">Play again</button>`,
    ],
    [
      "Photo booth",
      H("Photo booth") +
        `<div class="strip">${map([1, 2, 3, 4], (i) => P("booth-" + i, ["ready?", "smile", "silly one", "last one"][i - 1]))}</div>`,
    ],
    [
      "Wishes",
      H("What I wish for you") +
        `<ul class="wishes">${map(C.wishes, (w) => `<li>${w}</li>`)}</ul>` +
        P("wish", "", "round"),
    ],
    [
      "Next chapter",
      P("chapter", "", "wide") +
        H("Your next chapter") +
        map(C.chapter, (t) => `<h3>${t}</h3>`),
    ],
    [
      "A letter for you",
      `<article class="paper"><p>${C.letter}</p><p class="hand sign">${C.sign}</p></article>`,
    ],
    [
      "Little surprises",
      H("Tap around") +
        `<div class="sky">${map(Object.entries(C.surprises), ([k, v]) => reveal(k, v, "star"))}</div>`,
    ],
    [
      "Birthday wishes",
      `<div class="center">${H(C.birthday)}<button class="btn" id="candle">🕯️ Make a wish, then tap</button></div>`,
    ],
    [
      "One last memory",
      P("last-memory", "", "cinema") + `<p class="hand">${C.memory}</p>`,
    ],
    [
      "The final page",
      `<div class="center"><h1>Happy 22nd Birthday, ${C.name}</h1><div class="strip">${P("final-1")}${P("final-2")}</div><p>${C.closing}</p><button class="btn" id="replay">Replay from the start</button></div>`,
    ],
  ]
  $("#app").innerHTML = map(
    pages,
    ([t, h], i) =>
      `<section id="page-${i + 1}" class="p${i + 1}" aria-label="${t}"><div class="wrap">${h}</div></section>`,
  )
  const ph = (n) =>
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="100%" height="100%" fill="#eadcf0"/><text x="200" y="250" text-anchor="middle" fill="#5d4a66" font-size="22">Add ${n}</text></svg>`,
    )
  $$("img[data-name]").forEach((i) => {
    i.onerror = () => {
      i.onerror = null
      i.src = ph(i.dataset.name)
    }
    i.src = i.getAttribute("src")
  })
  let cur = 0,
    shots = [],
    n = 0
  const secs = $$("section"),
    go = (i) =>
      secs[Math.max(0, Math.min(21, i))].scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
          ? "auto"
          : "smooth",
      })
  const set = (i) => {
    cur = i
    $("#count").textContent = `${String(i + 1).padStart(2, "0")} / 22`
    $("#bar").style.width = ((i + 1) / 22) * 100 + "%"
    $("#prev").disabled = !i
    $("#next").disabled = i === 21
  }
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          set(secs.indexOf(e.target))
          e.target.classList.add("seen")
        }
      }),
    { rootMargin: "-50% 0px -50% 0px" },
  )
  secs.forEach((s) => io.observe(s))
  set(0)
  $("#menu ol").innerHTML = map(
    pages,
    ([t], i) => `<li><button data-go="${i}">${t}</button></li>`,
  )
  const show = (i) => {
    n = (i + shots.length) % shots.length
    const s = shots[n]
    $("#box img").src = s.src
    $("#box img").alt = s.alt
    $("#box p").textContent = s.closest("figure").textContent
  }
  let x = 0
  $("#box").ontouchstart = (e) => (x = e.touches[0].clientX)
  $("#box").ontouchend = (e) => {
    const d = e.changedTouches[0].clientX - x
    if (Math.abs(d) > 50) show(n + (d < 0 ? 1 : -1))
  }
  $$(".photo img").forEach((i) => {
    i.tabIndex = 0
    i.onkeydown = (e) => {
      if (e.key === "Enter") i.click()
    }
  })
  let q = 0,
    score = 0
  const quiz = () => {
    const t = C.quiz[q]
    $("#quiz").innerHTML = t
      ? `<p>${t.q}</p>${map(t.a, (a, i) => `<button class="ans" data-a="${i}">${a}</button>`)}<p aria-live="polite" id="res"></p>`
      : `<h3>You scored ${score} of ${C.quiz.length}</h3><button class="btn" id="restart">Restart</button>`
  }
  quiz()
  const a = $("#audio")
  a.src = "assets/audio/" + C.music.file
  a.volume = 0.6
  $("#track").textContent = `${C.music.title}, ${C.music.artist}`
  $("#vol").oninput = (e) => (a.volume = e.target.value)
  a.onplay = a.onpause = () => ($("#music").textContent = a.paused ? "♪" : "❚❚")
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button,.photo img")
    if (!b) return
    if (b.matches(".photo img")) {
      shots = $$("img", b.closest("section"))
      show(shots.indexOf(b))
      $("#box").showModal()
    } else if (b.dataset.step) show(n + +b.dataset.step)
    else if ("close" in b.dataset) b.closest("dialog").close()
    else if (b.dataset.go) {
      $("#menu").close()
      go(+b.dataset.go)
    } else if (b.id === "prev") go(cur - 1)
    else if (b.id === "next") go(cur + 1)
    else if (b.id === "top") go(0)
    else if (b.id === "count") $("#menu").showModal()
    else if (b.id === "music")
      a.paused
        ? a.play().catch(() => {
            $("#track").textContent = "Add assets/audio/" + C.music.file
            $("#menu").showModal()
          })
        : a.pause()
    else if (b.matches(".reveal"))
      b.setAttribute(
        "aria-expanded",
        b.getAttribute("aria-expanded") !== "true",
      )
    else if (b.dataset.a) {
      const t = C.quiz[q],
        ok = +b.dataset.a === t.right
      score += ok
      $$(".ans").forEach((x) => (x.disabled = true))
      $("#res").textContent = ok
        ? "Yes, that is it!"
        : "Not quite. It was " + t.a[t.right]
      setTimeout(() => {
        q++
        quiz()
      }, 1400)
    } else if (b.id === "restart") {
      q = score = 0
      quiz()
    } else if (b.closest(".pair")) {
      $$("button", b.parentNode).forEach((x) =>
        x.setAttribute("aria-pressed", x === b),
      )
      $("#fb").textContent = b.textContent + "? Good choice."
    } else if (b.id === "again") {
      $$(".pair button").forEach((x) => x.setAttribute("aria-pressed", false))
      $("#fb").textContent = ""
    } else if (b.id === "candle") {
      b.textContent = "✨ Wish sent"
      confetti()
    } else if (b.id === "replay") {
      history.scrollRestoration = "manual"
      scrollTo(0, 0)
      location.reload()
    }
  })
  function confetti() {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return
    for (let i = 0; i < 40; i++) {
      const c = document.createElement("i")
      c.className = "confetti"
      c.style.cssText = `left:${Math.random() * 100}vw;background:hsl(${Math.random() * 360} 65% 75%);animation-delay:${Math.random()}s`
      document.body.append(c)
      setTimeout(() => c.remove(), 4000)
    }
  }
  new IntersectionObserver(([e], o) => {
    if (e.isIntersecting) {
      confetti()
      o.disconnect()
    }
  }).observe($(".p22 .btn"))
})()
