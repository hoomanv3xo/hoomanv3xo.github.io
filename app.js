/* ==========================================================
   APP CODE: builds the page from content.js.
   You normally don't need to edit this file.
   ========================================================== */

var SITE = window.SITE;
if (!SITE) {   /* content.js has a typo (a missing comma, bracket or quote) */
  document.body.style.overflow = "auto";
  document.body.innerHTML = '<p style="padding:24px;font-family:sans-serif">content.js has a typo, so the page could not load. Open the browser console (F12) to see which line.</p>';
  throw new Error("content.js failed to load");
}
var N = SITE.nodes;
var $ = function (id) { return document.getElementById(id); };

/* ---------- Which CSS color each kind of node uses ---------- */
var KIND_COLOR = { me: "--c-me", skill: "--c-skill", done: "--c-done", prog: "--c-prog", contact: "--c-contact" };
/* A node can have links: [{text, url}, ...] (or the older single link / linkText) */
function linksOf(n) { return n.links || (n.link ? [{ text: n.linkText || n.link, url: n.link }] : []); }
function linkHtml(l) { return '<a href="' + l.url + '" target="_blank" rel="noopener">' + l.text + "</a>"; }
var css = function (v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); };

/* ---------- Automatic layout for projects ----------
   Projects are placed in columns of up to PER_COLUMN, in the order listed.
   A node with its own "pos" is left where you put it. */
var PER_COLUMN = 8;
var projects = N.filter(function (n) { return n.kind === "done" || n.kind === "prog"; });
projects.forEach(function (n, i) {
  if (n.pos) return;
  var col = Math.floor(i / PER_COLUMN);
  var inCol = projects.slice(col * PER_COLUMN, (col + 1) * PER_COLUMN).length;
  var row = i % PER_COLUMN;
  var step = inCol > 3 ? 1.1 : 2.2;
  var y = ((inCol - 1) / 2 - row) * step;
  var x = (col === 0 ? -0.3 : 3.2) + (row % 2 ? 0.9 : -0.9);
  if (col > 0) x = 3.2;
  n.pos = [x, y, row % 2 ? -1.4 : 1.4];
  if (col > 0) n.pos[2] = 0;
});
N.forEach(function (n, i) { if (!n.id) n.id = "n" + i; });

/* ---------- Lines between nodes (automatic) ----------
   me -> skills -> every project -> contact */
var byKind = function (k) { return N.filter(function (n) { return n.kind === k; })[0]; };
var me = byKind("me"), skills = byKind("skill"), contact = byKind("contact");
var EDGES = [[me.id, skills.id]];
projects.forEach(function (p) { EDGES.push([skills.id, p.id]); EDGES.push([p.id, contact.id]); });

/* ---------- Header, buttons ---------- */
$("name").textContent = SITE.name;
$("tagline").textContent = SITE.tagline;
$("gh").href = SITE.githubButton;
var RESUMES = [];
if (SITE.resume) RESUMES.push({ label: SITE.resumeLabel || "Resume", url: SITE.resume });
if (SITE.resume2) RESUMES.push({ label: SITE.resume2Label || "Resume 2", url: SITE.resume2 });
var prev = $("gh");
RESUMES.forEach(function (r) {
  var a = document.createElement("a");
  a.textContent = r.label; a.href = r.url; a.target = "_blank"; a.rel = "noopener";
  prev.after(a); prev = a;
});
if (SITE.photo) $("avatar").src = SITE.photo; else $("avatar").style.display = "none";
$("avatar").onerror = function () { this.style.display = "none"; };
$("hint").textContent = SITE.hint || "";

/* ---------- List view content ---------- */
(function buildList() {
  var I = SITE.intro, h = "";
  h += "<h2>" + I.greeting + "</h2><p>" + I.summary + "</p>";
  I.sections.forEach(function (s) {
    h += "<h3>" + s.title + "</h3><ul>" + s.items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>";
  });
  h += "<h3>More</h3><p>" + I.more.map(function (m) {
    return m.url ? '<a href="' + m.url + '" target="_blank" rel="noopener">' + m.label + "</a>" : m.label;
  }).join(" · ") + "</p>";
  h += "<h3>Contact me</h3><p>" + I.email + "</p><p class=\"chips\">" + RESUMES.concat(I.buttons).map(function (b) {
    return '<a href="' + b.url + '" target="_blank" rel="noopener">' +
      (b.icon ? '<img src="' + b.icon + '" alt="" onerror="this.remove()">' : "") + b.label + "</a>";
  }).join("") + "</p>";
  $("intro").innerHTML = h;

  $("ul").innerHTML = N.filter(function (n) { return n.kind === "done" || n.kind === "prog"; }).map(function (n) {
    return "<li><b>" + n.title + "</b><span>" + n.tag + "</span><p>" + n.desc + "</p>" +
      (linksOf(n).length ? '<div class="row">' + linksOf(n).map(linkHtml).join("") + "</div>" : "") + "</li>";
  }).join("");
})();

