const $ = (s) => document.querySelector(s),
  app = $("#app")
const img = (n) => `assets/images/${n}.jpeg`
const zoom = (n, t = "") =>
  `<img src="${img(n)}" alt="${t || n}" data-zoom="${t}" tabindex="0">`
const paper = (t) => `<div class="paper tape">${t}</div>`
const flips = (list, cls) =>
  `<div class="grid">${list.map(([f, b]) => `<button class="${cls}" data-front="${f}" data-back="${b}">${f}</button>`).join("")}</div>`
// One renderer per page
const pages = [
  () =>
    `<div class="center"><h1>A Little World Made for You</h1><p>Happy birthday, [PERSON_NAME].</p><a class="btn" href="#/2">Open your gift</a></div>`,
  () =>
    `<p class="hand reveal" style="font-size:2rem;white-space:pre-line">${C.intro}</p>`,
  () =>
    `<div class="center"><button id="seal" class="env" style="width:260px">Open the letter</button></div><div id="letter" hidden>${paper(C.letter)}</div>`,
  () => `<div class="gallery">${C.photos.map((p) => zoom(p)).join("")}</div>`,
  () =>
    C.moments
      .map(
        ([p, t]) =>
          `<figure class="polaroid tape">${zoom(p, t)}<figcaption class="hand">${t}</figcaption></figure>`,
      )
      .join(""),
  () =>
    `<div class="center"><img id="cover" src="${img(C.songs[cur][3])}" alt="Album art" style="width:260px;aspect-ratio:1;margin:auto;border-radius:50%"><p>Press play below, or pick a song.</p>${C.songs.map((s, i) => `<p><button data-song="${i}">${s[1]} by ${s[2]}</button></p>`).join("")}</div>`,
  () =>
    C.songs
      .map(
        (s, i) =>
          `<div class="track paper"><img src="${img(s[3])}" alt=""><div><b>${s[1]}</b><br>${s[4]}<br><button data-song="${i}">Play this song</button></div></div>`,
      )
      .join(""),
  () => flips(C.thanks, "flip"),
  () =>
    `<p id="count">0 of 15 opened</p>` +
    flips(
      C.reasons.map((r, i) => [i + 1, r]),
      "flip",
    ),
  () =>
    `<div class="line">${C.timeline.map(([d, h, p, t]) => `<article><small>${d}</small><h2>${h}</h2>${zoom(p, t)}<p>${t}</p></article>`).join("")}</div>`,
  () => flips(C.notes, "sticky"),
  () =>
    flips(
      C.open.map(([a, b]) => ["Open when " + a, b]),
      "env",
    ) + "<p>Tap an envelope. Tap again to seal it.</p>",
  () =>
    `<div class="center"><button id="gift" class="big" aria-label="Open the gift">🎁</button><div id="prize" hidden>${paper(C.surprise)}${zoom("birthday-photo")}</div></div>`,
  () =>
    `<div class="center"><div class="cake">${'<i class="candle"></i>'.repeat(5)}</div><p id="msg">Close your eyes, think of something good.</p><button id="wish">Make a wish</button></div>`,
  () =>
    `<div class="center">${paper(C.final)}<p><a class="btn" href="#/1">Start again from the beginning</a></p></div>`,
]
// Music: the audio object lives outside the pages, so it never restarts on navigation
const audio = new Audio()
let cur = 0
audio.volume = 0.7
function load(i, go) {
  cur = (i + C.songs.length) % C.songs.length
  const s = C.songs[cur]
  audio.src = "assets/audio/" + s[0]
  $("#song").textContent = s[1]
  $("#artist").textContent = s[2]
  $("#art").src = img(s[3])
  if ($("#cover")) $("#cover").src = img(s[3])
  if (go) start()
}
function start() {
  audio.play().catch(() => ($("#time").textContent = "Add " + C.songs[cur][0]))
}
const fmt = (t) =>
  `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`
