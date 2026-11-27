/* =====================================================================
   HOW TO EDIT THIS PORTFOLIO  (everything you need is in the 3 blocks below)

   1) CONFIG    -> your name, intro text, profile photo, links
   2) PROJECTS  -> your projects (picture, team, features, technologies)
   3) CERTS     -> your certificates (picture, title, date, OJT details)

   Look for the  <<< CHANGE  marks. Pictures live in the "images" folder.
   ===================================================================== */
const CONFIG = {
    name: "Althea M. Gillego",
    brand: "Teya",
    roles: ["Frontend Developer", "UI/UX Designer", "UI Tinkerer"],
    lead: "Turning thoughtful designs into clean, responsive, and user-friendly websites.",
    heroTags: ["HTML", "CSS", "JavaScript", "Figma"],
    about: "I am a 4th-year Computer Science student (BSCS 4-2) focusing on frontend development and UI/UX design. I enjoy turning ideas into easy-to-use, good-looking websites that solve everyday problems. Outside of school, I spend my free time reading Wattpad stories, watching TikTok videos, and dancing. I love bringing fresh ideas to every project while combining my creativity and love for design.",
    years: 3,
    profile: "Asset/profile.png",   // <<< CHANGE: put your photo in /images and write its name here, e.g. "images/me.jpg"
    cv: "",                      // put a link to your CV file here, e.g. "cv.pdf"
    contactEmail: "gillegoalthea0@gmail.com",
    socials: {
        github: { label: "Github", handle: "@your-github", url: "https://github.com/gillegoalthea0-crypto", tag: "gh", color: "#e3d3ff" },
        linkedin: { label: "LinkedIn", handle: "Let's connect", url: "https://linkedin.com/in/leamariegozarin", tag: "in", color: "#bfe0ff" },
        instagram: { label: "Instagram", handle: "@your_instagram", url: "https://www.instagram.com/axxbey?jplx=em04amgxNDc4YzE0&utm_source=qr", tag: "ig", color: "#ffb3d1" },
        youtube: { label: "Videos", handle: "@your-channel", url: "https://youtube.com/", tag: "yt", color: "#ffc9b8" }
    }
};

const PROJECTS = [
    {
        id: "gms", title: "GMS",
        image: "Asset/gmspic.png", shape: "wide",
        short: "A user-friendly Learning Management System that helps students organize and manage their school work in one place.",
        desc: "GMS lets students track tasks, visualize their schedule, manage study time and monitor their progress, all in one intuitive platform built for student success.",
        team: [                                                   // <<< CHANGE the names
            { role: "Frontend Developer", name: "Althea Gillego" },
            { role: "Backend Developer", name: "Glesheele Mae Hagosojos" },
            { role: "UI/UX Designer", name: "Alllowenna Clair " },
            { role: "QA Tester", name: "Lorraine Correa" },
            { role: "Project Manager", name: "Jezelle Gabion" }
        ],
        features: [
            ["Grades", "Record and view your grades for every subject in one place."],
            ["GPA Calculator", "Automatically compute your average and see where you stand."],
            ["Subjects", "Organize your subjects, units, and teachers with ease."],
            ["Progress", "Track how your grades improve each quarter or semester."],
            ["Report Card", "View and print your grade summary anytime."],
            ["Alerts", "Get notified when a grade is posted or falls below your target."],
            ["Goals", "Set a target grade and see what you need to reach it."],
            ["Attendance", "Keep track of your present, absent, and late records."],
        ],
    }
]

/* ---------------------------------------------------------------------
   CERTIFICATES
   - image  : certificate picture in the "images" folder
   - ojt    : ONLY the OJT certificate has this. It makes the bullet points.
   --------------------------------------------------------------------- */
