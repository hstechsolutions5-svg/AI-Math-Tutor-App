/* =========================================================
   Math Dost v2.0 - Learn & Practice Module
   Displays single active-language lessons, Tables (2–10),
   and generates 3 unique practice drills with safe DOM APIs
   ========================================================= */

window.MathDost = window.MathDost || {};

MathDost.initLearn = function () {
    const { topicLessons } = MathDost.data;
    const { randInt, isRtl, isolateLtr } = MathDost.utils;

    let currentTopic = "addition";
    let currentTable = 2;

    const lessonTitle = document.getElementById("lessonTitle");
    const lessonText = document.getElementById("lessonText");
    const practiceList = document.getElementById("practiceList");
    const tableControls = document.getElementById("tableControls");
    const tableBadge = document.getElementById("tableBadge");
    const prevTableBtn = document.getElementById("prevTableBtn");
    const nextTableBtn = document.getElementById("nextTableBtn");
    const tableJump = document.getElementById("tableJump");

    // Build jump buttons for Tables 2–10
    for (let t = 2; t <= 10; t++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "table-num-btn";
        b.textContent = String(t);
        b.dataset.table = String(t);
        tableJump.appendChild(b);
    }

    function renderLessonView() {
        const lang = MathDost.i18n.getLang();
        const s = MathDost.i18n.t();
        const rtl = isRtl(lang);

        lessonTitle.dir = rtl ? "rtl" : "ltr";
        lessonText.dir = rtl ? "rtl" : "ltr";
        lessonText.classList.toggle("rtl-block", rtl);

        if (currentTopic === "tables") {
            tableControls.hidden = false;
            currentTable = Math.max(2, Math.min(10, currentTable));

            lessonTitle.textContent = s.learn.tableTitle(currentTable);
            tableBadge.textContent = s.learn.tableBadge(currentTable);
            prevTableBtn.disabled = currentTable <= 2;
            nextTableBtn.disabled = currentTable >= 10;

            tableJump.querySelectorAll(".table-num-btn").forEach((btn) => {
                btn.classList.toggle("active", Number(btn.dataset.table) === currentTable);
            });

            const lines = Array.from({ length: 10 }, (_, i) => {
                const eq = `${currentTable} × ${i + 1} = ${currentTable * (i + 1)}`;
                return rtl ? isolateLtr(eq) : eq;
            });
            const nextNum = Math.min(10, currentTable + 1);
            lessonText.textContent = `${lines.join("\n")}\n\n${s.learn.tableTip(currentTable, nextNum)}`;
        } else {
            tableControls.hidden = true;
            const data = topicLessons[currentTopic];
            lessonTitle.textContent = data.title[lang];
            lessonText.textContent = data.lesson[lang];
        }
    }

    function buildExplanation(lang, kind, a, b, ans) {
        const iso = isolateLtr;
        if (kind === "addition") {
            return {
                roman_ur: `${a} mein ${b} jama karein to ${ans} hota hai.`,
                sd: `${iso(a)} ۾ ${iso(b)} جوڙڻ سان ${iso(ans)} ٿين ٿا.`,
                pa: `${iso(a)} چ ${iso(b)} جوڑو تاں ${iso(ans)} بندے نیں۔`,
                en: `Adding ${a} and ${b} gives ${ans}.`
            }[lang];
        }
        if (kind === "subtraction") {
            return {
                roman_ur: `${a} mein se ${b} nikalne par ${ans} bachte hain.`,
                sd: `${iso(a)} مان ${iso(b)} ڪڍڻ سان ${iso(ans)} بچن ٿا.`,
                pa: `${iso(a)} چوں ${iso(b)} کڈھیے تاں ${iso(ans)} بچدے نیں۔`,
                en: `Taking ${b} away from ${a} leaves ${ans}.`
            }[lang];
        }
        if (kind === "multiplication" || kind === "tables") {
            return {
                roman_ur: `${a} ko ${b} baar jama karein to ${ans} hota hai.`,
                sd: `${iso(a + " × " + b + " = " + ans)}.`,
                pa: `${iso(a + " × " + b + " = " + ans)}۔`,
                en: `${a} times ${b} equals ${ans}.`
            }[lang];
        }
        if (kind === "division") {
            return {
                roman_ur: `${b} × ${ans} = ${a}, is liye jawab ${ans}.`,
                sd: `${iso(b + " × " + ans + " = " + a)}، ان ڪري جواب ${iso(ans)}.`,
                pa: `${iso(b + " × " + ans + " = " + a)}، ایس لئی جواب ${iso(ans)}۔`,
                en: `${b} × ${ans} = ${a}, so the answer is ${ans}.`
            }[lang];
        }
        return {
            roman_ur: `${a} ÷ ${b} = ${ans}.`,
            sd: `${iso(a + " ÷ " + b + " = " + ans)}.`,
            pa: `${iso(a + " ÷ " + b + " = " + ans)}۔`,
            en: `${a} ÷ ${b} = ${ans}.`
        }[lang];
    }

    function generatePracticeSet(topic) {
        const lang = MathDost.i18n.getLang();
        const s = MathDost.i18n.t();
        const set = [];
        const seen = new Set();

        while (set.length < 3) {
            let item;
            if (topic === "addition") {
                const a = randInt(2, 25);
                const b = randInt(2, 20);
                const ans = a + b;
                item = { q: `${a} + ${b}`, ans, exp: buildExplanation(lang, "addition", a, b, ans) };
            } else if (topic === "subtraction") {
                const b = randInt(2, 15);
                const a = randInt(b + 2, 35);
                const ans = a - b;
                item = { q: `${a} - ${b}`, ans, exp: buildExplanation(lang, "subtraction", a, b, ans) };
            } else if (topic === "multiplication") {
                const a = randInt(2, 10);
                const b = randInt(2, 10);
                const ans = a * b;
                item = { q: `${a} × ${b}`, ans, exp: buildExplanation(lang, "multiplication", a, b, ans) };
            } else if (topic === "division") {
                const b = randInt(2, 9);
                const ans = randInt(2, 10);
                const a = b * ans;
                item = { q: `${a} ÷ ${b}`, ans, exp: buildExplanation(lang, "division", a, b, ans) };
            } else if (topic === "tables") {
                const m = randInt(1, 10);
                const ans = currentTable * m;
                item = { q: `${currentTable} × ${m}`, ans, exp: buildExplanation(lang, "tables", currentTable, m, ans) };
            } else {
                const denom = [2, 4][randInt(0, 1)];
                const ans = randInt(2, 9);
                const whole = ans * denom;
                item = {
                    q: s.learn.fractionPrompt(whole, denom),
                    ans,
                    exp: buildExplanation(lang, "fractions", whole, denom, ans)
                };
            }

            if (!seen.has(item.q)) {
                seen.add(item.q);
                set.push(item);
            }
        }
        return set;
    }

    function renderPractice() {
        const lang = MathDost.i18n.getLang();
        const s = MathDost.i18n.t();
        const rtl = isRtl(lang);
        const items = generatePracticeSet(currentTopic);

        practiceList.replaceChildren();

        items.forEach((item, idx) => {
            const box = document.createElement("div");
            box.className = "practice-item";

            const label = document.createElement("strong");
            label.dir = rtl ? "rtl" : "ltr";
            label.textContent = s.learn.practiceLabel(idx + 1, item.q);

            const row = document.createElement("div");
            row.className = "practice-row";

            const inp = document.createElement("input");
            inp.type = "number";
            inp.placeholder = s.learn.answerPlaceholder;
            inp.setAttribute("aria-label", `Practice answer ${idx + 1}`);

            const checkBtn = document.createElement("button");
            checkBtn.type = "button";
            checkBtn.className = "btn-secondary btn-sm";
            checkBtn.textContent = s.learn.checkBtn;

            const fb = document.createElement("div");
            fb.className = "practice-feedback";
            fb.dir = rtl ? "rtl" : "ltr";

            const verify = () => {
                const curS = MathDost.i18n.t();
                if (inp.value === "") {
                    fb.textContent = curS.learn.emptyAlert;
                    fb.className = "practice-feedback bad";
                    return;
                }
                if (Number(inp.value) === item.ans) {
                    fb.textContent = curS.learn.correctMsg(item.exp);
                    fb.className = "practice-feedback ok";
                } else {
                    fb.textContent = curS.learn.wrongMsg(item.exp);
                    fb.className = "practice-feedback bad";
                }
            };

            checkBtn.addEventListener("click", verify);
            inp.addEventListener("keydown", (ev) => {
                if (ev.key === "Enter") verify();
            });

            row.append(inp, checkBtn);
            box.append(label, row, fb);
            practiceList.appendChild(box);
        });
    }

    // Event listeners
    prevTableBtn.addEventListener("click", () => {
        currentTable = Math.max(2, currentTable - 1);
        renderLessonView();
        renderPractice();
    });

    nextTableBtn.addEventListener("click", () => {
        currentTable = Math.min(10, currentTable + 1);
        renderLessonView();
        renderPractice();
    });

    tableJump.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-table]");
        if (!btn) return;
        currentTable = Number(btn.dataset.table);
        renderLessonView();
        renderPractice();
    });

    document.getElementById("topicButtons").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-topic]");
        if (!btn) return;
        currentTopic = btn.dataset.topic;
        document.querySelectorAll("#topicButtons button").forEach((b) => {
            b.classList.remove("active");
        });
        btn.classList.add("active");
        renderLessonView();
        renderPractice();
    });

    document.getElementById("newPracticeBtn").addEventListener("click", renderPractice);

    MathDost.i18n.onChange(() => {
        renderLessonView();
        renderPractice();
    });

    // Auto-load Addition immediately so Learn & Practice is ready on first visit
    renderLessonView();
    renderPractice();
};
