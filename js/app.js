// SPDX-License-Identifier: AGPL-3.0-or-later
// The page: draws the model of js/model.js as a map, takes single bricks apart, shows how far an open cloud is covered,
// and explains whatever is selected. The address keeps what is shown: #<view>/<brick>@<quarter>.
(() => {
  "use strict";
  const { bricks, slabs, projects } = STACK;
  const stage = document.getElementById("stage");
  const panel = document.getElementById("panel");
  const search = document.getElementById("search");
  const range = document.getElementById("quarter");
  const narrow = matchMedia("(max-width: 1000px)");
  const KINDS = { project: "project", concept: "concept", protocol: "protocol", format: "format", mechanism: "mechanism", algorithm: "algorithm", engine: "technology" };
  const STATES = { built: "built", partial: "being built", planned: "planned", open: "free software", none: "open question" };
  const now = { view: "map", brick: null, at: 0 };

  // ---- small helpers
  function h(tag, attrs, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    node.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
    return node;
  }
  function svg(tag, attrs) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  }
  const quarter = () => STACK.road.quarters[now.at];
  const labelOf = (id) => STACK.road.quarters[STACK.index(id)].label;

  // ---- the address
  const address = (o) => {
    const s = { ...now, ...o };
    const q = s.at ? `@${STACK.road.quarters[s.at].id}` : "";
    return `#${s.view}${s.brick ? `/${s.brick}` : ""}${q}`;
  };
  function go(o, replace) {
    const to = address(o);
    if (to === location.hash) return;
    history[replace ? "replaceState" : "pushState"](null, "", to);
    read();
  }
  function read() {
    const m = /^#(map|apart|cloud)?(?:\/([a-z0-9-]+))?(?:@([0-9-]+))?$/.exec(decodeURIComponent(location.hash)) || [];
    const before = { ...now };
    now.view = m[1] || "map";
    now.brick = bricks.has(m[2]) ? m[2] : null;
    now.at = Math.max(0, STACK.index(m[3]));
    if (now.view === "apart" && !now.brick) now.brick = "mail";
    draw(before);
  }

  // ---- bricks
  function brickButton(id, extra = "") {
    const b = bricks.get(id);
    const state = b.kind === "project" ? "built" : STACK.stateOf(b, now.at);
    return h("button", {
      type: "button", class: `brick ${b.kind} ${state} ${extra}`, "data-id": id,
      "aria-label": `${b.name}, ${KINDS[b.kind]}${state === "built" ? "" : `, ${STATES[state]}`}`,
    }, b.name);
  }
  const groupsOf = (groups) => groups.map((g) => h("div", { class: "group" },
    g.title && h("h4", {}, g.title),
    h("div", { class: "bricks" }, g.bricks.map((b) => brickButton(b.id)))));

  // ---- view: the map
  const projectTitle = (p) => h("button", { type: "button", class: "brick project title", "data-id": p.id },
    h("img", { src: `assets/projects/${p.id}.png`, alt: "", width: 30, height: 30 }),
    h("span", {}, h("b", {}, p.name), h("small", {}, p.claim)));
  function projectBlock(p) {
    return h("section", { class: `block ${p.id}`, "aria-label": p.name },
      projectTitle(p),
      p.id === "kernoid"
        ? h("div", { class: "areas" }, slabs.kernoid.map((a) => h("div", { class: "area" }, groupsOf(a.groups))))
        : groupsOf(p.groups));
  }
  function wideSlab(id, title, text) {
    return h("section", { class: `block wide ${id}`, "aria-label": title },
      h("div", { class: "slabhead" }, h("h2", {}, title), h("p", {}, text)),
      h("div", { class: "areas" }, slabs[id].map((a) => h("div", { class: "area" }, h("h3", {}, a.title), groupsOf(a.groups)))));
  }
  function drawMap() {
    const by = Object.fromEntries(projects.map((p) => [p.id, p]));
    const map = h("div", { class: "map" },
      h("section", { class: "block adopters", "aria-label": "first adopter" }, h("h4", {}, "first adopter"), projects.filter((p) => p.adopter).map((p) => projectTitle(p))),
      ["uflosc", "omaflake", "plektaro", "aktujo", "spezado"].map((id) => projectBlock(by[id])),
      h("div", { class: "beside" }, projectBlock(by.birdokulo), projectBlock(by.verkodo)),
      ["kernoid", "librotenado"].map((id) => projectBlock(by[id])),
      wideSlab("framework", "framework", "How every program here is built: one core in Rust, everything else around it."),
      wideSlab("foundation", "foundation", "What the internet agrees on, and the systems of others underneath. All projects stand on it."));
    stage.replaceChildren(map);
    map.append(svg("svg", { class: "lines", "aria-hidden": "true" }));
  }

  // ---- lighting up: what the brick is built from (amber), what is built on it (steel)
  function light(id) {
    const root = stage.querySelector(".map, .apart");
    if (!root) return;
    const lines = root.querySelector(".lines");
    const inMap = now.view === "map";
    if (inMap) lines.replaceChildren();
    root.classList.toggle("lit", !!id);
    const all = root.querySelectorAll(".brick");
    if (!id) {
      all.forEach((n) => n.classList.remove("self", "part", "deep", "user", "far"));
      root.querySelectorAll("path").forEach((p) => p.classList.remove("on", "up"));
      return;
    }
    const parts = new Set(STACK.parts(id, now.at));
    const deep = STACK.below(id, now.at);
    const users = new Set(STACK.users(id, now.at));
    const far = STACK.above(id, now.at);
    all.forEach((n) => {
      const x = n.dataset.id;
      n.classList.toggle("self", x === id);
      n.classList.toggle("part", parts.has(x));
      n.classList.toggle("deep", deep.has(x) && !parts.has(x));
      n.classList.toggle("user", users.has(x));
      n.classList.toggle("far", far.has(x) && !users.has(x));
    });
    if (!inMap) {
      root.querySelectorAll("path").forEach((p) => {
        const { from, to } = p.dataset;
        p.classList.toggle("on", (from === id || deep.has(from)) && deep.has(to));
        p.classList.toggle("up", (to === id || far.has(to)) && far.has(from));
      });
      return;
    }
    if (narrow.matches) return;
    const box = root.getBoundingClientRect();
    lines.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    const place = (x) => {
      const n = root.querySelector(`.brick[data-id="${x}"]`);
      const r = n.getBoundingClientRect();
      return { x: r.left - box.left + r.width / 2, top: r.top - box.top, bottom: r.bottom - box.top };
    };
    const me = place(id);
    const wire = (other, cls) => {
      const o = place(other);
      const down = o.top >= me.bottom;
      const up = o.bottom <= me.top;
      const y1 = down ? me.bottom : up ? me.top : me.bottom;
      const y2 = down ? o.top : o.bottom;
      const mid = down || up ? (down ? y1 + 7 : y1 - 7) : Math.max(y1, y2) + 6;
      lines.append(svg("path", { d: `M${me.x} ${y1}V${mid}H${o.x}V${y2}`, class: cls }));
    };
    // what stands in the same box, or a project's tie to the framework, is plain to see without a wire
    const boxOf = (x) => root.querySelector(`.brick[data-id="${x}"]`).closest(".area, .block");
    const plain = (user, part) => boxOf(user).contains(boxOf(part)) || (bricks.get(user).kind === "project" && bricks.get(part).have);
    users.forEach((u) => plain(u, id) || wire(u, "up"));
    parts.forEach((p) => plain(id, p) || wire(p, "on"));
    STACK.plans(id, now.at).forEach(([p]) => wire(p, "later"));
  }

  // ---- view: take apart – rows of parts, each row below what it carries
  function drawApart() {
    const root = now.brick;
    const at = now.at;
    const inside = new Set([root, ...STACK.below(root, at)]);
    const depth = new Map();
    const measure = (id, d) => {
      if ((depth.get(id) ?? -1) >= d) return;
      depth.set(id, d);
      STACK.parts(id, at).forEach((p) => measure(p, d + 1));
    };
    measure(root, 0);
    // an edge that is also a longer way down would only add clutter
    const edges = [];
    for (const from of inside) {
      const parts = STACK.parts(from, at);
      for (const to of parts) if (!parts.some((p) => p !== to && STACK.below(p, at).has(to))) edges.push([from, to]);
    }
    const rows = [];
    for (const id of inside) (rows[depth.get(id)] ||= []).push(id);
    // each row in the order of what it hangs on
    const spot = new Map([[root, 0.5]]);
    rows.slice(1).forEach((row) => {
      const want = new Map(row.map((id) => {
        const from = edges.filter((e) => e[1] === id).map((e) => spot.get(e[0]));
        return [id, from.reduce((a, b) => a + b, 0) / from.length];
      }));
      row.sort((a, b) => want.get(a) - want.get(b));
      row.forEach((id, i) => spot.set(id, (i + 0.5) / row.length));
    });
    const picker = h("select", { "aria-label": "Take apart", onchange: (e) => go({ brick: e.target.value }) },
      [["Concepts", (b) => b.kind === "concept"], ["Projects", (b) => b.kind === "project"], ["Everything else", (b) => !["concept", "project"].includes(b.kind)]]
        .map(([title, test]) => h("optgroup", { label: title }, [...bricks.values()].filter(test)
          .map((b) => h("option", { value: b.id, selected: b.id === root }, b.name)))));
    const view = h("div", { class: "apart" },
      h("div", { class: "aparthead" }, h("label", {}, h("span", {}, "take apart "), picker),
        h("p", {}, inside.size > 1 ? `${inside.size - 1} parts. Each row stands on the ones below it.` : "Nothing below: this is one of the smallest parts.")),
      h("div", { class: "rows" }, rows.map((row) => h("div", { class: "row" }, row.map((id) => brickButton(id, id === root ? "root" : ""))))));
    const lines = svg("svg", { class: "lines", "aria-hidden": "true" });
    view.append(lines);
    stage.replaceChildren(view);
    const box = view.getBoundingClientRect();
    lines.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    const rect = new Map([...view.querySelectorAll(".brick")].map((n) => {
      const r = n.getBoundingClientRect();
      return [n.dataset.id, { x: r.left - box.left + r.width / 2, top: r.top - box.top, bottom: r.bottom - box.top }];
    }));
    for (const [from, to] of edges) {
      const a = rect.get(from), b = rect.get(to);
      const p = svg("path", { d: `M${a.x} ${a.bottom}L${b.x} ${b.top}` });
      p.dataset.from = from; p.dataset.to = to;
      lines.append(p);
    }
  }

  // ---- view: open cloud
  function drawCloud() {
    const tally = { built: 0, partial: 0, planned: 0, open: 0, none: 0 };
    const areas = STACK.cloudAreas.map((a) => h("section", { class: "need-area" }, h("h3", {}, a.area),
      a.needs.map((n) => {
        const state = STACK.needState(n, now.at);
        tally[state]++;
        const others = (!n.until || state !== "built") && n.with || [];
        return h("div", { class: `need ${state}` },
          h("div", { class: "needhead" }, h("h4", {}, n.need), h("span", { class: `state ${state}` }, STATES[state])),
          n.note && h("p", {}, n.note),
          n.until && state !== "built" && h("p", {}, `until then: ${n.until}`),
          (n.by.length > 0 || others.length > 0) && h("div", { class: "bricks" }, n.by.map((id) => brickButton(id)),
            others.map(([name, url]) => h("a", { class: "outside", href: url, rel: "noopener", target: "_blank" }, `${name} ↗`))));
      })));
    stage.replaceChildren(h("div", { class: "cloud" },
      h("div", { class: "slabhead" }, h("h2", {}, "an open cloud for organisations"),
        h("p", {}, `What a European organisation needs to run on free software alone, and who covers it in ${quarter().label}: `,
          `${tally.built} built, ${tally.partial} being built, ${tally.planned} planned by us; ${tally.open} by free software of others${tally.none ? `, ${tally.none} still an open question` : ""}. `,
          "We take on everything ourselves by the end of 2027, except chat, video meetings, the office editor and an AI assistant; the independent audit follows in 2028. What others make is named only if all of it is free; only Jitsi is connected to kernoid so far. The quarters are a proposal.")),
      h("div", { class: "needs" }, areas)));
  }

  // ---- the explanation beside it
  const chips = (ids) => h("div", { class: "bricks" }, ids.map((id) => brickButton(id)));
  const link = (label, url) => h("a", { href: url, rel: "noopener", target: "_blank" }, label);
  const KPR = { 1: "data-and-event-model", 2: "mail-data-model", 3: "accounts-logins-services", 4: "calendars-and-contacts", 5: "files", 6: "end-to-end-encryption", 8: "suite-and-building-blocks", 12: "streams", 13: "signed-events", 15: "evidence", 16: "access", 17: "search", 18: "jobs", 19: "notifications", 20: "privacy", 21: "limits", 22: "digital-credentials", 23: "federation-and-provisioning", 24: "administration-configuration-modules", 25: "stores-and-modes" };
  // new names of crates, on crates.io only as an empty placeholder until the next release (26 December 2026): named, not linked
  const PENDING = { kpr: [], crates: ["kernoid-core", "aktujo-service", "omaflake-client", "omaflake-vm"] };
  const FIPS = { "180-4": "180-4/upd1/final", "186-5": "186-5/final", 197: "197/final", 202: "202/final", 203: "203/final", 204: "204/final" };
  function spec(s) {
    if (Array.isArray(s)) return link(s[0], s[1]);
    if (s.startsWith("RFC ")) return link(s, `https://www.rfc-editor.org/rfc/rfc${s.slice(4)}`);
    if (s.startsWith("FIPS ")) return link(s, `https://csrc.nist.gov/pubs/fips/${FIPS[s.slice(5)]}`);
    return link(s, `https://datatracker.ietf.org/doc/${s}/`);
  }
  const section = (title, ...content) => h("section", {}, h("h3", {}, title), ...content);

  function explain(id, asked) {
    const b = bricks.get(id);
    const isProject = b.kind === "project";
    const state = isProject ? null : STACK.stateOf(b, now.at);
    const parts = STACK.parts(id, now.at);
    const users = STACK.users(id, now.at);
    const inside = users.filter((u) => bricks.get(u).kind !== "project");
    const usedBy = isProject ? [] : projects.filter((p) => STACK.below(p.id, now.at).has(id)).map((p) => p.id);
    const later = isProject ? STACK.plans(id, now.at) : projects.flatMap((p) => STACK.plans(p.id, now.at)
      .filter(([what]) => !usedBy.includes(p.id) && (what === id || STACK.below(what, now.at).has(id))).slice(0, 1).map(([, when]) => [p.id, when]));
    const due = !isProject && b.state && STACK.road.done[id];
    panel.replaceChildren(h("article", {},
      h("div", { class: "kicker" }, h("span", {}, isProject ? b.status : `${KINDS[b.kind]} · ${b.place}`),
        h("button", { type: "button", class: "close", "aria-label": "Close", onclick: () => go({ brick: null, view: now.view === "apart" ? "map" : now.view }) }, "×")),
      h("h2", {}, b.name),
      state && state !== "built" && h("p", { class: `state ${state}` }, STATES[state]),
      h("p", { class: "lead" }, b.text),
      b.how && h("p", { class: "how" }, now.at && (b.state || isProject) ? `As of ${STACK.road.quarters[0].label}: ` : null, b.how),
      due && now.at < STACK.index(due[0]) && section("still to do", h("p", {}, `${due[1][0].toUpperCase()}${due[1].slice(1)}.`), h("p", { class: "due" }, `proposed for ${labelOf(due[0])}`)),
      due && now.at >= STACK.index(due[0]) && section("in this plan", h("p", {}, `Done by ${labelOf(due[0])}, if the proposal holds. Today it is ${STATES[STACK.stateOf(b, 0)]}.`)),
      parts.length > 0 && section("built from", chips(parts)),
      inside.length > 0 && section("used in", chips(inside)),
      b.have && section("in the projects today", h("dl", { class: "have" }, projects.map((p) => [h("dt", {}, p.name),
        h("dd", { class: b.have[p.id] || "no" }, b.have[p.id] ? STATES[b.have[p.id]] : "–")]))),
      !b.have && usedBy.length > 0 && section("projects that use it", chips(usedBy)),
      later.length > 0 && section(isProject ? "moves onto later" : "later also in", h("ul", { class: "later" }, later.map(([x, when]) => h("li", {}, brickButton(x), h("span", {}, labelOf(when)))))),
      (b.specs || []).length > 0 && section("standard", h("ul", { class: "refs" }, b.specs.map((s) => h("li", {}, spec(s))))),
      ((b.kpr || []).length > 0 || b.links || b.repo) && section("our documents", h("ul", { class: "refs" },
        (b.kpr || []).map((n) => { const no = String(n).padStart(4, "0"); return h("li", {}, PENDING.kpr.includes(n) ? `KPR ${no} (not public yet)` : link(`KPR ${no}`, `https://github.com/kernoid/kernoid/blob/main/kpr/${no}-${KPR[n]}.md`)); }),
        (b.links || []).map((l) => h("li", {}, link(...l))),
        b.repo && [h("li", {}, link(b.url.replace(/^https:\/\/|\/$/g, ""), b.url)), h("li", {}, link("source", b.repo))])),
      (b.crates || []).length > 0 && section("crates", h("ul", { class: "refs" }, b.crates.map((c) => h("li", {}, PENDING.crates.includes(c) ? `${c} (not published yet)` : link(c, `https://crates.io/crates/${c}`))))),
      parts.length > 0 && now.view !== "apart" && h("button", { type: "button", class: "action", onclick: () => go({ view: "apart", brick: id }) }, `take ${b.name} apart`),
      now.view === "apart" && h("button", { type: "button", class: "action", onclick: () => go({ view: "map" }) }, "show on the map")));
    // on a phone the explanation covers the lower half – not before someone asks for it
    panel.classList.toggle("open", !(now.view === "apart" && id === now.brick && !asked));
  }

  function introduce() {
    const q = quarter();
    const items = [...bricks.values()].filter((b) => b.state && STACK.road.done[b.id][0] === q.id);
    const moves = STACK.road.moves.filter(([, , when]) => when === q.id);
    panel.replaceChildren(h("article", {},
      h("div", { class: "kicker" }, h("span", {}, q.label)),
      h("h2", {}, q.title), h("p", { class: "lead" }, q.text),
      now.at === 0 ? [
        h("p", { class: "how" }, "kernoid is the core. aktujo, plektaro and uflosc stand on it; spezado will. librotenado, birdokulo, verkodo and omaflake stand beside it, on the same foundation. notenwart, on top, is no brick but is meant to be the first program built with them."),
        section("how to read it",
          h("ul", { class: "legend" },
            h("li", {}, h("i", { class: "key self" }), "the brick you point at or click"),
            h("li", {}, h("i", { class: "key part" }), "what it is built from"),
            h("li", {}, h("i", { class: "key user" }), "what is built on it"),
            h("li", {}, h("i", { class: "key partial" }), "being built"),
            h("li", {}, h("i", { class: "key planned" }), "planned")),
          h("p", { class: "note" }, "Move the slider above to see the plan quarter by quarter.")),
        section("good places to begin", chips(["mail", "identity", "spaces", "oidc", "tls", "rules"])),
      ] : [
        items.length > 0 && section("done by the end of it", h("ul", { class: "todo" }, items.map((b) => h("li", {}, brickButton(b.id), h("span", {}, STACK.road.done[b.id][1]))))),
        moves.length > 0 && section("projects that move", h("ul", { class: "later" }, moves.map(([who, what]) => h("li", {}, brickButton(who), h("span", {}, "onto"), brickButton(what))))),
        now.at === 5 && section("what is left then", h("p", {}, "An independent security audit, stable releases, tax advisers' reviews, and organisations that use it every day.")),
        h("p", { class: "note" }, "The quarters are a proposal, not a promise."),
      ]));
    panel.classList.remove("open");
  }

  // ---- time
  function drawTime() {
    range.value = now.at;
    range.setAttribute("aria-valuetext", `${quarter().label}, ${quarter().title}`);
    range.style.setProperty("--done", `${(now.at / 5) * 100}%`);
    document.querySelectorAll("#stops button").forEach((b, i) => {
      b.classList.toggle("past", i <= now.at);
      b.setAttribute("aria-pressed", i === now.at);
    });
    const all = [...bricks.values()].filter((b) => b.kind !== "project");
    const n = all.filter((b) => STACK.stateOf(b, now.at) === "built").length;
    document.getElementById("count").replaceChildren(h("b", {}, String(n)), ` of ${all.length} bricks in place`);
  }

  // ---- putting it together
  function draw(before = {}) {
    const again = before.view !== now.view || before.at !== now.at || !stage.querySelector(".map, .apart, .cloud") || (now.view === "apart" && before.brick !== now.brick);
    if (again) ({ map: drawMap, apart: drawApart, cloud: drawCloud })[now.view]();
    document.querySelectorAll(".views button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === now.view));
    drawTime();
    if (now.brick) explain(now.brick); else introduce();
    panel.scrollTop = 0;
    light(now.view === "map" ? now.brick : null);
    if (now.view === "map" && now.brick && before.brick !== now.brick) bringIntoView(now.brick);
    if (search.value) filter();
  }

  function bringIntoView(id) {
    const r = stage.querySelector(`.brick[data-id="${id}"]`).getBoundingClientRect();
    const floor = narrow.matches ? innerHeight * 0.44 : innerHeight;
    if (r.top < 130 || r.bottom > floor - 10) scrollBy({ top: r.top - (130 + floor) / 2 });
  }

  function filter() {
    const q = search.value.trim().toLowerCase();
    const root = stage.firstElementChild;
    root.classList.toggle("searching", !!q);
    let first = null;
    root.querySelectorAll(".brick").forEach((n) => {
      const b = bricks.get(n.dataset.id);
      const text = [b.name, b.text, b.how, b.id, ...(b.specs || []).flat(), ...(b.crates || [])].join(" ").toLowerCase();
      const hit = !!q && text.includes(q);
      n.classList.toggle("hit", hit);
      if (hit && (!first || (b.name.toLowerCase().startsWith(q) && !bricks.get(first).name.toLowerCase().startsWith(q)))) first = b.id;
    });
    return first;
  }

  document.getElementById("stops").append(...STACK.road.quarters.map((q, i) =>
    h("button", { type: "button", onclick: () => go({ at: i }) }, h("b", {}, q.label), h("span", {}, q.title))));
  range.addEventListener("input", () => go({ at: Number(range.value) }, true));
  document.querySelectorAll(".views button").forEach((b) => b.addEventListener("click", () => go({ view: b.dataset.view, brick: b.dataset.view === "cloud" ? null : now.brick })));
  document.addEventListener("click", (e) => {
    const n = e.target.closest(".brick");
    if (!n) return;
    const id = n.dataset.id;
    if (now.view === "apart" && stage.contains(n)) return explainInPlace(id);
    go(now.brick === id && stage.contains(n) ? { brick: null } : { brick: id, view: now.view === "cloud" ? "map" : now.view });
  });
  // in the taken-apart view a click explains a part without taking that part apart
  function explainInPlace(id) { explain(id, true); held = id; light(id); }
  let held = null;
  let timer;
  stage.addEventListener("pointerover", (e) => {
    const n = e.target.closest(".brick");
    clearTimeout(timer);
    if (e.pointerType === "touch" || now.view === "cloud") return;
    const rest = now.view === "map" ? now.brick : held;
    timer = setTimeout(() => light(n ? n.dataset.id : rest), n ? 70 : 160);
  });
  stage.addEventListener("pointerleave", () => { clearTimeout(timer); if (now.view !== "cloud") light(now.view === "map" ? now.brick : held); });
  search.addEventListener("input", filter);
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { const id = filter(); if (id) { search.value = ""; filter(); go({ brick: id, view: now.view === "apart" ? "apart" : "map" }); } }
    if (e.key === "Escape") { search.value = ""; filter(); search.blur(); }
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest?.("input, select")) return;
    if (e.key === "/") { e.preventDefault(); search.focus(); }
    if (e.key === "Escape" && now.brick) go({ brick: null, view: now.view === "apart" ? "map" : now.view });
  });
  let resize;
  addEventListener("resize", () => { clearTimeout(resize); resize = setTimeout(() => { if (now.view === "apart") drawApart(); else light(now.view === "map" ? now.brick : null); }, 120); });
  addEventListener("popstate", read);
  addEventListener("hashchange", read);
  read();
})();