const CERTS = [
    { title: "Introduction to HTML", issuer: "Sololearn", image: "Asset/project 2.jpg" },
    { title: "Introduction to SQL", issuer: "Sololearn", image: "Asset/project 1.jpg" },

    {
        title: "On-the-Job Training (OJT)", issuer: "Sorsogon State University", date: "24 July 2026",
        image: "Asset/project.jpg",

        ojt: {                                                    // <<< CHANGE the bullet points
            instructor: "Teresita D. Corral, Registrar II",
            company: "Sorsogon State University, CBM Registrar Office",
            duties: "Assisted students during enrollment, checked and organized enrollment forms, encoded student information, and maintained student records.",
            experience: "I gained experience in communicating and interacting with clients, assisting students with enrollment, and handling inquiries in the Registrar's Office."
        }
    }
]

/* ============================ helpers ============================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ic = (n) => `<svg class="i"><use href="#i-${n}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
document.documentElement.classList.add("js");

function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 3200);
}

/* Project picture. A blurred copy fills the background so wide AND phone screenshots both fit nicely. */
function thumb(p) {
    const src = esc(p.image);
    return `<div class="shot"><img class="bg" src="${src}" alt="" aria-hidden="true"><img class="fg" src="${src}" alt="${esc(p.title)} preview"></div>`;
}

/* ============================ fill static content ============================ */
document.title = CONFIG.name.split(" ").slice(0, 2).join(" ") + " Portfolio";
$("#heroLead").textContent = CONFIG.lead;
$("#heroTags").innerHTML = CONFIG.heroTags.map(t => `<span class="tag">${esc(t)}</span>`).join("");
$("#heroSocials").innerHTML = ["github", "linkedin", "instagram"].map(k => { const s = CONFIG.socials[k]; return `<a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${esc(s.label)}">${s.tag}</a>`; }).join("");
$("#aboutName").textContent = CONFIG.name;
$("#profileImg").src = CONFIG.profile;
$("#aboutText").textContent = CONFIG.about;
$("#footName").textContent = CONFIG.name; $("#yr").textContent = new Date().getFullYear();
$("#logo").innerHTML = `<span>${esc(CONFIG.brand)}</span> &hearts;`;
const cv = $("#cvBtn");
if (CONFIG.cv) { cv.href = CONFIG.cv; cv.target = "_blank"; } else cv.addEventListener("click", e => { e.preventDefault(); toast("Add your CV file to CONFIG.cv to enable this button."); });

$("#stats").innerHTML = [
    ["code", PROJECTS.length, "Total Projects", "Innovative web solutions crafted"],
    ["award", CERTS.length, "Certificates", "Professional skills validated"],
    ["globe", CONFIG.years, "Years of Experience", "Continuous learning journey"]
].map(([i, n, t, d], k) => `<div class="stat rv" style="--d:${k * 100}ms"><div class="top"><span class="ic">${ic(i)}</span><span class="n" data-count="${n}">0</span></div><div class="t">${t}</div><div class="d">${d}</div></div>`).join("");

const S = CONFIG.socials;
const chip = (s, cls) => `<a class="${cls}" href="${esc(s.url)}" target="_blank" rel="noopener"><span class="ic" style="--c:${s.color}">${s.tag}</span><span><b>${esc(s.label)}</b><small>${esc(s.handle)}</small></span></a>`;
$("#connect").innerHTML = `<h4>Connect With Me</h4>${chip(S.linkedin, "big")}<div class="two">${chip(S.instagram, "sm")}${chip(S.youtube, "sm")}${chip(S.github, "sm")}</div>`;

