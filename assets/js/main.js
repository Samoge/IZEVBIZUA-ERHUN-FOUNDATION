/* Izevbizua Erhun Foundation — site behaviour */
(function () {
  document.documentElement.classList.remove("no-js");

  // Icons
  if (window.lucide) window.lucide.createIcons();

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Sticky header shadow
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Remove broken images so the styled placeholder shows instead
  document.querySelectorAll(".photo img").forEach(function (img) {
    function drop() { img.remove(); }
    if (img.complete && img.naturalWidth === 0) drop();
    else img.addEventListener("error", drop);
  });

  // Reveal on scroll
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Monthly outreach: third Saturday, 10:00 AM (Benin City, WAT = UTC+1) ---------- */
  function thirdSaturdayUTC(year, month) {
    var firstDow = new Date(Date.UTC(year, month, 1)).getUTCDay(); // 0 = Sun
    var firstSat = 1 + ((6 - firstDow + 7) % 7);
    return new Date(Date.UTC(year, month, firstSat + 14, 9, 0, 0)); // 10:00 WAT
  }
  function upcomingOutreaches(count) {
    var now = new Date();
    var y = now.getUTCFullYear();
    var m = now.getUTCMonth();
    var list = [];
    while (list.length < count) {
      var d = thirdSaturdayUTC(y, m);
      // keep "today's" outreach listed until 3 hours after it starts
      if (d.getTime() + 3 * 3600 * 1000 > now.getTime()) list.push(d);
      m++;
      if (m > 11) { m = 0; y++; }
    }
    return list;
  }
  var fmtLong = { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" };
  var dates = upcomingOutreaches(3);
  var next = dates[0];

  document.querySelectorAll("[data-next-outreach]").forEach(function (el) {
    el.textContent = next.toLocaleDateString("en-GB", fmtLong);
  });
  document.querySelectorAll("[data-next-outreach-short]").forEach(function (el) {
    el.textContent = next.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "Africa/Lagos" }) + ", 10:00 AM";
  });

  var cd = document.querySelector("[data-countdown]");
  if (cd) {
    var parts = {
      d: cd.querySelector("[data-d]"), h: cd.querySelector("[data-h]"),
      m: cd.querySelector("[data-m]"), s: cd.querySelector("[data-s]")
    };
    var tick = function () {
      var diff = Math.max(0, next.getTime() - Date.now());
      var s = Math.floor(diff / 1000);
      parts.d.textContent = Math.floor(s / 86400);
      parts.h.textContent = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
      parts.m.textContent = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
      parts.s.textContent = String(s % 60).padStart(2, "0");
    };
    tick();
    setInterval(tick, 1000);
  }

  var evWrap = document.querySelector("[data-upcoming-events]");
  if (evWrap) {
    var tones = ["tone-coral", "tone-teal", "tone-sun"];
    evWrap.innerHTML = dates.map(function (d, i) {
      var day = d.toLocaleDateString("en-GB", { day: "numeric", timeZone: "Africa/Lagos" });
      var mon = d.toLocaleDateString("en-GB", { month: "short", timeZone: "Africa/Lagos" });
      var full = d.toLocaleDateString("en-GB", fmtLong);
      return (
        '<article class="event-card reveal in">' +
          '<div class="photo ' + tones[i % 3] + '" data-label="Community Outreach" style="position:relative">' +
            '<div class="date-pill"><b>' + day + '</b><span>' + mon + '</span></div>' +
            '<div class="ph-icon"><i data-lucide="' + (["heart-handshake", "smile", "gift"][i % 3]) + '"></i></div>' +
          '</div>' +
          '<div class="event-body">' +
            '<span class="tag' + (i === 0 ? ' coral' : '') + '">' + (i === 0 ? 'Next outreach' : 'Upcoming') + '</span>' +
            '<h3>Monthly Community Outreach</h3>' +
            '<div class="event-meta">' +
              '<span><i data-lucide="calendar"></i>' + full + '</span>' +
              '<span><i data-lucide="clock"></i>10:00 AM</span>' +
            '</div>' +
            '<p>Health talks, grooming, learning activities, food and welfare support for children at The Salvation Army Benin Rehabilitation Centre, Benin City.</p>' +
            '<a class="link-arrow" href="contact.html?subject=Volunteer">Join us as a volunteer <i data-lucide="arrow-right"></i></a>' +
          '</div>' +
        '</article>'
      );
    }).join("");
    if (window.lucide) window.lucide.createIcons();
  }

  /* ---------- Copy account number ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      var label = btn.querySelector("span");
      var done = function () {
        btn.classList.add("copied");
        if (label) label.textContent = "Copied!";
        setTimeout(function () {
          btn.classList.remove("copied");
          if (label) label.textContent = "Copy";
        }, 2200);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
        ta.remove();
      }
    });
  });

  /* ---------- Development initiatives filter ---------- */
  var filter = document.querySelector("[data-dev-filter]");
  if (filter) {
    var items = document.querySelectorAll(".dev-item");
    filter.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var cat = b.getAttribute("data-cat");
      filter.querySelectorAll("button").forEach(function (x) {
        x.setAttribute("aria-pressed", x === b ? "true" : "false");
      });
      items.forEach(function (it) {
        var cats = (it.getAttribute("data-cat") || "").split(" ");
        it.hidden = !(cat === "all" || cats.indexOf(cat) !== -1);
      });
    });
  }

  /* ---------- Contact form: validates, then opens WhatsApp with the message ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var subj = params.get("subject");
    if (subj) {
      var sel = form.querySelector("#subject");
      Array.prototype.forEach.call(sel.options, function (o) {
        if (o.value.toLowerCase().indexOf(subj.toLowerCase()) === 0) sel.value = o.value;
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (input) {
        var field = input.closest(".field");
        var valid = input.value.trim() !== "" && (input.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()));
        field.classList.toggle("invalid", !valid);
        if (!valid && ok) { input.focus(); ok = false; }
      });
      if (!ok) return;

      var data = new FormData(form);
      var text =
        "Hello Izevbizua Erhun Foundation,\n\n" +
        "Subject: " + data.get("subject") + "\n" +
        "Name: " + data.get("name") + "\n" +
        "Email: " + data.get("email") + "\n" +
        (data.get("phone") ? "Phone: " + data.get("phone") + "\n" : "") +
        "\n" + data.get("message");

      var phone = form.getAttribute("data-whatsapp");
      window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      var success = form.querySelector(".form-success");
      if (success) success.classList.add("show");
      form.reset();
    });

    form.querySelectorAll("input, textarea, select").forEach(function (el) {
      el.addEventListener("input", function () {
        var f = el.closest(".field");
        if (f) f.classList.remove("invalid");
      });
    });
  }
})();

/* Open a development initiative when linked directly (e.g. programmes.html#water) */
(function () {
  function openFromHash() {
    var id = window.location.hash.slice(1);
    var el = id && document.getElementById(id);
    if (!el || el.tagName !== "DETAILS") return;
    var all = document.querySelector('[data-dev-filter] [data-cat="all"]');
    if (all && el.hidden) all.click();
    el.open = true;
    el.classList.add("in");
    el.scrollIntoView({ block: "start" });
  }
  window.addEventListener("hashchange", openFromHash);
  openFromHash();
  window.addEventListener("load", openFromHash);
})();
