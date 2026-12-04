/* ==========================================================================
   Jackson Wood — ePortfolio
   Shared behaviour for every page. No dependencies.
   ========================================================================== */

/* --------------------------------------------------------------------------
   SITE — the one place to update personal details.
   Leave a value as null until it is confirmed; the site then shows a styled
   "pending" state instead of a broken or invented link.
   -------------------------------------------------------------------------- */
const SITE = {
  email: "jdub133@outlook.com",
  linkedin: "https://www.linkedin.com/in/jackson-wood-7aa57a309/",
  github: "https://github.com/Jdub133",
  graduation: "May 2027", // shown as "Expected May 2027"
  resume: "assets/resume/Jackson-Wood-Resume.pdf",
  resumeReady: true,      // PDF reviewed and added 2026-12-04
};

(function () {
  "use strict";

  const doc = document.documentElement;
  doc.classList.add("js");
  const root = doc.dataset.root || "";

  const NEW_TAB_NOTE = '<span class="visually-hidden new-tab-note"> (opens in a new tab)</span>';

  function setExternal(a, href) {
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    if (!a.querySelector(".new-tab-note")) a.insertAdjacentHTML("beforeend", NEW_TAB_NOTE);
  }

  /* ---- Contact details -------------------------------------------------- */
  function fillContacts() {
    document.querySelectorAll("[data-site]").forEach(function (el) {
      const key = el.dataset.site;
      const value = SITE[key];
      const display = el.querySelector("[data-site-value]") || null;

      if (key === "graduation") {
        if (SITE.graduation) el.textContent = "Expected " + SITE.graduation;
        return;
      }
      if (!value) {
        el.classList.add("is-pending");
        el.closest("[data-pending-row]")?.classList.add("contact-row--pending");
        return;
      }
      if (el.tagName !== "A") return;
      if (key === "email") {
        el.href = "mailto:" + value;
        if (display) display.textContent = value;
      } else {
        setExternal(el, value);
        if (display && key === "linkedin") display.textContent = value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
      }
      el.removeAttribute("aria-disabled");
      el.classList.remove("is-pending");
      el.closest("[data-pending-row]")?.classList.remove("contact-row--pending");
      el.querySelectorAll("[data-when='pending']").forEach(function (n) { n.remove(); });
    });

    // Pending links are rendered as <a> without href (not focusable, not clickable).
    document.querySelectorAll("a[data-site].is-pending").forEach(function (a) {
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
    });

    // Any other external link: open safely in a new tab.
    document.querySelectorAll('a[href^="http"]').forEach(function (a) {
      if (a.hostname !== location.hostname) setExternal(a, a.href);
    });
  }

  /* ---- Resume availability --------------------------------------------- */
  // Resume links are written into the HTML. When SITE.resumeReady is true this
  // also re-confirms the PDF exists; set it to false (and restore the pending
  // markup) if the PDF is ever removed.
  function checkResume() {
    const url = root + SITE.resume;
    const targets = document.querySelectorAll("[data-resume]");
    const scope = document.querySelectorAll("[data-resume-state]");
    if (!targets.length && !scope.length) return;
    if (!SITE.resumeReady) return; // stays in the styled "coming soon" state

    fetch(url, { method: "HEAD", cache: "no-store" })
      .then(function (r) {
        const type = r.headers.get("content-type") || "";
        if (!r.ok || (type && type.indexOf("pdf") === -1)) throw new Error("missing");
        targets.forEach(function (el) {
          if (el.tagName === "IFRAME") { el.src = url + "#view=FitH"; return; }
          el.href = url;
          if (el.hasAttribute("data-resume-download")) el.setAttribute("download", "Jackson-Wood-Resume.pdf");
          el.removeAttribute("aria-disabled");
          el.removeAttribute("tabindex");
          el.classList.remove("contact-row--pending");
          const label = el.querySelector("[data-resume-label]");
          if (label) label.textContent = label.dataset.resumeLabel;
        });
        scope.forEach(function (s) { s.dataset.resumeState = "ready"; });
      })
      .catch(function () { /* stays pending */ });
  }

  /* ---- Mobile navigation ----------------------------------------------- */
  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");
    if (!toggle || !nav) return;
    const mq = window.matchMedia("(max-width: 860px)");

    function setOpen(open, returnFocus) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector(".nav-toggle__label").textContent = open ? "Close" : "Menu";
      nav.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
      if (open) {
        const first = nav.querySelector("a");
        if (first) first.focus();
      } else if (returnFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true", false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false, true);
    });
    // Keep focus inside the open menu panel (header toggle + links).
    nav.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || !nav.classList.contains("is-open")) return;
      const links = nav.querySelectorAll("a");
      const last = links[links.length - 1];
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); toggle.focus(); }
    });
    toggle.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && e.shiftKey && nav.classList.contains("is-open")) {
        e.preventDefault();
        const links = nav.querySelectorAll("a");
        links[links.length - 1].focus();
      }
    });
    mq.addEventListener("change", function () { if (!mq.matches) setOpen(false, false); });
  }

  /* ---- Project filter -------------------------------------------------- */
  function initFilter() {
    const group = document.querySelector("[data-filter-group]");
    if (!group) return;
    const buttons = group.querySelectorAll("[data-filter]");
    const items = document.querySelectorAll("[data-tags]");
    const status = document.querySelector("[data-filter-status]");

    function apply(filter, announce) {
      let shown = 0;
      items.forEach(function (item) {
        const tags = item.dataset.tags.split(" ");
        const match = filter === "all" || tags.indexOf(filter) !== -1;
        item.hidden = !match;
        if (match) shown++;
      });
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filter === filter)); });
      if (status) {
        const label = group.querySelector('[data-filter="' + filter + '"] .name');
        status.textContent = filter === "all"
          ? "Showing all " + items.length + " projects"
          : "Showing " + shown + " of " + items.length + " projects · " + (label ? label.textContent : filter);
      }
    }

    buttons.forEach(function (b) {
      const f = b.dataset.filter;
      const n = f === "all" ? items.length : document.querySelectorAll('[data-tags~="' + f + '"]').length;
      const c = b.querySelector(".count");
      if (c) c.textContent = n;
      b.addEventListener("click", function () { apply(f, true); });
    });
    group.hidden = false;
    apply("all", false);
  }

  /* ---- Footer year ----------------------------------------------------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  fillContacts();
  checkResume();
  initNav();
  initFilter();
  initYear();
})();