/* ============================ portfolio tabs ============================ */
function projectCard(p, i) {
    return `<article class="card rv" style="--d:${(i % 3) * 90}ms" data-open="${p.id}" tabindex="0" role="button" aria-label="Open ${esc(p.title)}">
    <div class="thumb">${thumb(p)}</div><h3>${esc(p.title)}</h3><p>${esc(p.short)}</p>
    <div class="foot"><a class="demo" href="${esc(p.live)}" target="_blank" rel="noopener" data-stop>Live Demo ${ic("ext")}</a><a href="#project-${p.id}" data-detail="${p.id}">Details ${ic("arrow")}</a></div></article>`;
}
function certCard(c, i) {
    const o = c.ojt;
    const bullets = o ? `<ul class="ojt">
        <li><b>Instructor</b><span>${esc(o.instructor)}</span></li>
        <li><b>Company</b><span>${esc(o.company)}</span></li>
        <li><b>What I did</b><span>${esc(o.duties)}</span></li>
        <li><b>My experience</b><span>${esc(o.experience)}</span></li></ul>` : "";
    return `<article class="card cert rv${o ? " cert-ojt" : ""}" style="--d:${(i % 3) * 90}ms" data-zoom="${i}" tabindex="0" role="button" aria-label="View ${esc(c.title)} certificate">
    <div class="cert-img"><img src="${esc(c.image)}" alt="${esc(c.title)} certificate" loading="lazy"></div>
    <div class="cert-info"><h3>${esc(c.title)}</h3><p class="cmeta">${esc(c.issuer)} &middot; ${esc(c.date)}</p>${bullets}</div></article>`;
}
const PANELS = [
    () => `<div class="grid3 projects">${PROJECTS.map(projectCard).join("")}</div>`,   /* <<< "projects" added = centered */
    () => `<div class="certs">${CERTS.map(certCard).join("")}</div>`
];
function setTab(n) {
    $$("#tabs button").forEach((b, i) => { b.classList.toggle("on", i === n); b.setAttribute("aria-selected", i === n); });
    $("#pill").style.transform = `translateX(${n * 100}%)`;
    const p = $("#panel"); p.style.animation = "none"; p.offsetHeight; p.style.animation = "";
    p.innerHTML = PANELS[n]();
    bindCards(p); observe(p);
    try { sessionStorage.setItem("tab", n); } catch (e) { }
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button[data-tab]"); if (b) setTab(+b.dataset.tab); });

function bindCards(root) {
    $$(".card", root).forEach(c => {
        c.addEventListener("pointermove", e => {
            if (e.pointerType === "touch") return;
            const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            c.style.setProperty("--mx", x * 100 + "%"); c.style.setProperty("--my", y * 100 + "%");
            if (!RM) { c.style.setProperty("--ry", (x - .5) * 8 + "deg"); c.style.setProperty("--rx", (.5 - y) * 6 + "deg"); }
        });
        c.addEventListener("pointerleave", () => { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
        if (c.dataset.zoom) {
            c.addEventListener("click", () => openZoom(+c.dataset.zoom));
            c.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target === c) { e.preventDefault(); openZoom(+c.dataset.zoom); } });
            return;
        }
        if (!c.dataset.open) return;
        c.addEventListener("click", e => { if (e.target.closest("[data-stop],[data-detail]")) return; openChooser(c.dataset.open); });
        c.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target === c) { e.preventDefault(); openChooser(c.dataset.open); } });
    });
    $$("[data-detail]", root).forEach(a => a.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); location.hash = "project-" + a.dataset.detail; }));
}

/* ============================ certificate zoom ============================ */
function openZoom(i) { const c = CERTS[i]; $("#zoomImg").src = c.image; $("#zoomImg").alt = c.title + " certificate"; $("#zoom").classList.add("open"); }
function closeZoom() { $("#zoom").classList.remove("open"); }
$("#zoom").addEventListener("click", closeZoom);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeZoom(); });

/* ============================ chooser ============================ */
let lastFocus = null, chosen = null;
function openChooser(id) {
    chosen = PROJECTS.find(p => p.id === id); if (!chosen) return;
    lastFocus = document.activeElement;
    $("#mThumb").innerHTML = thumb(chosen); $("#mTitle").textContent = chosen.title; $("#mDemo").href = chosen.live;
    $("#modal").classList.add("open"); $("#mDetail").focus();
}
function closeChooser() { $("#modal").classList.remove("open"); if (lastFocus) lastFocus.focus(); }
$("#mClose").addEventListener("click", closeChooser);
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeChooser(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeChooser(); });
$("#mDemo").addEventListener("click", () => setTimeout(closeChooser, 50));
$("#mDetail").addEventListener("click", () => { const id = chosen.id; $("#modal").classList.remove("open"); location.hash = "project-" + id; });