/* ---------- Switching between graphics and list ---------- */
var listOn = false;
function setList(on) {
  listOn = on;
  $("list").classList.toggle("on", on);
  $("view").textContent = on ? "View as 3D" : "View as list";
  document.body.classList.toggle("lv", on);
  $("panel").classList.remove("on");
  var h = on ? "#list" : "#graphics";
  if (location.hash !== h) location.hash = h;
}
$("view").onclick = function () { setList(!listOn); };
$("back").onclick = function () { setList(false); };
addEventListener("hashchange", function () {
  var on = location.hash === "#list";
  if (on !== listOn) setList(on);
});
if (location.hash === "#list") setList(true);

/* ---------- Details panel ---------- */
function show(n) {
  $("pt").textContent = n.title;
  $("pg").textContent = n.tag;
  $("pd").textContent = n.desc;
  $("pl").innerHTML = linksOf(n).map(linkHtml).join("");
  $("panel").classList.add("on");
}
$("close").onclick = function () { $("panel").classList.remove("on"); };

/* ---------- 3D scene ---------- */
try {
  var cv = $("c");
  var R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2));
  var S = new THREE.Scene();
  var cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  var G = new THREE.Group();
  S.add(G);

  function label(text, color) {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 96;
    var x = c.getContext("2d");
    x.font = "600 40px 'Space Grotesk',sans-serif";
    x.textAlign = "center";
    x.fillStyle = color;
    x.fillText(text, 256, 60);
    var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    s.scale.set(2.8, 0.52, 1);
    return s;
  }

  var meshes = [], byId = {}, nodeMats = [], labels = [], lines = [], dots = [];

  N.forEach(function (n) {
    var r = (n.kind === "me" || n.kind === "contact") ? 0.46 : n.kind === "skill" ? 0.4 : 0.3;
    var m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 24), new THREE.MeshBasicMaterial({ color: css(KIND_COLOR[n.kind]) }));
    m.position.set(n.pos[0], n.pos[1], n.pos[2]);
    m.userData = n;
    G.add(m); meshes.push(m); byId[n.id] = m; nodeMats.push([m, n.kind]);
    var lb = label(n.title, css("--ink"));
    lb.position.set(n.pos[0], n.pos[1] - r - 0.4, n.pos[2]);
    G.add(lb); labels.push([lb, n.title]);
  });

  EDGES.forEach(function (e) {
    var a = byId[e[0]].position, b = byId[e[1]].position;
    var mid = a.clone().add(b).multiplyScalar(0.5); mid.y += 0.5;
    var curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    var line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(30)), new THREE.LineBasicMaterial({ color: css("--edge") }));
    G.add(line); lines.push(line);
    for (var i = 0; i < 2; i++) {           /* two moving dots per line */
      var d = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), new THREE.MeshBasicMaterial({ color: css("--c-skill") }));
      d.userData = { curve: curve, offset: i / 2 + Math.random() * 0.2, speed: 0.12 + Math.random() * 0.06 };
      G.add(d); dots.push(d);
    }
  });

  /* moving dots cycle through green, white/ink and red */
  var pal = [new THREE.Color(), new THREE.Color(), new THREE.Color()];
  function setPal() { pal[0].set(css("--neon")); pal[1].set(css("--flick-mid")); pal[2].set(css("--red")); }
  setPal();

  /* re-color when the device switches light/dark */
  function recolor() {
    setPal();
    nodeMats.forEach(function (p) { p[0].material.color.set(css(KIND_COLOR[p[1]])); });
    lines.forEach(function (l) { l.material.color.set(css("--edge")); });
    labels.forEach(function (p) {
      var s = label(p[1], css("--ink"));
      p[0].material.map = s.material.map;
      p[0].material.needsUpdate = true;
    });
  }
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { setTimeout(recolor, 50); });

  function fit() {
    var w = innerWidth, h = innerHeight;
    R.setSize(w, h, false);
    cam.aspect = w / h;
    var f = Math.max(1, (w < 700 ? 1.55 : 0.95) / Math.min(1, w / h * 1.1));
    cam.position.set(0, 1.2, 17 * f);
    cam.lookAt(0, 0, 0);
    cam.updateProjectionMatrix();
  }
  addEventListener("resize", fit);
  fit();

  /* The scene is locked: visitors can click nodes but not rotate it. */
  var spin = -0.35, tilt = 0.12;
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  cv.addEventListener("pointerup", function (e) {
    var ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), cam);
    var hit = ray.intersectObjects(meshes);
    if (hit.length) show(hit[0].object.userData); else $("panel").classList.remove("on");
  });

  function tick(t) {
    requestAnimationFrame(tick);
    if (listOn) return;
    if (!reduceMotion) spin += Math.sin(t / 4000) * 0.0007;   /* slow sway */
    G.rotation.set(tilt, spin, 0);
    dots.forEach(function (d) {
      var u = (d.userData.offset + t / 1000 * d.userData.speed) % 1;
      d.position.copy(d.userData.curve.getPoint(u));
      var s = u * 3, k = Math.floor(s);
      d.material.color.copy(pal[k % 3]).lerp(pal[(k + 1) % 3], s - k);
    });
    R.render(S, cam);
  }
  requestAnimationFrame(tick);

} catch (err) {
  /* If 3D can't load, fall back to the list view */
  setList(true);
  $("view").style.display = "none";
}
