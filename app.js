/* ==========================================================================
   AI for Business — Interactive Application Logic
   Features: Role Track Tabs, Interactive Curriculum + Lesson Modals + Progress
             Persistence, AI ROI Calculator, Live Prompt Playbook Lab,
             2-Minute Readiness Quiz, FAQ Accordion, Enrollment Starter Kit
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.AIB_DATA;
  const STORAGE_KEY = "aib_progress_v1";

  const state = {
    activeTrack: "owner",
    activeFilter: "all",
    completedLessons: loadCompletedLessons(),
    activeLessonId: null,
    labRole: "owner",
    labScenarioIndex: 0,
    labView: "prompt",
    quizStep: 0,
    quizAnswers: []
  };

  /* ------------------------------------------------------------------------
     Helpers & Persistence
     ------------------------------------------------------------------------ */

  function loadCompletedLessons() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCompletedLessons() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.completedLessons));
    } catch {
      // Ignore storage quota errors
    }
  }

  function formatCurrency(num) {
    return "$" + Math.round(num).toLocaleString("en-US");
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(successMsg || "Copied to clipboard!");
    } catch {
      showToast("Select and copy the prompt text manually.");
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation
     ------------------------------------------------------------------------ */

  function initMobileNav() {
    const btn = document.getElementById("mobileMenuBtn");
    const nav = document.getElementById("mobileNav");
    if (!btn || !nav) return;

    btn.addEventListener("click", () => {
      const isOpen = !nav.hidden;
      nav.hidden = isOpen;
      btn.setAttribute("aria-expanded", String(!isOpen));
    });

    nav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        nav.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Role-Based Learning Tracks
     ------------------------------------------------------------------------ */

  function renderTrackPanel(trackKey) {
    const track = DATA.tracks[trackKey];
    const panel = document.getElementById("trackPanel");
    if (!track || !panel) return;

    state.activeTrack = trackKey;

    document.querySelectorAll(".track-tab").forEach((tab) => {
      const isActive = tab.dataset.track === trackKey;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    panel.innerHTML = `
      <div class="track-layout">
        <div>
          <span class="track-kicker">${track.badge}</span>
          <h3>${track.title}</h3>
          <p class="track-desc">${track.description}</p>
          <div class="workflow-grid">
            ${track.workflows
              .map(
                (w) => `
              <div class="workflow-card">
                <strong>${w.title}</strong>
                <span>${w.desc}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="hero-cta-group" style="margin-bottom:0">
            <button type="button" class="btn btn-primary" data-filter-jump="${trackKey}">
              View ${DATA.roleLabels[trackKey]} Lessons
            </button>
            <button type="button" class="btn btn-secondary" data-lab-jump="${trackKey}">
              Open ${DATA.roleLabels[trackKey]} Prompt Lab
            </button>
          </div>
        </div>

        <aside class="track-sidebar">
          <h4>Track Outcomes &amp; Format</h4>
          <div class="track-kpi-list">
            ${track.kpis
              .map(
                (k) => `
              <div class="track-kpi-item">
                <span>${k.label}</span>
                <strong>${k.value}</strong>
              </div>
            `
              )
              .join("")}
          </div>
          <h4>Key Toolkits You Will Master</h4>
          <div class="tool-tags">
            ${track.tools.map((t) => `<span class="tool-tag">${t}</span>`).join("")}
          </div>
          <button type="button" class="btn btn-white btn-block" data-open-enroll-role="${trackKey}">
            Get ${DATA.roleLabels[trackKey]} Starter Kit
          </button>
        </aside>
      </div>
    `;

    const filterJump = panel.querySelector("[data-filter-jump]");
    if (filterJump) {
      filterJump.addEventListener("click", () => {
        setCurriculumFilter(trackKey);
        document.getElementById("curriculum").scrollIntoView({ behavior: "smooth" });
      });
    }

    const labJump = panel.querySelector("[data-lab-jump]");
    if (labJump) {
      labJump.addEventListener("click", () => {
        setLabRole(trackKey);
        document.getElementById("prompt-lab").scrollIntoView({ behavior: "smooth" });
      });
    }

    const enrollRoleBtn = panel.querySelector("[data-open-enroll-role]");
    if (enrollRoleBtn) {
      enrollRoleBtn.addEventListener("click", () => openEnrollModal(trackKey));
    }
  }

  function initTracksAndRoleJumps() {
    document.querySelectorAll(".track-tab").forEach((tab) => {
      tab.addEventListener("click", () => renderTrackPanel(tab.dataset.track));
    });

    document.querySelectorAll("[data-jump-role]").forEach((el) => {
      el.addEventListener("click", (e) => {
        const role = el.dataset.jumpRole;
        if (el.tagName === "A") e.preventDefault();
        renderTrackPanel(role);
        setLabRole(role);
        const calcRole = document.getElementById("calcRole");
        if (calcRole) {
          calcRole.value = role;
          updateCalculator();
        }
        document.getElementById("tracks").scrollIntoView({ behavior: "smooth" });
      });
    });

    renderTrackPanel("owner");
  }

  /* ------------------------------------------------------------------------
     Interactive Curriculum, Progress Bar & Lesson Modal
     ------------------------------------------------------------------------ */

  function updateProgressUI() {
    const total = DATA.lessons.length;
    const done = state.completedLessons.length;
    const pct = Math.round((done / total) * 100);

    const headerText = document.getElementById("headerProgressText");
    const pctEl = document.getElementById("curriculumProgressPercent");
    const countEl = document.getElementById("curriculumProgressCount");
    const fillEl = document.getElementById("curriculumProgressFill");
    const barEl = document.getElementById("curriculumProgressBar");

    if (headerText) headerText.textContent = `${done}/${total} Completed`;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (countEl) countEl.textContent = `${done} of ${total} lessons completed`;
    if (fillEl) fillEl.style.width = `${pct}%`;
    if (barEl) barEl.setAttribute("aria-valuenow", String(pct));
  }

  function setCurriculumFilter(filter) {
    state.activeFilter = filter;
    document.querySelectorAll("#curriculumFilters .filter-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === filter);
    });
    renderLessons();
  }

  function renderLessons() {
    const grid = document.getElementById("lessonGrid");
    if (!grid) return;

    const filtered =
      state.activeFilter === "all"
        ? DATA.lessons
        : DATA.lessons.filter((l) => l.role === state.activeFilter);

    grid.innerHTML = filtered
      .map((lesson) => {
        const isDone = state.completedLessons.includes(lesson.id);
        return `
          <article class="lesson-card ${isDone ? "completed" : ""}">
            <div>
              <div class="lesson-meta">
                <span class="role-badge badge-${lesson.role}">${DATA.roleLabels[lesson.role]}</span>
                <span class="lesson-duration">${lesson.duration}</span>
              </div>
              <div class="lesson-stage">${lesson.stage}</div>
              <h3>${lesson.title}</h3>
              <p>${lesson.summary}</p>
            </div>
            <div class="lesson-card-footer">
              <span class="status-chip ${isDone ? "done" : ""}">
                ${isDone ? "✓ Completed" : "Interactive Lesson"}
              </span>
              <button type="button" class="btn btn-secondary btn-sm" data-open-lesson="${lesson.id}">
                ${isDone ? "Review Lesson" : "Start Lesson"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => openLessonModal(btn.dataset.openLesson));
    });
  }

  function openLessonModal(lessonId) {
    const lesson = DATA.lessons.find((l) => l.id === lessonId);
    const modal = document.getElementById("lessonModal");
    if (!lesson || !modal) return;

    state.activeLessonId = lessonId;
    const isDone = state.completedLessons.includes(lessonId);

    document.getElementById("lessonModalBadges").innerHTML = `
      <span class="role-badge badge-${lesson.role}">${DATA.roleLabels[lesson.role]}</span>
      <span class="role-badge" style="background:#27272F;color:#E4E4E7">${lesson.stage}</span>
      <span class="role-badge" style="background:#1D1D24;color:#A1A1AA">${lesson.duration}</span>
    `;
    document.getElementById("lessonModalTitle").textContent = lesson.title;

    const body = document.getElementById("lessonModalBody");
    body.innerHTML = `
      <div class="lesson-block">
        <h4>What You Will Learn</h4>
        <ul>
          ${lesson.objectives.map((o) => `<li>${o}</li>`).join("")}
        </ul>
      </div>

      <div class="lesson-block">
        <h4>Real-World Business Scenario</h4>
        <p style="font-size:0.92rem;color:var(--text-secondary)">${lesson.scenario}</p>
      </div>

      <div class="lesson-block">
        <h4>Step-by-Step Implementation Playbook</h4>
        <ol>
          ${lesson.steps.map((s) => `<li>${s}</li>`).join("")}
        </ol>
      </div>

      <div class="lesson-prompt-box">
        <div class="lesson-prompt-head">
          <strong>Copy-Ready Business Prompt Template</strong>
          <button type="button" class="btn btn-sky btn-sm" id="copyLessonPromptBtn">Copy Prompt</button>
        </div>
        <pre class="prompt-pre" id="lessonPromptContent"></pre>
      </div>

      <div class="lesson-block">
        <h4>Quick Knowledge Check</h4>
        <p style="font-size:0.92rem;font-weight:600;margin-bottom:0.35rem">${lesson.check.question}</p>
        <div id="lessonCheckOptions">
          ${lesson.check.options
            .map(
              (opt, idx) => `
            <button type="button" class="check-option" data-check-idx="${idx}">${opt}</button>
          `
            )
            .join("")}
        </div>
        <p class="check-feedback" id="lessonCheckFeedback" hidden></p>
      </div>
    `;

    document.getElementById("lessonPromptContent").textContent = lesson.prompt;

    document.getElementById("copyLessonPromptBtn").addEventListener("click", () => {
      copyText(lesson.prompt, "Lesson prompt copied!");
    });

    body.querySelectorAll("[data-check-idx]").forEach((optBtn) => {
      optBtn.addEventListener("click", () => {
        const chosen = Number(optBtn.dataset.checkIdx);
        const feedback = document.getElementById("lessonCheckFeedback");
        body.querySelectorAll("[data-check-idx]").forEach((b) => {
          b.classList.remove("correct", "wrong");
        });
        if (chosen === lesson.check.correctIndex) {
          optBtn.classList.add("correct");
          feedback.textContent = "Correct! " + lesson.check.explanation;
        } else {
          optBtn.classList.add("wrong");
          body.querySelector(`[data-check-idx="${lesson.check.correctIndex}"]`).classList.add("correct");
          feedback.textContent = "Not quite — " + lesson.check.explanation;
        }
        feedback.hidden = false;
      });
    });

    const toggleBtn = document.getElementById("lessonCompleteToggleBtn");
    toggleBtn.textContent = isDone ? "Mark as Incomplete" : "Mark Lesson Complete";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function initCurriculum() {
    document.querySelectorAll("#curriculumFilters .filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => setCurriculumFilter(btn.dataset.filter));
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      state.completedLessons = [];
      saveCompletedLessons();
      updateProgressUI();
      renderLessons();
      showToast("Learning progress reset.");
    });

    document.getElementById("lessonCompleteToggleBtn").addEventListener("click", () => {
      const id = state.activeLessonId;
      if (!id) return;
      const idx = state.completedLessons.indexOf(id);
      if (idx === -1) {
        state.completedLessons.push(id);
        showToast("Great job! Lesson marked complete.");
      } else {
        state.completedLessons.splice(idx, 1);
        showToast("Lesson marked incomplete.");
      }
      saveCompletedLessons();
      updateProgressUI();
      renderLessons();
      closeModal("lessonModal");
    });

    updateProgressUI();
    renderLessons();
  }

  /* ------------------------------------------------------------------------
     Interactive AI Business ROI Calculator
     ------------------------------------------------------------------------ */

  function updateCalculator() {
    const role = document.getElementById("calcRole").value;
    const team = Number(document.getElementById("calcTeam").value);
    const hoursPerPerson = Number(document.getElementById("calcHours").value);
    const rate = Number(document.getElementById("calcRate").value);
    const monthlyRev = Number(document.getElementById("calcRevenue").value);

    document.getElementById("calcTeamVal").textContent = `${team} ${team === 1 ? "person" : "people"}`;
    document.getElementById("calcHoursVal").textContent = `${hoursPerPerson} hrs/wk`;
    document.getElementById("calcRateVal").textContent = `$${rate}/hr`;

    const roleCompression = {
      owner: 0.4,
      marketer: 0.45,
      online: 0.42,
      offline: 0.36
    }[role] || 0.4;

    const revLiftRange = {
      owner: [0.05, 0.09],
      marketer: [0.08, 0.14],
      online: [0.09, 0.16],
      offline: [0.06, 0.11]
    }[role] || [0.06, 0.1];

    const totalWeeklyManual = team * hoursPerPerson;
    const weeklySaved = totalWeeklyManual * roleCompression;
    const weeklyAfterAi = totalWeeklyManual - weeklySaved;
    const monthlySaved = Math.round(weeklySaved * 4.33);
    const annualProductivity = weeklySaved * 50 * rate;

    const annualRevLow = monthlyRev * 12 * revLiftRange[0];
    const annualRevHigh = monthlyRev * 12 * revLiftRange[1];

    document.getElementById("resMonthlyHours").textContent = `${monthlySaved.toLocaleString("en-US")} hrs`;
    document.getElementById("resAnnualValue").textContent = formatCurrency(annualProductivity);
    document.getElementById("resRevenueLift").textContent = `+${formatCurrency(annualRevLow)} – ${formatCurrency(annualRevHigh)} / yr`;

    const paybackLabel = annualProductivity > 25000 ? "Est. ROI Payback: < 2 weeks" : "Est. ROI Payback: 2–4 weeks";
    document.getElementById("resPayback").textContent = paybackLabel;

    document.getElementById("barManualLabel").textContent = `${totalWeeklyManual} hrs/wk`;
    document.getElementById("barAiLabel").textContent = `${Math.round(weeklyAfterAi)} hrs/wk (-${Math.round(roleCompression * 100)}%)`;
    document.getElementById("barAi").style.width = `${Math.round((1 - roleCompression) * 100)}%`;

    const plan = DATA.calculatorPlans[role];
    document.getElementById("calcPlanTitle").textContent = plan.title;
    document.getElementById("calcPlanList").innerHTML = plan.steps.map((s) => `<li>${s}</li>`).join("");
  }

  function initCalculator() {
    ["calcRole", "calcTeam", "calcHours", "calcRate", "calcRevenue"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateCalculator);
      if (el) el.addEventListener("change", updateCalculator);
    });
    updateCalculator();
  }

  /* ------------------------------------------------------------------------
     Interactive AI Prompt Playbook Lab
     ------------------------------------------------------------------------ */

  function populateLabScenarios(role) {
    const select = document.getElementById("labScenario");
    const scenarios = DATA.promptLab[role] || [];
    select.innerHTML = scenarios
      .map((s, idx) => `<option value="${idx}">${s.label}</option>`)
      .join("");
    state.labScenarioIndex = 0;
    applyLabDefaults();
  }

  function applyLabDefaults() {
    const scenario = DATA.promptLab[state.labRole][state.labScenarioIndex];
    if (!scenario) return;
    document.getElementById("labBusiness").value = scenario.defaults.business;
    document.getElementById("labAudience").value = scenario.defaults.audience;
    document.getElementById("labGoal").value = scenario.defaults.goal;
    renderLabOutput();
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderLabOutput() {
    const scenario = DATA.promptLab[state.labRole][state.labScenarioIndex];
    if (!scenario) return;
    const b = document.getElementById("labBusiness").value.trim() || scenario.defaults.business;
    const a = document.getElementById("labAudience").value.trim() || scenario.defaults.audience;
    const g = document.getElementById("labGoal").value.trim() || scenario.defaults.goal;

    document.getElementById("labPromptText").textContent = scenario.buildPrompt(b, a, g);
    document.getElementById("labSampleContent").innerHTML = `
      <p style="font-size:0.82rem;color:#D4D4D8;margin-bottom:0.25rem">
        <strong>Tailored Context:</strong> ${escapeHtml(b)} · <em>Goal:</em> ${escapeHtml(g)}
      </p>
      ${scenario.sample}
    `;
  }

  function setLabRole(role) {
    state.labRole = role;
    document.querySelectorAll("#labRoleButtons .lab-role-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.labRole === role);
    });
    populateLabScenarios(role);
  }

  function initPromptLab() {
    document.querySelectorAll("#labRoleButtons .lab-role-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLabRole(btn.dataset.labRole));
    });

    document.getElementById("labScenario").addEventListener("change", (e) => {
      state.labScenarioIndex = Number(e.target.value);
      applyLabDefaults();
    });

    ["labBusiness", "labAudience", "labGoal"].forEach((id) => {
      document.getElementById(id).addEventListener("input", renderLabOutput);
    });

    document.querySelectorAll(".lab-mode-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const view = tab.dataset.labView;
        state.labView = view;
        document.querySelectorAll(".lab-mode-tab").forEach((t) => {
          const active = t.dataset.labView === view;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        document.getElementById("labPromptView").hidden = view !== "prompt";
        document.getElementById("labSampleView").hidden = view !== "sample";
      });
    });

    document.getElementById("copyLabPromptBtn").addEventListener("click", () => {
      const promptText = document.getElementById("labPromptText").textContent;
      copyText(promptText, "Structured business prompt copied!");
    });

    setLabRole("owner");
  }

  /* ------------------------------------------------------------------------
     2-Minute AI Readiness Assessment Quiz
     ------------------------------------------------------------------------ */

  function renderQuiz() {
    const container = document.getElementById("quizContainer");
    if (!container) return;

    const totalSteps = DATA.quiz.length;

    if (state.quizStep < totalSteps) {
      const q = DATA.quiz[state.quizStep];
      const pct = Math.round(((state.quizStep + 1) / totalSteps) * 100);

      container.innerHTML = `
        <div class="quiz-progress-row">
          <span>Question ${state.quizStep + 1} of ${totalSteps}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-bar-track">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
        <h3 class="quiz-question">${q.question}</h3>
        <div class="quiz-options">
          ${q.options
            .map(
              (opt, idx) => `
            <button type="button" class="quiz-option" data-quiz-opt="${idx}">${opt.label}</button>
          `
            )
            .join("")}
        </div>
      `;

      container.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = q.options[Number(btn.dataset.quizOpt)];
          state.quizAnswers.push(chosen);
          state.quizStep += 1;
          renderQuiz();
        });
      });
    } else {
      const chosenRole = state.quizAnswers[0]?.role || "owner";
      const totalScore = state.quizAnswers.reduce((acc, a) => acc + (a.points || 1), 0);
      const normalizedScore = Math.min(100, Math.round((totalScore / 12) * 100));

      let tier = "AI Explorer";
      let summary =
        "You have huge low-hanging ROI right in front of you. Start with 2 high-frequency no-code workflows to save 6–10 hours per week quickly.";
      if (normalizedScore >= 55 && normalizedScore < 78) {
        tier = "Workflow Builder";
        summary =
          "You already see AI's value—now it's time to turn ad-hoc prompts into repeatable brand, sales, and inventory playbooks.";
      } else if (normalizedScore >= 78) {
        tier = "Growth Operator";
        summary =
          "You're ready to standardize AI across your team with governance guardrails, funnel diagnostics, and revenue-lifting automations.";
      }

      const recLessons = DATA.lessons.filter((l) => l.role === chosenRole);

      container.innerHTML = `
        <div class="quiz-result-head">
          <div>
            <span class="section-tag">Your Readiness Profile</span>
            <h3>${tier} · ${DATA.roleLabels[chosenRole]} Track</h3>
          </div>
          <div class="score-ring">Readiness: ${normalizedScore}/100</div>
        </div>
        <p style="color:var(--text-secondary)">${summary}</p>

        <div class="rec-lessons">
          ${recLessons
            .map(
              (l) => `
            <div class="rec-lesson-row">
              <div>
                <strong>${l.title}</strong>
                <span>${l.stage} · ${l.duration}</span>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-quiz-open-lesson="${l.id}">Open Lesson</button>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="hero-cta-group" style="margin-bottom:0">
          <button type="button" class="btn btn-primary" id="quizUnlockKitBtn">
            Unlock My ${DATA.roleLabels[chosenRole]} Starter Kit
          </button>
          <button type="button" class="btn btn-secondary" id="quizRetakeBtn">Retake Quiz</button>
        </div>
      `;

      container.querySelectorAll("[data-quiz-open-lesson]").forEach((btn) => {
        btn.addEventListener("click", () => openLessonModal(btn.dataset.quizOpenLesson));
      });

      document.getElementById("quizUnlockKitBtn").addEventListener("click", () => openEnrollModal(chosenRole));
      document.getElementById("quizRetakeBtn").addEventListener("click", () => {
        state.quizStep = 0;
        state.quizAnswers = [];
        renderQuiz();
      });
    }
  }

  /* ------------------------------------------------------------------------
     FAQ Accordion
     ------------------------------------------------------------------------ */

  function initFaq() {
    const list = document.getElementById("faqList");
    if (!list) return;

    list.innerHTML = DATA.faqs
      .map(
        (item, idx) => `
      <div class="faq-item">
        <button
          type="button"
          class="faq-trigger"
          aria-expanded="${idx === 0 ? "true" : "false"}"
          aria-controls="faq-ans-${idx}"
        >
          <span>${item.q}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" id="faq-ans-${idx}" ${idx === 0 ? "" : "hidden"}>
          <p>${item.a}</p>
        </div>
      </div>
    `
      )
      .join("");

    list.querySelectorAll(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const expanded = trigger.getAttribute("aria-expanded") === "true";
        const answer = document.getElementById(trigger.getAttribute("aria-controls"));
        trigger.setAttribute("aria-expanded", String(!expanded));
        answer.hidden = expanded;
      });
    });
  }

  /* ------------------------------------------------------------------------
     Modals & Enrollment Starter Kit Flow
     ------------------------------------------------------------------------ */

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function openEnrollModal(defaultRole) {
    const modal = document.getElementById("enrollModal");
    const form = document.getElementById("enrollForm");
    const success = document.getElementById("enrollSuccess");
    const errorEl = document.getElementById("enrollError");
    const roleSelect = document.getElementById("enrollRole");

    if (defaultRole && roleSelect) roleSelect.value = defaultRole;
    form.hidden = false;
    success.hidden = true;
    errorEl.hidden = true;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function initModals() {
    document.querySelectorAll("[data-open-enroll]").forEach((btn) => {
      btn.addEventListener("click", () => openEnrollModal(state.activeTrack));
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("lessonModal");
        closeModal("enrollModal");
      }
    });

    const form = document.getElementById("enrollForm");
    let enrolledRole = "owner";

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("enrollName").value.trim();
      const email = document.getElementById("enrollEmail").value.trim();
      const role = document.getElementById("enrollRole").value;
      const goal = document.getElementById("enrollGoal").value.trim();
      const errorEl = document.getElementById("enrollError");

      if (!name || name.length < 2) {
        errorEl.textContent = "Please enter your name so we can personalize your starter kit.";
        errorEl.hidden = false;
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = "Please enter a valid email address.";
        errorEl.hidden = false;
        return;
      }

      errorEl.hidden = true;
      enrolledRole = role;

      const plan = DATA.calculatorPlans[role];
      const lessons = DATA.lessons.filter((l) => l.role === role);

      document.getElementById("enrollSuccessHeading").textContent = `Welcome, ${name}! Your ${DATA.roleLabels[role]} Starter Kit Is Ready`;
      document.getElementById("enrollSuccessSub").textContent = goal
        ? `Customized around your 90-day priority: "${goal}".`
        : `We've pre-selected your top 3 lessons and 30-day roadmap below.`;

      document.getElementById("enrollKitPreview").innerHTML = `
        <strong>${plan.title}</strong>
        <ul>
          ${plan.steps.map((s) => `<li>${s}</li>`).join("")}
        </ul>
        <strong style="display:block;margin-top:0.85rem">Your First 3 Recommended Lessons</strong>
        <ul>
          ${lessons.map((l) => `<li>${l.title} (${l.duration})</li>`).join("")}
        </ul>
      `;

      form.hidden = true;
      document.getElementById("enrollSuccess").hidden = false;
      showToast("Starter Kit unlocked!");
    });

    document.getElementById("enrollJumpCurriculum").addEventListener("click", () => {
      closeModal("enrollModal");
      setCurriculumFilter(enrolledRole);
      renderTrackPanel(enrolledRole);
      setLabRole(enrolledRole);
      document.getElementById("curriculum").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ------------------------------------------------------------------------
     Initialize App
     ------------------------------------------------------------------------ */

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initMobileNav();
    initTracksAndRoleJumps();
    initCurriculum();
    initCalculator();
    initPromptLab();
    renderQuiz();
    initFaq();
    initModals();
  });
})();