/* ============================ detail view + routing ============================ */
function renderDetail(p) {
    const idx = PROJECTS.indexOf(p);
    $("#detailBody").innerHTML = `
    <div class="crumbs"><button class="btn" id="backBtn">${ic("back")} Back</button><span>Projects</span><span>›</span><b>${esc(p.title)}</b></div>
    <div class="d-grid">
      <div>
        <h1 class="d-title grad">${esc(p.title)}</h1><span class="ul"></span>
        <p class="d-desc">${esc(p.desc)}</p>
        <div class="d-stats">
          <div class="d-stat"><span class="ic">${ic("code")}</span><div><b>${p.tech.length}</b><small>Total Technologies</small></div></div>
          <div class="d-stat"><span class="ic">${ic("layers")}</span><div><b>${p.features.length}</b><small>Main Features</small></div></div>
        </div>
        <div class="d-actions"><a class="btn primary" href="${esc(p.live)}" target="_blank" rel="noopener">${ic("ext")} Live Demo</a><a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">${ic("code")} Github</a></div>
        <div class="d-sub">${ic("code")} Technologies Used</div>
        <div class="chips">${p.tech.map((t, i) => `<span style="--i:${i}">${esc(t)}</span>`).join("")}</div>
        <div class="d-sub team-h">${ic("user")} Project Team</div>
        <ul class="team">${p.team.map(m => `<li><b>${esc(m.role)}</b><span>${esc(m.name)}</span></li>`).join("")}</ul>
      </div>
      <div>
        <div class="d-shot"><div class="thumb${p.shape === "tall" ? " is-tall" : ""}">${thumb(p)}</div></div>
        <div class="feat"><div class="d-sub">${ic("star")} Key Features</div><ul>${p.features.map(([t, d], i) => `<li style="--i:${i}"><span><b>${esc(t)}</b> ${esc(d)}</span></li>`).join("")}</ul></div>
      </div>
    </div>
    <div class="more"><span>Project ${idx + 1} of ${PROJECTS.length}</span></div>`;
    $("#backBtn").addEventListener("click", () => { pendingGo = "portfolio"; location.hash = ""; });
    document.title = p.title + " | " + CONFIG.name.split(" ").slice(0, 2).join(" ");
}
let pendingGo = null;
function route() {
    const h = location.hash.slice(1), p = h.startsWith("project-") && PROJECTS.find(x => "project-" + x.id === h);
    if (p) {
        renderDetail(p); $("#main").hidden = true; $("#detail").hidden = false;
        const d = $("#detail"); d.style.animation = "none"; d.offsetHeight; d.style.animation = "";
        window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    } else {
        const was = $("#main").hidden;
        $("#detail").hidden = true; $("#main").hidden = false;
        document.title = CONFIG.name.split(" ").slice(0, 2).join(" ") + " Portfolio";
        if (was) { requestAnimationFrame(() => { observe(document); if (pendingGo) scrollToId(pendingGo); pendingGo = null; }); }
    }
    onScroll();
}
window.addEventListener("hashchange", route);
function scrollToId(id) { const el = $("#" + id); if (!el) return; window.scrollTo({ top: id === "home" ? 0 : el.getBoundingClientRect().top + scrollY - 56, behavior: RM ? "auto" : "smooth" }); }
document.addEventListener("click", e => {
    const a = e.target.closest("[data-go]"); if (!a) return; e.preventDefault();
    if (!$("#detail").hidden) { pendingGo = a.dataset.go; location.hash = ""; } else scrollToId(a.dataset.go);
});

/* ============================ scroll effects ============================ */
const orbs = $$("#bg .orb"), gridEl = $(".grid"), bar = $("#progress"), nav = $("#nav");
let vel = 0, lastY = scrollY, ticking = false;
function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
        ticking = false;
        const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight), pr = Math.min(1, y / max);
        bar.style.transform = `scaleX(${pr})`; nav.classList.toggle("stuck", y > 10);
        if (!RM) {
            orbs[0].style.transform = `translate3d(${pr * 24}vw, ${y * .18}px, 0) scale(${1 + pr * .3})`;
            orbs[1].style.transform = `translate3d(${-pr * 30}vw, ${y * -.1 + pr * 40}vh, 0) scale(${1 + pr * .2})`;
            orbs[2].style.transform = `translate3d(${-pr * 36}vw, ${-pr * 60}vh, 0) scale(${1.1 - pr * .2})`;
            gridEl.style.transform = `translate3d(0, ${-(y * .25) % 64}px, 0)`;
        }
        vel += Math.abs(y - lastY); lastY = y;
        if (!$("#main").hidden) {
            let cur = "home";
            ["home", "about", "portfolio", "contact"].forEach(id => { if ($("#" + id).getBoundingClientRect().top < innerHeight * .4) cur = id; });
            $$("nav.links a").forEach(a => a.classList.toggle("on", a.dataset.go === cur));
        } else $$("nav.links a").forEach(a => a.classList.remove("on"));
    });
}
addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll);

