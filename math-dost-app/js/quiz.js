/* =========================================================
   Math Dost v2.0 - Quiz Module (Max Score: 100)
   Fixes QA-02 (timeout cleanup on category switch) and
   QA-03 (no auto-focus scroll jump on initial load)
   Uses safe DOM creation (zero innerHTML)
   ========================================================= */

window.MathDost = window.MathDost || {};

MathDost.initQuiz = function () {
    const { quizBanks } = MathDost.data;
    const { isRtl, isolateLtr } = MathDost.utils;

    let currentQuizCat = "all";
    let activeQuiz = [];
    let qIndex = 0;
    let score = 0;
    let pointsPerQ = 5;
    let advanceTimer = null;

    const quizArea = document.getElementById("quizArea");
    const quizButtons = document.getElementById("quizButtons");

    function clearPendingAdvance() {
        if (advanceTimer !== null) {
            clearTimeout(advanceTimer);
            advanceTimer = null;
        }
    }

    function startQuiz(cat = currentQuizCat, autoFocus = false) {
        clearPendingAdvance();
        currentQuizCat = cat;

        quizButtons.querySelectorAll(".quiz-cat-btn").forEach((btn) => {
            btn.classList.toggle("active", btn.dataset.cat === cat);
        });

        if (cat === "all") {
            activeQuiz = [
                ...quizBanks.addition.slice(0, 5),
                ...quizBanks.subtraction.slice(0, 5),
                ...quizBanks.multiplication.slice(0, 5),
                ...quizBanks.division.slice(0, 5)
            ];
            pointsPerQ = 5;
        } else {
            activeQuiz = [...quizBanks[cat]];
            pointsPerQ = 10;
        }

        qIndex = 0;
        score = 0;
        renderQuestion(autoFocus);
    }

    function renderQuestion(autoFocus = false) {
        const s = MathDost.i18n.t();
        const rtl = isRtl(MathDost.i18n.getLang());
        quizArea.replaceChildren();

        if (qIndex >= activeQuiz.length) {
            const h = document.createElement("h3");
            h.dir = rtl ? "rtl" : "ltr";
            h.textContent = s.quiz.doneTitle;

            const p = document.createElement("p");
            p.className = "quiz-final-score";
            p.dir = rtl ? "rtl" : "ltr";
            p.textContent = s.quiz.finalScore(score);

            const retry = document.createElement("button");
            retry.type = "button";
            retry.className = "btn-solve";
            retry.textContent = s.quiz.playAgain;
            retry.addEventListener("click", () => startQuiz(currentQuizCat, true));

            quizArea.append(h, p, retry);
            return;
        }

        const [expr, ans] = activeQuiz[qIndex];

        const bar = document.createElement("div");
        bar.className = "score-bar";
        bar.dir = rtl ? "rtl" : "ltr";

        const progressSpan = document.createElement("span");
        progressSpan.textContent = s.quiz.questionProgress(qIndex + 1, activeQuiz.length);

        const scoreSpan = document.createElement("span");
        scoreSpan.textContent = s.quiz.scoreProgress(score, pointsPerQ);

        bar.append(progressSpan, scoreSpan);

        const qPara = document.createElement("p");
        qPara.className = "quiz-question";
        const qStrong = document.createElement("strong");
        qStrong.className = "ltr-math";
        qStrong.textContent = `${expr} = ?`;
        qPara.appendChild(qStrong);

        const row = document.createElement("div");
        row.className = "quiz-row";

        const qInput = document.createElement("input");
        qInput.type = "number";
        qInput.id = "quizAnswer";
        qInput.placeholder = s.quiz.placeholder;
        qInput.autocomplete = "off";

        const qBtn = document.createElement("button");
        qBtn.type = "button";
        qBtn.className = "btn-solve";
        qBtn.id = "submitQuizBtn";
        qBtn.textContent = s.quiz.submitBtn;

        row.append(qInput, qBtn);

        const qFb = document.createElement("div");
        qFb.className = "feedback";
        qFb.id = "quizFeedback";
        qFb.dir = rtl ? "rtl" : "ltr";

        quizArea.append(bar, qPara, row, qFb);

        const submit = () => {
            const curS = MathDost.i18n.t();
            if (qInput.value === "") {
                qFb.textContent = curS.quiz.emptyAlert;
                qFb.className = "feedback bad";
                return;
            }
            const correct = Number(qInput.value) === ans;
            if (correct) score += pointsPerQ;

            qFb.textContent = correct
                ? curS.quiz.correctMsg(pointsPerQ)
                : curS.quiz.wrongMsg(rtl ? isolateLtr(ans) : ans);
            qFb.className = correct ? "feedback ok" : "feedback bad";
            qInput.disabled = true;
            qBtn.disabled = true;

            clearPendingAdvance();
            advanceTimer = setTimeout(() => {
                advanceTimer = null;
                qIndex++;
                renderQuestion(true);
            }, 850);
        };

        qBtn.addEventListener("click", submit);
        qInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") submit();
        });

        if (autoFocus) {
            qInput.focus();
        }
    }

    quizButtons.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-cat]");
        if (!btn) return;
        startQuiz(btn.dataset.cat, true);
    });

    MathDost.i18n.onChange(() => {
        renderQuestion(false);
    });

    // Auto-load All (20) without stealing focus on page load (QA-03)
    startQuiz("all", false);
};
