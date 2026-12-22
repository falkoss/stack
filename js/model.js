// SPDX-License-Identifier: AGPL-3.0-or-later
// The model behind the map: collects what the files in data/ declare, and answers questions about it – what a brick is
// built from, what is built on it, and how far it is in a given quarter. No DOM here.
const STACK = (() => {
  "use strict";
  const bricks = new Map(); // id → brick, in the order of the files
  const slabs = {};
  const projects = [];
  let cloud = [];
  let road = { quarters: [], done: {}, moves: [], cloud: {} };

  function addGroups(groups, place) {
    for (const group of groups) {
      for (const brick of group.bricks) {
        if (bricks.has(brick.id)) throw new Error(`two bricks are called ${brick.id}`);
        bricks.set(brick.id, Object.assign(brick, { uses: brick.uses || [], place }));
      }
    }
  }

  const index = (quarter) => road.quarters.findIndex((q) => q.id === quarter);

  /** "built", "partial" or "planned" in the quarter at position `at`. */
  function stateOf(brick, at) {
    if (!brick.state) return "built";
    const due = index(road.done[brick.id][0]);
    if (at >= due) return "built";
    return brick.state === "partial" || at === due - 1 ? "partial" : "planned";
  }

  function needState(need, at) {
    if (need.state === "built" || need.state === "none") return need.state;
    const due = index(road.cloud[need.need]);
    if (at >= due) return "built";
    return need.state === "partial" || at === due - 1 ? "partial" : "planned";
  }

  /** What a brick stands on directly, in the quarter at position `at`. */
  function parts(id, at) {
    const brick = bricks.get(id);
    if (brick.kind !== "project") return brick.uses;
    const set = new Set(brick.uses);
    for (const b of bricks.values()) if (b.have && b.have[id] && b.have[id] !== "planned") set.add(b.id);
    for (const [who, what, when] of road.moves) if (who === id && index(when) <= at) set.add(what);
    return [...set];
  }

  /** What a project is meant to stand on later than `at`: [[brick, quarter], …]. */
  const plans = (id, at) => road.moves.filter(([who, , when]) => who === id && index(when) > at).map(([, what, when]) => [what, when]);

  function users(id, at) {
    return [...bricks.keys()].filter((other) => parts(other, at).includes(id));
  }

  function closure(id, next) {
    const seen = new Set();
    const todo = [...next(id)];
    while (todo.length) {
      const one = todo.pop();
      if (seen.has(one)) continue;
      seen.add(one);
      todo.push(...next(one));
    }
    seen.delete(id);
    return seen;
  }
  const below = (id, at) => closure(id, (one) => parts(one, at));
  function above(id, at) {
    const up = new Map([...bricks.keys()].map((k) => [k, []]));
    for (const k of bricks.keys()) for (const p of parts(k, at)) up.get(p).push(k);
    return closure(id, (one) => up.get(one));
  }

  return {
    bricks, slabs, projects, index, stateOf, needState, parts, plans, users, below, above,
    get cloudAreas() { return cloud; },
    get road() { return road; },
    slab(id, areas) { slabs[id] = areas; for (const a of areas) addGroups(a.groups, a.title); },
    project(p, groups = []) {
      Object.assign(p, { kind: "project", uses: p.uses || [], groups, place: "Projects" });
      projects.push(p);
      bricks.set(p.id, p);
      addGroups(groups, p.name);
    },
    cloud(areas) { cloud = areas; },
    roadmap(r) { road = r; },
  };
})();
