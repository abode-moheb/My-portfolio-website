const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = (s) =>
  String(s).split("—")[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const snake = (s) => slug(s).replace(/-/g, "_");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const HOST = DATA.name.split(" ")[0].toLowerCase() + ".dev";
const BAR_CELLS = 20;

function render() {
  document.title = `${DATA.name} — ${DATA.roles[0]}`;
  $$("[data-bind]").forEach((el) => (el.textContent = DATA[el.dataset.bind]));
  $$(".host").forEach((el) => (el.textContent = HOST));

  const [first, ...rest] = DATA.name.split(" ");
  $("#heroName").innerHTML = `${esc(first)}<br>${esc(rest.join(" "))}<span class="blink">_</span>`;
  $("#kicker").innerHTML = `// <b>${esc(DATA.roles[0])}</b><br>// ${esc(DATA.contact.location)}`;
  $("#avatar").src = DATA.avatar;
  $("#cvBtn").href = DATA.cvLink;

  $("#aboutTitle").textContent = DATA.about.title;
  $("#aboutText").innerHTML = DATA.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#aboutInfo").innerHTML = DATA.about.info
    .map((i) => `<li><span class="hk">${esc(i.label.replace(/\s+/g, "-"))}:</span> ${esc(i.value)}</li>`)
    .join("");
  $("#stats").innerHTML = DATA.about.stats
    .map(
      (s) => `
      <div class="metric">
        <span class="metric-key">${esc(snake(s.label))}</span>
        <span class="metric-val" data-count="${s.number}" data-suffix="${esc(s.suffix)}">0</span>
        <span class="metric-label">${esc(s.label)}</span>
      </div>`
    )
    .join("");

  $("#skillsGrid").innerHTML = DATA.skills
    .map(
      (g, gi) => `
      <div class="panel skill-panel reveal" style="transition-delay:${gi * 0.08}s">
        <div class="panel-bar"><b class="m get">GET</b><span>?group=${esc(slug(g.category))}</span><span class="ok">200</span></div>
        <h3>${esc(g.category)}</h3>
        <div class="skill-list">
          ${g.items
            .map(
              (s) => `
            <div class="sk">
              <div class="sk-top"><span>${esc(s.name)}</span><span class="pct" data-pct="${s.level}">0%</span></div>
              <div class="sk-bar" data-level="${s.level}" role="img" aria-label="${esc(s.name)} ${s.level}%">[<span class="fill"></span><span class="empty">${"░".repeat(BAR_CELLS)}</span>]</div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
    )
    .join("");

  $("#projectsGrid").innerHTML = DATA.projects
    .map(
      (p, i) => `
      <article class="panel repo reveal" style="transition-delay:${(i % 2) * 0.08}s">
        <div class="panel-bar"><span class="repo-name">${esc(slug(p.title))}/</span><span class="badge">${esc(p.category)}</span></div>
        <div class="repo-img"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" /></div>
        <div class="repo-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.description)}</p>
          <div class="tags">${p.tags.map((t) => `<span>[${esc(t)}]</span>`).join("")}</div>
          ${p.live || p.code ? `<div class="repo-links">
            ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">live demo ↗</a>` : ""}
            ${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">source ↗</a>` : ""}
          </div>` : ""}
        </div>
      </article>`
    )
    .join("");

  $("#servicesGrid").innerHTML = DATA.services
    .map(
      (s) => `
      <div class="ep">
        <b class="m post">POST</b>
        <div><span class="ep-route">/build/${esc(slug(s.title))}</span><span class="ep-title">${esc(s.title)}</span></div>
        <p>${esc(s.description)}</p>
      </div>`
    )
    .join("");

  const c = DATA.contact;
  $("#contactText").textContent = c.text;
  $("#contactList").innerHTML = `
    <div class="req-line"><b class="m post">POST</b>/api/contact HTTP/1.1</div>
    <div><span class="k">Host:</span> ${esc(HOST)}</div>
    <div><span class="k">To:</span> <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></div>
    <div><span class="k">Phone:</span> <a href="tel:${esc(c.phone.replace(/\s/g, ""))}">${esc(c.phone)}</a></div>
    <div><span class="k">Location:</span> ${esc(c.location)}</div>
    ${c.socials
      .map((s) => `<div><span class="k">Link:</span> <a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name.toLowerCase())} ↗</a></div>`)
      .join("")}`;
}

