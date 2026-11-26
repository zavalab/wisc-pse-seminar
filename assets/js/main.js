// Keeps "Next seminar" and past/upcoming labels correct between site rebuilds.
// GitHub Pages only rebuilds when someone commits, so the browser re-checks today's date.
(function () {
  function todayKey() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return d.getFullYear() + "-" + m + "-" + day;
  }
  var today = todayKey();

  // Mark rows in talk lists as past / next.
  var nextMarked = false;
  document.querySelectorAll(".talk-row[data-date]").forEach(function (row) {
    var past = row.dataset.date < today;
    row.classList.toggle("is-past", past);
    var badge = row.querySelector("[data-past-badge]");
    if (badge) badge.hidden = !past;
  });
  document.querySelectorAll(".talk-list").forEach(function (list) {
    var rows = Array.prototype.slice.call(list.querySelectorAll(".talk-row[data-date]"));
    var next = rows.filter(function (r) { return r.dataset.date >= today; })
                   .sort(function (a, b) { return a.dataset.date < b.dataset.date ? -1 : 1; })[0];
    if (next) {
      next.classList.add("is-next");
      var nb = next.querySelector("[data-next-badge]");
      if (nb) nb.hidden = false;
    }
  });

  // Talk page: show the Past badge.
  var talkPage = document.querySelector(".talk-page[data-date]");
  if (talkPage && talkPage.dataset.date < today) {
    var b = talkPage.querySelector("[data-past-badge]");
    if (b) b.hidden = false;
  }

  // Home page: show the first upcoming talk.
  var features = Array.prototype.slice.call(document.querySelectorAll(".feature[data-feature]"));
  if (features.length) {
    var upcoming = features.filter(function (f) { return f.dataset.feature >= today; })
                           .sort(function (a, b) { return a.dataset.feature < b.dataset.feature ? -1 : 1; });
    features.forEach(function (f) { f.hidden = f !== upcoming[0]; });
    if (upcoming[0] && upcoming[0].dataset.feature === today) {
      var label = upcoming[0].querySelector("[data-feature-label]");
      if (label) label.textContent = "Today";
    }
    var none = document.querySelector("[data-feature-none]");
    if (none) none.hidden = upcoming.length > 0;
  }
})();

// Show the seminar time in the visitor's own time zone (12:00 pm Chicago time on the talk date).
(function () {
  var els = document.querySelectorAll("[data-localtime]");
  if (!els.length || !window.Intl) return;
  var viewerTz;
  try { viewerTz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { return; }
  if (viewerTz === "America/Chicago") return;

  function chicagoNoonUtc(key) {
    var p = key.split("-").map(Number);
    var guess = Date.UTC(p[0], p[1] - 1, p[2], 18, 0); // 12:00 CST
    var hour = Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", hourCycle: "h23" }).format(new Date(guess)));
    return new Date(guess - (hour - 12) * 3600000);
  }
  var fmt = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", timeZoneName: "short" });
  var dayFmt = new Intl.DateTimeFormat(undefined, { weekday: "short" });
  els.forEach(function (el) {
    try {
      var start = chicagoNoonUtc(el.dataset.localtime);
      var end = new Date(start.getTime() + 3600000);
      var startDay = dayFmt.format(start);
      el.textContent = "Your time: " + (startDay !== "Fri" ? startDay + " " : "") +
        fmt.format(start).replace(/\s?[A-Z]{2,5}[+-]?\d*$/, "") + "–" + fmt.format(end);
      el.hidden = false;
    } catch (e) { /* leave hidden */ }
  });
})();
