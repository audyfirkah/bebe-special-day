const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const el = (tag, cls, html = "") => Object.assign(document.createElement(tag), { className: cls, innerHTML: html });
const audio = $("#audio"), box = $("#box");
// Fill content
$$("[data-name]").forEach(n => n.textContent = DATA.name);
$("#date").textContent = new Date(DATA.date + "T00:00").toLocaleDateString("en", { day: "numeric", month: "long" });
$("#introText").textContent = DATA.intro;
$("#final").textContent = DATA.final;
$("#song").textContent = DATA.songTitle;
audio.src = DATA.music;
// Gallery and lightbox
let current = 0;
function show(i) {
  current = (i + DATA.photos.length) % DATA.photos.length;
  const p = DATA.photos[current];
  box.querySelector("img").src = p.src; box.querySelector("img").alt = p.caption;
  box.querySelector("p").textContent = p.caption;
  if (!box.open) box.showModal();
}
DATA.photos.forEach((p, i) => {
  const b = el("button", "pol rv", `<img src="${p.src}" alt="${p.caption}" loading="lazy"><span class="hand">${p.caption}</span>`);
  b.onclick = () => show(i); $("#gallery").append(b);
});
$$("[data-step]").forEach(b => b.onclick = () => show(current + +b.dataset.step));
$("[data-close]").onclick = () => box.close();
DATA.timeline.forEach(m => $("#timeline").append(el("li", "card rv",
  `<small>${m.date}</small><h3>${m.title}</h3><p>${m.text}</p>${m.photo ? `<img src="${m.photo}" alt="${m.title}" loading="lazy">` : ""}`)));
// Scroll reveal
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), { threshold: .1 });
$$(".rv").forEach(n => io.observe(n));
// Floating decorations (light parallax on scroll)
["💗","⭐","🎈","✨","🌸","💜","⭐","🎀"].forEach((c, i) => {
  const s = el("span", "float", c);
  s.style.cssText = `left:${i % 2 ? 88 - i : 3 + i * 2}%;top:${8 + i * 11}%;font-size:${18 + i * 2}px;animation-delay:-${i}s`;
  $("#sky").append(s);
});
addEventListener("scroll", () => $("#sky").style.transform = `translateY(${-scrollY * .03}px)`, { passive: true });
// Confetti and rising things
function burst(chars, rise) {
  for (let i = 0; i < 32; i++) {
    const s = el("span", "bit", chars[i % chars.length]);
    s.style.left = Math.random() * 92 + "vw"; s.style.top = rise ? "100vh" : "-40px";
    document.body.append(s);
    s.animate([{ transform: "none" }, { transform: `translate(${Math.random() * 80 - 40}px,${rise ? "-120vh" : "110vh"}) rotate(${Math.random() * 500}deg)` }],
      { duration: 2500 + Math.random() * 2000, delay: Math.random() * 600, fill: "backwards" }).onfinish = () => s.remove();
  }
}
const confetti = () => burst(["🎉","💗","⭐","✨","🌸"]);
$("#open").onclick = () => { $("#welcome").classList.add("gone"); document.body.classList.remove("locked"); scrollTo(0, 0); confetti(); };
// Envelope and typing
let typing;
$("#envelope").onclick = function () {
  const open = this.classList.toggle("open"), letter = $("#letter");
  this.setAttribute("aria-expanded", open);
  clearInterval(typing); letter.hidden = !open; letter.textContent = "";
  let i = 0;
  if (open) typing = setInterval(() => { letter.textContent = DATA.letter.slice(0, ++i); if (i >= DATA.letter.length) clearInterval(typing); }, 28);
};
// Gift, cake, wish
$("#gift").onclick = () => { $("#gift").textContent = "💝"; $("#giftText").textContent = "surprise, there's cake!"; $("#party").hidden = false; confetti(); };
$$(".candles button").forEach(c => c.onclick = () => { c.classList.add("out"); if ($$(".out").length === 3) confetti(); });
$("#wishBtn").onclick = () => { $("#wish").textContent = DATA.wish; confetti(); };
$("#balloons").onclick = () => burst(["🎈","💗"], true);
new IntersectionObserver(es => es[0].isIntersecting && confetti(), { threshold: .5 }).observe($("#end"));
// Replay resets every surprise
$("#replay").onclick = () => {
  if ($("#envelope").classList.contains("open")) $("#envelope").click();
  $("#gift").textContent = "🎁"; $("#giftText").textContent = "tap the box"; $("#party").hidden = true; $("#wish").textContent = "";
  $$(".out").forEach(c => c.classList.remove("out"));
  scrollTo(0, 0); $("#welcome").classList.remove("gone"); document.body.classList.add("locked");
};
// Music player (never autoplays)
const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
$("#play").onclick = () => audio.paused ? audio.play().catch(() => $("#song").textContent = "Add your MP3 in assets/music") : audio.pause();
audio.onplay = audio.onpause = () => { $("#play").textContent = audio.paused ? "▶" : "⏸"; $("#play").ariaLabel = audio.paused ? "Play" : "Pause"; $("#player").classList.toggle("playing", !audio.paused); };
audio.ontimeupdate = () => { $("#seek").value = audio.currentTime / audio.duration * 100 || 0; $("#time").textContent = fmt(audio.currentTime); };
$("#seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
$("#restart").onclick = () => audio.currentTime = 0;
$("#mute").onclick = () => { audio.muted = !audio.muted; $("#mute").textContent = audio.muted ? "🔇" : "🔊"; };
window.lucide?.createIcons();
