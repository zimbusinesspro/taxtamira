/* ------------------------------------------------------------------------
 * TaxTami - certificate page
 *
 * Three modes, decided by the URL:
 *
 *   certificate.html?code=ITC-xxxx
 *       PUBLIC verification. Anyone (e.g. an employer) can confirm a
 *       certificate is genuine. Calls /certificate.php - no login needed.
 *
 *   certificate.html?course=itc
 *       OWNER view of one course. Signed-in user sees either their issued
 *       certificate (with a PDF download) or how far they still have to go.
 *
 *   certificate.html   (no params)
 *       OWNER overview. Lists every course with its status and a link to
 *       the per-course certificate page.
 *
 * Backend:
 *   /me.php               - who is signed in
 *   /progress-summary.php - courses[], certificates[]
 *   /certificate.php      - public lookup by code
 *
 * PDF: jsPDF is loaded from CDN in certificate.html (window.jspdf).
 * --------------------------------------------------------------------- */

(function () {
  "use strict";

  var GREEN = "#1a5038", AMBER = "#c97a37";

  function el(id)   { return document.getElementById(id); }
  function param(k) { return new URL(window.location.href).searchParams.get(k); }
  function esc(s)   {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function prettyDate(s) {
    if (!s) return "";
    var d = new Date(String(s).replace(" ", "T") + "Z");
    if (isNaN(d)) return String(s);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  }

  var courseEl   = el("certCourse");
  var progressEl = el("certProgress");
  var statusEl   = el("certStatus");

  // -- Mode dispatch -----------------------------------------------------
  var code   = param("code");
  var course = param("course");

  if (code) {
    verifyByCode(code);
  } else {
    fetch("/me.php", { credentials: "same-origin" })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        var user = data && data.user ? data.user : null;
        if (!user) { showSignInPrompt(); return; }
        return fetch("/progress-summary.php", { credentials: "same-origin" })
          .then(function (r) { return r.json(); })
          .then(function (summary) {
            if (course) renderCourseView(user, summary, course);
            else        renderOverview(user, summary);
          });
      })
      .catch(function () {
        courseEl.textContent = "Something went wrong";
        statusEl.innerHTML   = "<p>We couldn't load your certificate data. Please refresh and try again.</p>";
      });
  }

  // -- Mode 1: public verification ---------------------------------------
  function verifyByCode(c) {
    courseEl.textContent = "Verifying certificate...";
    statusEl.innerHTML   = "<p>Checking the certificate register...</p>";
    fetch("/certificate.php?code=" + encodeURIComponent(c), { credentials: "omit" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.found) {
          courseEl.textContent = "Certificate not found";
          statusEl.innerHTML =
            "<p>No certificate matches the code <code>" + esc(c) + "</code>. " +
            "Check the code and try again.</p>";
          return;
        }
        courseEl.textContent = d.course_name;
        progressEl.innerHTML =
          '<div class="cert-progress-bar"><div class="cert-progress-fill" ' +
          'style="width:100%; background:' + GREEN + '"></div></div>';
        statusEl.innerHTML =
          "<p><strong>" + esc(d.holder_name) + "</strong> completed all " +
          esc(d.lessons_total) + " lessons of the " + esc(d.course_name) +
          " course.</p>" +
          "<p>Issued " + esc(prettyDate(d.issued_at)) +
          " &middot; Certificate code <code>" + esc(d.cert_code) + "</code></p>" +
          '<p style="color:' + GREEN + '; font-weight:700;">&check; Verified - this is a genuine TaxTami certificate.</p>';
      })
      .catch(function () {
        courseEl.textContent = "Verification unavailable";
        statusEl.innerHTML   = "<p>We couldn't reach the certificate register. Please try again shortly.</p>";
      });
  }

  // -- Not signed in -----------------------------------------------------
  function showSignInPrompt() {
    courseEl.textContent = "Sign in to see your certificates";
    progressEl.innerHTML = "";
    var ret = encodeURIComponent("certificate.html" + window.location.search);
    statusEl.innerHTML =
      "<p>Your certificates are tied to your TaxTami account.</p>" +
      '<a class="cert-btn" href="sign-in.html?returnTo=' + ret + '">Sign in</a>';
  }

  // -- Mode 3: overview of every course ----------------------------------
  function renderOverview(user, summary) {
    courseEl.textContent = "Your certificates";
    progressEl.innerHTML = "";

    var courses = (summary && summary.courses) || [];
    var earned  = courses.filter(function (c) { return c.certificate; }).length;

    var intro = earned > 0
      ? "<p>You've earned <strong>" + earned + "</strong> certificate" +
        (earned === 1 ? "" : "s") + ". Finish a course to unlock the rest.</p>"
      : "<p>Complete every lesson in a course to earn its certificate. Here's where you stand:</p>";

    var rows = courses.map(function (c) {
      var pct  = c.percent || 0;
      var done = (c.certificate != null);
      var line = done
        ? '<a class="cert-btn" style="margin-top:0; padding:7px 16px; font-size:13px;" ' +
            'href="certificate.html?course=' + encodeURIComponent(c.id) + '">View certificate</a>'
        : '<span style="color:#6b7670; font-size:13px;">' +
            (c.completed || 0) + ' of ' + (c.total || 0) + ' lessons</span>';
      return '<div style="display:flex; align-items:center; justify-content:space-between; ' +
               'gap:14px; padding:12px 0; border-bottom:1px solid #e6ebe8; text-align:left;">' +
               '<div style="flex:1;">' +
                 '<div style="font-weight:700; color:' + GREEN + ';">' + esc(courseName(c.id)) + '</div>' +
                 '<div class="cert-progress-bar" style="margin:8px 0 0;">' +
                   '<div class="cert-progress-fill" style="width:' + pct + '%; background:' +
                   (done ? GREEN : AMBER) + ';"></div>' +
                 '</div>' +
               '</div>' +
               '<div style="white-space:nowrap;">' + line + '</div>' +
             '</div>';
    }).join("");

    statusEl.innerHTML = intro + '<div style="margin-top:8px;">' + rows + '</div>';
  }

  // -- Mode 2: one course ------------------------------------------------
  function renderCourseView(user, summary, courseId) {
    var courses = (summary && summary.courses) || [];
    var c = null;
    for (var i = 0; i < courses.length; i++) {
      if (courses[i].id === courseId) { c = courses[i]; break; }
    }
    if (!c) {
      courseEl.textContent = "Unknown course";
      statusEl.innerHTML   = '<p>That course code isn\'t recognised. ' +
                             '<a href="certificate.html">See all your certificates.</a></p>';
      return;
    }

    var name = courseName(courseId);
    courseEl.textContent = name;

    if (c.certificate) {
      var rec = ((summary.certificates) || []).filter(function (x) {
        return x.course_id === courseId;
      })[0] || {};
      progressEl.innerHTML =
        '<div class="cert-progress-bar"><div class="cert-progress-fill" ' +
        'style="width:100%; background:' + GREEN + '"></div></div>';
      statusEl.innerHTML =
        "<p>Congratulations, <strong>" + esc(user.display_name || "learner") +
          "</strong> - you've completed all " + esc(c.total) + " lessons.</p>" +
        "<p>Certificate code <code>" + esc(c.certificate) + "</code>" +
          (rec.issued_at ? " &middot; issued " + esc(prettyDate(rec.issued_at)) : "") + "</p>" +
        '<button class="cert-btn" id="certDownload">Download PDF certificate</button> ' +
        '<a class="cert-btn" style="background:#2c724f;" ' +
          'href="certificate.html?code=' + encodeURIComponent(c.certificate) + '">Verification link</a>';

      var btn = el("certDownload");
      if (btn) {
        btn.addEventListener("click", function () {
          makePdf({
            holder:  user.display_name || "TaxTami learner",
            course:  name,
            lessons: c.total,
            code:    c.certificate,
            issued:  prettyDate(rec.issued_at) || prettyDate(new Date().toISOString())
          });
        });
      }
    } else {
      var pct  = c.percent || 0;
      var menu = courseId + "menu.html";
      progressEl.innerHTML =
        '<div class="cert-progress-bar"><div class="cert-progress-fill" ' +
        'style="width:' + pct + '%; background:' + AMBER + '"></div></div>' +
        '<p style="margin-top:4px; color:#6b7670; font-size:13px;">' + pct + '% complete</p>';
      statusEl.innerHTML =
        "<p>You've completed <strong>" + (c.completed || 0) + " of " + (c.total || 0) +
          "</strong> lessons in " + esc(name) + ".</p>" +
        "<p>Finish every lesson and your certificate is issued automatically - " +
          "no need to claim it.</p>" +
        '<a class="cert-btn" href="' + esc(menu) + '">' +
          ((c.completed || 0) > 0 ? "Continue course" : "Start course") + '</a>';
    }
  }

  // -- PDF generation (jsPDF from CDN) -----------------------------------
  function makePdf(d) {
    var jsPDF = window.jspdf && window.jspdf.jsPDF;
    if (!jsPDF) {
      alert("The PDF library is still loading. Please try again in a moment.");
      return;
    }
    var doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
    var W = doc.internal.pageSize.getWidth();
    var H = doc.internal.pageSize.getHeight();

    doc.setDrawColor(26, 80, 56);
    doc.setLineWidth(3);
    doc.rect(24, 24, W - 48, H - 48);
    doc.setLineWidth(0.8);
    doc.rect(36, 36, W - 72, H - 72);

    doc.setTextColor(26, 80, 56);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(30);
    doc.text("TaxTami", W / 2, 96, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(13);
    doc.setTextColor(90, 90, 90);
    doc.text("CERTIFICATE OF COMPLETION", W / 2, 124, { align: "center" });

    doc.setFontSize(14);
    doc.setTextColor(60, 71, 68);
    doc.text("This certifies that", W / 2, 180, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(32);
    doc.setTextColor(201, 122, 55);
    doc.text(d.holder, W / 2, 224, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(14);
    doc.setTextColor(60, 71, 68);
    doc.text("has successfully completed all " + d.lessons + " lessons of the", W / 2, 264, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(26, 80, 56);
    doc.text(d.course + " course", W / 2, 300, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(110, 110, 110);
    doc.text("Issued " + d.issued, W / 2, 348, { align: "center" });
    doc.text("Certificate code: " + d.code, W / 2, 366, { align: "center" });
    doc.text("Verify at taxtami.com/certificate.html?code=" + d.code, W / 2, 384, { align: "center" });

    doc.save("TaxTami-" + d.course.replace(/[^a-z0-9]+/gi, "-") + "-Certificate.pdf");
  }

  // -- Course display names ----------------------------------------------
  function courseName(id) {
    var names = {
      itc:   "Income Tax",
      vat:   "Value Added Tax",
      cgt:   "Capital Gains Tax",
      debt:  "ZIMRA Debt Management",
      tarms: "TaRMS Essentials",
      cust:  "Customs",
      calc:  "Tax Calculators"
    };
    return names[id] || id;
  }
})();