function heroStack() {
  const names = DATA.skills.flatMap((g) => g.items.map((i) => i.name));
  const pick = (re) => names.find((n) => re.test(n));
  const stack = [pick(/^c#$/i), pick(/asp\.net/i), pick(/sql/i)]
    .filter(Boolean)
    .map((n) => n.replace(/\s+web api$/i, "").split("/")[0].trim());
  return stack.length ? stack : names.slice(0, 3);
}

async function heroTerminal() {
  const cmdEl = $("#cmd"), resp = $("#resp"), cursor = $("#cmdCursor");
  const cmd = `curl -s https://api.${HOST}/v1/me`;
  const str = (v) => `<span class="s">"${esc(v)}"</span>`;
  const kv = (k, v, last) => `  <span class="k">"${k}"</span>: ${v}${last ? "" : ","}`;
  const lines = [
    `<span class="ok">HTTP/1.1 200 OK</span>`,
    `<span class="dim">content-type: application/json</span>`,
    ``,
    `{`,
    kv("name", str(DATA.name)),
    kv("role", `<span class="s">"<span id="roleTyped"></span>"</span>`),
    kv("stack", `[${heroStack().map(str).join(", ")}]`),
    kv("location", str(DATA.contact.location)),
    kv("open_to_work", `<span class="n">true</span>`, true),
    `}`,
  ];
  const addLine = (html) => {
    const d = document.createElement("div");
    d.className = "tl in";
    d.innerHTML = html || " ";
    resp.appendChild(d);
  };

  if (reduceMotion) {
    cmdEl.textContent = cmd;
    cursor.remove();
    lines.forEach(addLine);
    $("#roleTyped").textContent = DATA.roles[0];
    return;
  }

  await sleep(500);
  for (let i = 1; i <= cmd.length; i++) {
    cmdEl.textContent = cmd.slice(0, i);
    await sleep(28 + Math.random() * 40);
  }
  cursor.remove();
  const spin = document.createElement("div");
  spin.className = "tl spin";
  resp.appendChild(spin);
  const frames = "⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏";
  for (let f = 0; f < 12; f++) {
    spin.textContent = frames[f % frames.length] + " fetching…";
    await sleep(60);
  }
  spin.remove();
  for (const l of lines) {
    addLine(l);
    await sleep(70);
  }
  addLine(`<span class="prompt">$</span> <span class="cursor"></span>`);
  typeRoles($("#roleTyped"));
}

function typeRoles(el) {
  let r = 0, i = DATA.roles[0].length, deleting = true;
  el.textContent = DATA.roles[0];
  setTimeout(function tick() {
    const word = DATA.roles[r];
    el.textContent = word.slice(0, i);
    if (!deleting && i < word.length) i++;
    else if (deleting && i > 0) i--;
    else if (!deleting) { deleting = true; return setTimeout(tick, 1800); }
    else { deleting = false; r = (r + 1) % DATA.roles.length; }
    setTimeout(tick, deleting ? 35 : 75);
  }, 2200);
}

function animateCount(el, target, suffix = "", duration = 1400) {
  if (reduceMotion) return (el.textContent = target + suffix);
  const start = performance.now();
  (function step(now) {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

function fillBar(bar) {
  const cells = Math.round((+bar.dataset.level / 100) * BAR_CELLS);
  const fill = $(".fill", bar), empty = $(".empty", bar);
  let k = 0;
  const draw = () => {
    fill.textContent = "█".repeat(k);
    empty.textContent = "░".repeat(BAR_CELLS - k);
  };
  if (reduceMotion) { k = cells; return draw(); }
  const t = setInterval(() => {
    draw();
    if (k++ >= cells) clearInterval(t);
  }, 55);
}

function respond(head) {
  const st = $(".status", head);
  setTimeout(() => {
    st.textContent = `200 OK · ${8 + Math.floor(Math.random() * 30)}ms`;
    st.classList.add("ok");
  }, reduceMotion ? 0 : 450);
}

function observe() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add("visible");
        if (el.classList.contains("sec-head")) respond(el);
        $$(".sk-bar", el).forEach(fillBar);
        $$(".pct", el).forEach((p) => animateCount(p, +p.dataset.pct, "%"));
        $$("[data-count]", el).forEach((n) => animateCount(n, +n.dataset.count, n.dataset.suffix));
        io.unobserve(el);
      });
    },
    { threshold: 0.15 }
  );
  $$(".reveal").forEach((el) => io.observe(el));

  const links = $$(".routes a");
  const navIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting)
          links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("section[id]").forEach((s) => navIO.observe(s));
}

function interactions() {
  const toTop = $("#toTop"), progress = $(".scroll-progress");
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      toTop.classList.toggle("show", y > 600);
      const h = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    },
    { passive: true }
  );
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  const burger = $("#burger"), menu = $("#navLinks");
  const setMenu = (open) => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.textContent = open ? "✕ close" : "☰ routes";
  };
  burger.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenu(!menu.classList.contains("open"));
  });
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) setMenu(false);
  });

  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fName").value, email = $("#fEmail").value, msg = $("#fMsg").value;
    const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
    $("#formNote").textContent = "201 Created · opening your mail app…";
    window.location.href = `mailto:${DATA.contact.email}?subject=${encodeURIComponent("New message from " + name)}&body=${body}`;
    e.target.reset();
  });
}

render();
observe();
interactions();
heroTerminal();