$("#play").onclick = () => (audio.paused ? start() : audio.pause())
$("#back").onclick = () => load(cur - 1, true)
$("#fwd").onclick = () => load(cur + 1, true)
$("#vol").oninput = (e) => (audio.volume = e.target.value)
$("#seek").oninput = (e) => {
  if (audio.duration)
    audio.currentTime = (e.target.value / 100) * audio.duration
}
audio.onplay = audio.onpause = () => {
  $("#play").textContent = audio.paused ? "▶" : "⏸"
  $("#play").ariaLabel = audio.paused ? "Play" : "Pause"
}
audio.ontimeupdate = () => {
  $("#seek").value = (audio.currentTime / audio.duration) * 100 || 0
  $("#time").textContent = fmt(audio.currentTime)
}
audio.onended = () => load(cur + 1, true)
// Router
const page = () =>
  Math.min(Math.max(parseInt(location.hash.slice(2)) || 1, 1), 15) - 1
function render() {
  const n = page()
  app.innerHTML = (n ? `<h1>${titles[n]}</h1>` : "") + pages[n]()
  $("#where").textContent = `${n + 1} of 15: ${titles[n]}`
  $("#bar").style.width = ((n + 1) / 15) * 100 + "%"
  $("#prev").disabled = !n
  $("#next").disabled = n == 14
  $("#menu").hidden = true
  $("#menuBtn").ariaExpanded = false
  scrollTo(0, 0)
  if (window.gsap && !matchMedia("(prefers-reduced-motion:reduce)").matches)
    gsap.from(app.children, { opacity: 0, y: 18, stagger: 0.08, duration: 0.5 })
  const io = new IntersectionObserver((es) =>
    es.forEach((e) => e.isIntersecting && e.target.classList.add("seen")),
  )
  app.querySelectorAll(".line article").forEach((a) => io.observe(a))
}
$("#menu").innerHTML = titles
  .map((t, i) => `<a href="#/${i + 1}">${i + 1}. ${t}</a>`)
  .join("")
$("#menuBtn").onclick = (e) => {
  $("#menu").hidden = !$("#menu").hidden
  e.target.ariaExpanded = !$("#menu").hidden
}
$("#prev").onclick = () => (location.hash = "/" + page())
$("#next").onclick = () => (location.hash = "/" + (page() + 2))
function confetti() {
  for (let i = 0; i < 50; i++) {
    const c = document.createElement("i")
    c.className = "confetti"
    c.style.cssText = `left:${Math.random() * 98}%;background:hsl(${Math.random() * 360} 70% 78%)`
    document.body.append(c)
    c.animate(
      [
        { transform: "none" },
        { transform: `translateY(105vh) rotate(${Math.random() * 720}deg)` },
      ],
      { duration: 1800 + Math.random() * 1800 },
    ).onfinish = () => c.remove()
  }
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("button,[data-zoom]")
  if (!t) return
  if (t.dataset.back) {
    const on = t.classList.toggle("on")
    t.textContent = on ? t.dataset.back : t.dataset.front
    const c = $("#count")
    if (c) {
      t.dataset.seen = 1
      c.textContent =
        app.querySelectorAll("[data-seen]").length + " of 15 opened"
    }
  }
  if (t.dataset.song) load(+t.dataset.song, true)
  if ("zoom" in t.dataset) {
    $("#box img").src = t.src
    $("#box img").alt = t.alt
    $("#box p").textContent = t.dataset.zoom
    $("#box").showModal()
  }
  if (t.id == "seal") {
    t.hidden = true
    $("#letter").hidden = false
  }
  if (t.id == "gift") {
    t.hidden = true
    $("#prize").hidden = false
    confetti()
  }
  if (t.id == "wish") {
    $(".cake").classList.add("out")
    $("#msg").textContent = "Wish sent. I hope it finds you this year."
    t.hidden = true
    confetti()
  }
})
document.addEventListener("keydown", (e) => {
  if (e.key == "Enter" && e.target.dataset.zoom !== undefined) e.target.click()
})
$("#box button").onclick = () => $("#box").close()
addEventListener("hashchange", render)
load(0)
render()
$("#loader").remove()