const glow = $("#glow");
addEventListener("pointermove", e => { if (e.pointerType === "touch" || RM) return; glow.style.opacity = 1; glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });

/* Floating hearts: they drift up, and drift faster while you scroll. */
(function hearts() {
    const cv = $("#stars"), cx = cv.getContext("2d"); let w, h, pts = [];
    const COLORS = ["255,143,184", "255,179,209", "227,211,255", "255,214,102"];
    const size = () => {
        const d = Math.min(devicePixelRatio || 1, 2); w = cv.width = innerWidth * d; h = cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); w /= d; h /= d;
        pts = Array.from({ length: Math.round(Math.min(26, innerWidth / 40)) }, () => ({ x: Math.random() * w, y: Math.random() * h, z: .5 + Math.random() * .9, p: Math.random() * 6, c: COLORS[Math.random() * COLORS.length | 0] }));
    };
    const heart = (x, y, s) => {
        cx.beginPath(); cx.moveTo(x, y + s * .3);
        cx.bezierCurveTo(x, y, x - s * .5, y, x - s * .5, y + s * .3);
        cx.bezierCurveTo(x - s * .5, y + s * .6, x, y + s * .8, x, y + s);
        cx.bezierCurveTo(x, y + s * .8, x + s * .5, y + s * .6, x + s * .5, y + s * .3);
        cx.bezierCurveTo(x + s * .5, y, x, y, x, y + s * .3); cx.fill();
    };
    size(); addEventListener("resize", size);
    function frame(t) {
        cx.clearRect(0, 0, w, h);
        const boost = Math.min(vel, 36); vel *= .86;
        for (const s of pts) {
            s.y -= (.22 + boost * .06) * s.z; s.x += Math.sin(t / 1800 + s.p) * .35;
            if (s.y < -24) { s.y = h + 24; s.x = Math.random() * w; }
            cx.fillStyle = `rgba(${s.c},${.35 + .25 * Math.abs(Math.sin(t / 1100 + s.p))})`;
            heart(s.x, s.y, 8 + s.z * 12);
        }
        requestAnimationFrame(frame);
    }
    if (RM) { frame(0); } else requestAnimationFrame(frame);
})();

/* reveal on scroll + count-up */
const io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in"); io.unobserve(en.target);
    $$("[data-count]", en.target).forEach(countUp);
}), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
function observe(root) { $$(".rv:not(.in)", root).forEach(el => io.observe(el)); }
function countUp(el) {
    const to = +el.dataset.count; if (RM) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1300;
    (function step(t) { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
}

/* typewriter */
(function typer() {
    const el = $("#typed"); let r = 0, c = 0, del = false;
    if (RM) { el.textContent = CONFIG.roles[0]; return; }
    (function tick() {
        const word = CONFIG.roles[r];
        c += del ? -1 : 1; el.textContent = word.slice(0, c);
        let wait = del ? 28 : 65;
        if (!del && c === word.length) { del = true; wait = 1500; }
        else if (del && c === 0) { del = false; r = (r + 1) % CONFIG.roles.length; wait = 350; }
        setTimeout(tick, wait);
    })();
})();

/* ============================ contact form ============================ */
$("#msgForm").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#mName").value.trim(), m = $("#mEmail").value.trim(), t = $("#mText").value.trim(), er = $("#mErr");
    if (!n || !t) { er.textContent = "Please add your name and a message."; return; }
    if (!/^\S+@\S+\.\S+$/.test(m)) { er.textContent = "Please enter a valid email address."; return; }
    er.textContent = "";
    /* Wire this to a form service (Formspree, EmailJS, your API). Until then, nothing leaves the page. */
    toast("Form checked. Connect it to an email service to receive messages.");
});

