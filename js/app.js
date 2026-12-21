// Renders the RF Engineering roadmap from ROADMAP (roadmap-data.js).
// Routes use the URL hash: #/ , #/level/1 ... #/level/6, #/supplementary, #/resources.
(function () {
  "use strict";

  const view = document.getElementById("view");
  const nav = document.getElementById("nav");

  // Create an element with text content. Text is set with textContent, never innerHTML.
  function h(tag, attrs, children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const key of Object.keys(attrs)) {
        if (key === "class") el.className = attrs[key];
        else if (key === "href") el.setAttribute("href", attrs[key]);
        else el.setAttribute(key, attrs[key]);
      }
    }
    (children || []).forEach(function (child) {
      if (child === null || child === undefined) return;
      el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return el;
  }

  function levelLabel(level) {
    return "Level " + level;
  }

  function sectionCard(section) {
    return h("section", { class: "card", id: "section-" + section.no }, [
      h("h3", null, [section.no + ". " + section.title]),
      h("ul", { class: "topics" }, section.items.map(function (item) {
        return h("li", null, [item]);
      }))
    ]);
  }

  function renderHome() {
    const rows = ROADMAP.levelOverview.map(function (row) {
      return h("tr", null, [
        h("td", null, [h("a", { href: "#/level/" + row.level }, [levelLabel(row.level)])]),
        h("td", null, [row.expertise]),
        h("td", null, [row.focus])
      ]);
    });

    return [
      h("h1", null, ["RF Engineering: Complete Mastery Roadmap"]),
      h("p", { class: "lead" }, [
        "A six-level curriculum from RF fundamentals to research-level RF engineering: circuit design, microwave engineering, antennas, RFIC design, wireless systems, electromagnetic simulation, and advanced measurement."
      ]),
      h("h2", null, ["Mastery level overview"]),
      h("div", { class: "table-wrap" }, [
        h("table", null, [
          h("thead", null, [h("tr", null, [h("th", null, ["Level"]), h("th", null, ["Expertise"]), h("th", null, ["Focus"])])]),
          h("tbody", null, rows)
        ])
      ]),
      h("h2", null, ["What is in the site"]),
      h("ul", null, [
        h("li", null, [h("a", { href: "#/level/1" }, ["Levels 1–6: sections 1–54"]), ", organized by level with every subtopic listed."]),
        h("li", null, [h("a", { href: "#/supplementary" }, ["Supplementary topics 55–79"]), ": DSP, SDR, radar, MEMS, packaging, OTA test, and other specialties."]),
        h("li", null, [h("a", { href: "#/resources" }, ["Specializations, projects, and references"]), ", plus final mastery targets."])
      ])
    ];
  }

  function renderLevel(levelNo) {
    const level = ROADMAP.levels.find(function (l) { return l.level === levelNo; });
    if (!level) return renderNotFound();
    const first = level.sections[0].no;
    const last = level.sections[level.sections.length - 1].no;
    return [
      h("p", { class: "crumb" }, [h("a", { href: "#/" }, ["Home"]), " / " + levelLabel(levelNo)]),
      h("h1", null, [levelLabel(levelNo) + ": " + level.name]),
      h("p", { class: "lead" }, [level.objective]),
      h("p", null, [h("strong", null, ["Focus: "]), level.focus + ". Sections " + first + "–" + last + "."]),
      h("div", { class: "card goal" }, [h("strong", null, ["Practical goal: "]), level.goal]),
      h("div", { class: "pager" }, [
        levelNo > 1 ? h("a", { href: "#/level/" + (levelNo - 1) }, ["← Level " + (levelNo - 1)]) : h("span"),
        levelNo < 6 ? h("a", { href: "#/level/" + (levelNo + 1) }, ["Level " + (levelNo + 1) + " →"]) : h("span")
      ])
    ].concat(level.sections.map(sectionCard));
  }

  function renderSupplementary() {
    return [
      h("p", { class: "crumb" }, [h("a", { href: "#/" }, ["Home"]), " / Supplementary"]),
      h("h1", null, ["Supplementary topics 55–79"]),
      h("p", { class: "lead" }, [
        "Specialties missing from the first 54 sections: RF digital signal processing, radar, acoustic-wave devices, RF MEMS, advanced packaging, wireless power, and RF production engineering."
      ]),
      h("div", { class: "table-wrap" }, [
        h("table", null, [
          h("thead", null, [h("tr", null, [
            h("th", null, ["No."]), h("th", null, ["Topic"]), h("th", null, ["Recommended level"]), h("th", null, ["Priority"])
          ])]),
          h("tbody", null, ROADMAP.supplementary.map(function (s) {
            return h("tr", null, [
              h("td", null, [String(s.no)]),
              h("td", null, [s.title]),
              h("td", null, [s.levels]),
              h("td", null, [h("span", { class: "badge badge-" + s.priority.toLowerCase() }, [s.priority])])
            ]);
          }))
        ])
      ])
    ].concat(ROADMAP.supplementary.map(function (s) {
      return h("section", { class: "card", id: "section-" + s.no }, [
        h("h3", null, [s.no + ". " + s.title]),
        h("p", { class: "meta" }, ["Recommended level: " + s.levels + " · Priority: " + s.priority]),
        h("ul", { class: "topics" }, s.items.map(function (item) { return h("li", null, [item]); }))
      ]);
    }));
  }

  function table(headers, rows) {
    return h("div", { class: "table-wrap" }, [
      h("table", null, [
        h("thead", null, [h("tr", null, headers.map(function (t) { return h("th", null, [t]); }))]),
        h("tbody", null, rows.map(function (cells) {
          return h("tr", null, cells.map(function (c) {
            return h("td", null, [c]);
          }));
        }))
      ])
    ]);
  }

  function renderResources() {
    const refs = ROADMAP.references.map(function (r) {
      return h("li", null, [
        h("a", { href: r.url, target: "_blank", rel: "noopener noreferrer" }, [r.name]),
        " — " + r.use + "."
      ]);
    });

    return [
      h("p", { class: "crumb" }, [h("a", { href: "#/" }, ["Home"]), " / Resources"]),
      h("h1", null, ["Specializations, projects, and references"]),
      h("h2", null, ["Key specializations"]),
      table(["Specialization", "Most important sections"], ROADMAP.specializations.map(function (s) {
        return [s.area, s.sections];
      })),
      h("h2", null, ["Recommended Level 6 practical projects"]),
      table(["Project", "Main skills"], ROADMAP.projects.map(function (p) {
        return [p.project, p.skills];
      })),
      h("h2", null, ["Recommended reference materials"]),
      h("ul", null, refs),
      h("p", { class: "note" }, [ROADMAP.compliance]),
      h("h2", null, ["Final mastery targets"]),
      h("p", null, ["A Level 6 RF engineer should be able to:"]),
      h("ol", null, ROADMAP.targets.map(function (t) { return h("li", null, [t]); }))
    ];
  }

  function renderNotFound() {
    return [h("h1", null, ["Page not found"]), h("p", null, [h("a", { href: "#/" }, ["Return to the roadmap"])])];
  }

  function route() {
    const hash = window.location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/").filter(Boolean);
    let nodes;

    if (parts.length === 0) nodes = renderHome();
    else if (parts[0] === "level" && /^[1-6]$/.test(parts[1] || "")) nodes = renderLevel(Number(parts[1]));
    else if (parts[0] === "supplementary") nodes = renderSupplementary();
    else if (parts[0] === "resources") nodes = renderResources();
    else nodes = renderNotFound();

    view.replaceChildren.apply(view, nodes);
    markActiveNav(parts);
    window.scrollTo(0, 0);
  }

  function buildNav() {
    const links = [{ label: "Overview", hash: "#/" }];
    ROADMAP.levels.forEach(function (l) {
      links.push({ label: "Level " + l.level + ": " + l.name, hash: "#/level/" + l.level, key: "level-" + l.level });
    });
    links.push({ label: "Supplementary (55–79)", hash: "#/supplementary", key: "supplementary" });
    links.push({ label: "Resources", hash: "#/resources", key: "resources" });

    nav.replaceChildren.apply(nav, links.map(function (link) {
      return h("a", { href: link.hash, "data-key": link.key || "home" }, [link.label]);
    }));
  }

  function markActiveNav(parts) {
    let key = "home";
    if (parts[0] === "level") key = "level-" + parts[1];
    else if (parts[0]) key = parts[0];
    nav.querySelectorAll("a").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("data-key") === key);
    });
  }

  buildNav();

  const toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }
  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      nav.classList.remove("open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  });

  window.addEventListener("hashchange", route);
  route();
})();