/* ============================ comments ============================ */
const KEY = "portfolio-comments-v1";
let comments = [], photo = "";
try { comments = JSON.parse(localStorage.getItem(KEY) || "null") || []; } catch (e) { }
if (!comments.length) comments = [{ name: "Visitor", text: "Nice portfolio! Love the animations.", photo: "", t: Date.now() - 36e5 }];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(comments)); return true; } catch (e) { return false; } };
function ago(t) { const s = Math.max(1, (Date.now() - t) / 1000 | 0); if (s < 60) return "just now"; if (s < 3600) return (s / 60 | 0) + "m ago"; if (s < 86400) return (s / 3600 | 0) + "h ago"; return (s / 86400 | 0) + "d ago"; }
function renderComments() {
    $("#cCount").textContent = `(${comments.length})`;
    const list = $("#clist"); list.innerHTML = "";
    comments.slice().sort((a, b) => b.t - a.t).forEach(c => {
        const d = document.createElement("div"); d.className = "cm";
        const av = document.createElement("div"); av.className = "av";
        if (c.photo) { const im = document.createElement("img"); im.src = c.photo; im.alt = ""; av.appendChild(im); } else av.textContent = c.name.trim().charAt(0).toUpperCase() || "?";
        const bd = document.createElement("div"); bd.className = "bd";
        const hd = document.createElement("div"); hd.className = "hd";
        const b = document.createElement("b"); b.textContent = c.name;
        const tm = document.createElement("time"); tm.textContent = ago(c.t);
        const p = document.createElement("p"); p.textContent = c.text;
        hd.append(b, tm); bd.append(hd, p); d.append(av, bd); list.appendChild(d);
    });
}
$("#cPhoto").addEventListener("change", e => {
    const f = e.target.files[0], er = $("#cErr"); photo = ""; $("#fileBox").classList.remove("has");
    $("#fileLbl").textContent = "Choose Profile Photo"; $("#fileHint").textContent = "Max file size: 5MB";
    if (!f) return;
    if (!f.type.startsWith("image/")) { er.textContent = "Please choose an image file."; e.target.value = ""; return; }
    if (f.size > 5 * 1024 * 1024) { er.textContent = "That image is over 5MB. Choose a smaller one."; e.target.value = ""; return; }
    er.textContent = "";
    const url = URL.createObjectURL(f), img = new Image();
    img.onload = () => {
        const s = 96, c = document.createElement("canvas"); c.width = c.height = s; const x = c.getContext("2d");
        const m = Math.min(img.width, img.height); x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, s, s);
        photo = c.toDataURL("image/jpeg", .82); URL.revokeObjectURL(url);
        $("#fileBox").classList.add("has"); $("#fileLbl").textContent = f.name.length > 26 ? f.name.slice(0, 23) + "..." : f.name; $("#fileHint").textContent = "Photo ready";
    };
    img.onerror = () => { er.textContent = "That image could not be read."; };
    img.src = url;
});
$("#cForm").addEventListener("submit", e => {
    e.preventDefault();
    const n = $("#cName").value.trim(), t = $("#cText").value.trim(), er = $("#cErr");
    if (!n || !t) { er.textContent = "Name and message are required."; return; }
    er.textContent = "";
    comments.push({ name: n, text: t, photo, t: Date.now() });
    if (!save()) toast("Posted, but this browser could not save it for later.");
    else toast("Comment posted.");
    photo = ""; e.target.reset(); $("#fileBox").classList.remove("has"); $("#fileLbl").textContent = "Choose Profile Photo"; $("#fileHint").textContent = "Max file size: 5MB";
    renderComments();
});

/* ============================ boot ============================ */
let startTab = 0; try { startTab = +sessionStorage.getItem("tab") || 0; } catch (e) { }
setTab(startTab); renderComments(); observe(document); route(); onScroll();
setInterval(() => { if (!document.hidden) renderComments(); }, 60000);