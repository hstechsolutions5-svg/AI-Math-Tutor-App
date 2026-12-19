/* =========================================================
   Math Dost v2.0 - Expression Solver Module
   Safe recursive-descent BODMAS parser (zero eval/Function),
   4-language step builder (Roman Urdu, Sindhi, Punjabi, English),
   touch operator pad, Compare All toggle & optional Free AI step
   ========================================================= */

window.MathDost = window.MathDost || {};

MathDost.SolverCore = (function () {
    const ALLOWED_CHAR_RE = /^[0-9+\-−×÷*/().\s]*$/;

    function normalizeExpression(raw) {
        return String(raw || "")
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .trim();
    }

    function sanitizeMathText(text) {
        return String(text || "").replace(/[^0-9+\-−×÷*/().\s]/g, "");
    }

    function evaluateExpression(raw) {
        const expr = normalizeExpression(raw);
        if (!expr || !/^[0-9+\-*/().\s]+$/.test(expr)) {
            throw new Error("Invalid");
        }

        const tokens = [];
        let i = 0;

        while (i < expr.length) {
            const ch = expr[i];
            if (/\s/.test(ch)) {
                i++;
                continue;
            }
            if (/[0-9.]/.test(ch)) {
                let num = "";
                let dots = 0;
                while (i < expr.length && /[0-9.]/.test(expr[i])) {
                    if (expr[i] === ".") dots++;
                    if (dots > 1) throw new Error("Decimal");
                    num += expr[i++];
                }
                if (num === ".") throw new Error("Decimal");
                const parsed = Number(num);
                if (!Number.isFinite(parsed)) throw new Error("Decimal");
                tokens.push({ type: "num", value: parsed });
                continue;
            }
            if ("+-*/()".includes(ch)) {
                tokens.push({ type: "op", value: ch });
                i++;
                continue;
            }
            throw new Error("Token");
        }

        let pos = 0;
        const peek = () => tokens[pos];
        const consume = () => tokens[pos++];

        function parseExpr() {
            let val = parseTerm();
            while (peek() && (peek().value === "+" || peek().value === "-")) {
                const op = consume().value;
                const right = parseTerm();
                val = op === "+" ? val + right : val - right;
            }
            return val;
        }

        function parseTerm() {
            let val = parseFactor();
            while (peek() && (peek().value === "*" || peek().value === "/")) {
                const op = consume().value;
                const right = parseFactor();
                if (op === "/" && right === 0) throw new Error("Zero");
                val = op === "*" ? val * right : val / right;
            }
            return val;
        }

        function parseFactor() {
            const tok = peek();
            if (!tok) throw new Error("End");
            if (tok.value === "+") {
                consume();
                return parseFactor();
            }
            if (tok.value === "-") {
                consume();
                return -parseFactor();
            }
            if (tok.value === "(") {
                consume();
                const val = parseExpr();
                if (!peek() || peek().value !== ")") throw new Error("Paren");
                consume();
                return val;
            }
            if (tok.type === "num" && Number.isFinite(tok.value)) {
                consume();
                return tok.value;
            }
            throw new Error("Factor");
        }

        const result = parseExpr();
        if (pos !== tokens.length || !Number.isFinite(result)) {
            throw new Error("Trailing");
        }
        return Math.round(result * 1e10) / 1e10;
    }

    function buildSmartSteps(raw, answer) {
        const normalized = normalizeExpression(raw);
        const isoRaw = `\u2066${raw}\u2069`;
        const isoAns = `\u2066${answer}\u2069`;
        const m = normalized.match(/^(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)$/);

        if (!m) {
            return {
                roman_ur:
                    `1. Sawal: ${raw}\n` +
                    `2. Brackets aur nishanon (BODMAS) ke mutabiq hisaab kiya.\n` +
                    `3. Final jawab: ${answer} 🎉`,
                sd:
                    `1. سوال: ${isoRaw}\n` +
                    `2. بريڪيٽن ۽ نشانن (BODMAS) جي ترتيب مطابق حساب ڪيو ويو.\n` +
                    `3. آخري جواب: ${isoAns} 🎉`,
                pa:
                    `1. سوال: ${isoRaw}\n` +
                    `2. بریکٹاں تے نشاناں (BODMAS) دی ترتیب نال حساب کیتا گیا۔\n` +
                    `3. آخری جواب: ${isoAns} 🎉`,
                en:
                    `1. Expression: ${raw}\n` +
                    `2. Calculated step by step following operator order (BODMAS).\n` +
                    `3. Final answer: ${answer} 🎉`
            };
        }

        const [, a, op, b] = m;
        const isoA = `\u2066${a}\u2069`;
        const isoB = `\u2066${b}\u2069`;

        const map = {
            "+": {
                roman_ur:
                    `1. Pehla number ${a} hai.\n` +
                    `2. Beech mein (+) jama (addition) ka nishan hai.\n` +
                    `3. Doosra number ${b} hai — ${a} aur ${b} ko jama kiya.\n` +
                    `4. Jawab: ${answer} 🎉`,
                sd:
                    `1. پهريون انگ ${isoA} آهي.\n` +
                    `2. وچ ۾ (+) جوڙ (addition) جو نشان آهي.\n` +
                    `3. ٻيو انگ ${isoB} آهي — ٻنهي کي گڏ ڪيو ويو.\n` +
                    `4. جواب: ${isoAns} 🎉`,
                pa:
                    `1. پہلا نمبر ${isoA} اے۔\n` +
                    `2. وچ (+) جوڑ (addition) دا نشان اے۔\n` +
                    `3. دوجا نمبر ${isoB} اے — دوواں نوں اکٹھا کیتا۔\n` +
                    `4. جواب: ${isoAns} 🎉`,
                en:
                    `1. First number is ${a}.\n` +
                    `2. Operator is (+) Addition.\n` +
                    `3. Second number is ${b} — we add ${a} and ${b} together.\n` +
                    `4. Answer: ${answer} 🎉`
            },
            "-": {
                roman_ur:
                    `1. Pehla number ${a} hai.\n` +
                    `2. Beech mein (-) tafreeq (subtraction) ka nishan hai.\n` +
                    `3. ${a} mein se ${b} ko kam (minus) kiya.\n` +
                    `4. Jawab: ${answer} 🎉`,
                sd:
                    `1. پهريون انگ ${isoA} آهي.\n` +
                    `2. وچ ۾ (-) گهٽائڻ (subtraction) جو نشان آهي.\n` +
                    `3. ${isoA} مان ${isoB} گهٽايو ويو.\n` +
                    `4. جواب: ${isoAns} 🎉`,
                pa:
                    `1. پہلا نمبر ${isoA} اے۔\n` +
                    `2. وچ (-) گھٹاو (subtraction) دا نشان اے۔\n` +
                    `3. ${isoA} چوں ${isoB} گھٹایا گیا۔\n` +
                    `4. جواب: ${isoAns} 🎉`,
                en:
                    `1. First number is ${a}.\n` +
                    `2. Operator is (-) Subtraction.\n` +
                    `3. We subtract ${b} from ${a}.\n` +
                    `4. Answer: ${answer} 🎉`
            },
            "*": {
                roman_ur:
                    `1. Pehla number ${a} hai.\n` +
                    `2. Beech mein (×) zarb (multiplication) ka nishan hai.\n` +
                    `3. Doosra number ${b} hai — yani ${a} ko ${b} baar jama karna hai.\n` +
                    `4. Jawab: ${answer} 🎉`,
                sd:
                    `1. پهريون انگ ${isoA} آهي.\n` +
                    `2. وچ ۾ (×) ضرب (multiplication) جو نشان آهي.\n` +
                    `3. ٻيو انگ ${isoB} آهي — يعني ${isoA} کي ${isoB} دفعا جوڙيو.\n` +
                    `4. جواب: ${isoAns} 🎉`,
                pa:
                    `1. پہلا نمبر ${isoA} اے۔\n` +
                    `2. وچ (×) ضرب (multiplication) دا نشان اے۔\n` +
                    `3. دوجا نمبر ${isoB} اے — یعنی ${isoA} نوں ${isoB} واری جوڑنا اے۔\n` +
                    `4. جواب: ${isoAns} 🎉`,
                en:
                    `1. First number is ${a}.\n` +
                    `2. Operator is (×) Multiplication.\n` +
                    `3. Second number is ${b} — this means adding ${a} a total of ${b} times.\n` +
                    `4. Answer: ${answer} 🎉`
            },
            "/": {
                roman_ur:
                    `1. Pehla number ${a} hai.\n` +
                    `2. Beech mein (÷) taqseem (division) ka nishan hai.\n` +
                    `3. ${a} ko ${b} barabar hisson mein taqseem kiya.\n` +
                    `4. Har hissa: ${answer} 🎉`,
                sd:
                    `1. پهريون انگ ${isoA} آهي.\n` +
                    `2. وچ ۾ (÷) ورهاڱي (division) جو نشان آهي.\n` +
                    `3. ${isoA} کي ${isoB} برابر حصن ۾ ورهايو ويو.\n` +
                    `4. هر حصو: ${isoAns} 🎉`,
                pa:
                    `1. پہلا نمبر ${isoA} اے۔\n` +
                    `2. وچ (÷) ونڈ (division) دا نشان اے۔\n` +
                    `3. ${isoA} نوں ${isoB} برابر حصیاں چ ونڈیا۔\n` +
                    `4. ہر حصّہ: ${isoAns} 🎉`,
                en:
                    `1. First number is ${a}.\n` +
                    `2. Operator is (÷) Division.\n` +
                    `3. We split ${a} into ${b} equal parts.\n` +
                    `4. Each part is: ${answer} 🎉`
            }
        };

        return map[op];
    }

    return {
        ALLOWED_CHAR_RE,
        normalizeExpression,
        sanitizeMathText,
        evaluateExpression,
        buildSmartSteps
    };
})();

MathDost.initSolver = function () {
    const core = MathDost.SolverCore;
    const mathInput = document.getElementById("mathInput");
    const mathAlert = document.getElementById("mathAlert");
    const answerBanner = document.getElementById("answerBanner");
    const answerText = document.getElementById("answerText");
    const answerSourcePill = document.getElementById("answerSourcePill");
    const stepsToolbar = document.getElementById("stepsToolbar");
    const compareLangsBtn = document.getElementById("compareLangsBtn");
    const aiExplainStatus = document.getElementById("aiExplainStatus");
    const stepsGrid = document.getElementById("stepsGrid");
    const aiStepCard = document.getElementById("aiStepCard");
    const aiStepText = document.getElementById("aiStepText");
    const aiStepBadge = document.getElementById("aiStepBadge");

    let compareAll = false;
    let lastSolved = null;
    let aiRequestId = 0;

    function showAlert(msg) {
        mathAlert.textContent = msg;
        mathAlert.style.display = "block";
    }

    function hideAlert() {
        mathAlert.textContent = "";
        mathAlert.style.display = "none";
    }

    function updateStepVisibility() {
        const lang = MathDost.i18n.getLang();
        const s = MathDost.i18n.t();

        stepsGrid.classList.toggle("single-mode", !compareAll);
        stepsGrid.classList.toggle("compare-mode", compareAll);
        compareLangsBtn.textContent = compareAll ? s.solver.singleView : s.solver.compareAll;

        stepsGrid.querySelectorAll("[data-card-lang]").forEach((card) => {
            const cardLang = card.dataset.cardLang;
            const show = compareAll || cardLang === lang;
            card.hidden = !show;
            card.classList.toggle("featured", !compareAll && cardLang === lang);
        });

        if (lastSolved) {
            answerText.textContent = `${s.solver.answerPrefix} ${MathDost.utils.isolateLtr(lastSolved.raw + " = " + lastSolved.answer)}`;
            if (MathDost.utils.isRtl(lang)) {
                aiStepText.classList.add("rtl-block");
                aiStepText.dir = "rtl";
            } else {
                aiStepText.classList.remove("rtl-block");
                aiStepText.dir = "ltr";
            }
        }
    }

    function requestAiEnrichment(raw, answer, lang) {
        const reqId = ++aiRequestId;
        const s = MathDost.i18n.t();

        if (!MathDost.AI || !MathDost.AI.isOnlineEnabled()) {
            aiStepCard.hidden = true;
            aiExplainStatus.textContent = "";
            answerSourcePill.textContent = s.ai.verifiedBadge;
            answerSourcePill.className = "source-pill";
            return;
        }

        aiExplainStatus.textContent = s.ai.explaining;
        aiStepCard.hidden = true;

        MathDost.AI.explainExpression(raw, answer, lang)
            .then((text) => {
                if (reqId !== aiRequestId) return;
                if (text) {
                    aiExplainStatus.textContent = "";
                    aiStepText.textContent = text;
                    aiStepBadge.textContent = s.ai.aiBadge;
                    answerSourcePill.textContent = s.ai.verifiedAiBadge;
                    answerSourcePill.className = "source-pill ai";
                    aiStepCard.hidden = false;
                } else {
                    aiExplainStatus.textContent = s.ai.fallbackNotice;
                    answerSourcePill.textContent = s.ai.verifiedBadge;
                    answerSourcePill.className = "source-pill";
                }
            })
            .catch(() => {
                if (reqId !== aiRequestId) return;
                aiExplainStatus.textContent = s.ai.fallbackNotice;
                answerSourcePill.textContent = s.ai.verifiedBadge;
                answerSourcePill.className = "source-pill";
            });
    }

    function solveMath() {
        const s = MathDost.i18n.t();
        const raw = mathInput.value.trim();

        if (!raw) {
            showAlert(s.solver.alertEmpty);
            return;
        }

        try {
            const answer = core.evaluateExpression(raw);
            hideAlert();
            lastSolved = { raw, answer };

            const steps = core.buildSmartSteps(raw, answer);
            document.getElementById("stepRoman").textContent = steps.roman_ur;
            document.getElementById("stepSindhi").textContent = steps.sd;
            document.getElementById("stepPunjabi").textContent = steps.pa;
            document.getElementById("stepEnglish").textContent = steps.en;

            answerBanner.hidden = false;
            stepsToolbar.hidden = false;
            stepsGrid.hidden = false;
            updateStepVisibility();
            requestAiEnrichment(raw, answer, MathDost.i18n.getLang());
        } catch (err) {
            lastSolved = null;
            aiRequestId++;
            answerBanner.hidden = true;
            stepsToolbar.hidden = true;
            stepsGrid.hidden = true;
            aiStepCard.hidden = true;
            aiExplainStatus.textContent = "";
            showAlert(err.message === "Zero" ? s.solver.alertZero : s.solver.alertInvalid);
        }
    }

    // Multi-layer sanitization listeners
    mathInput.addEventListener("beforeinput", (e) => {
        if (e.data && !core.ALLOWED_CHAR_RE.test(e.data)) {
            e.preventDefault();
            showAlert(MathDost.i18n.t().solver.alertAlpha);
        } else {
            hideAlert();
        }
    });

    mathInput.addEventListener("paste", (e) => {
        e.preventDefault();
        const pasted = (e.clipboardData || window.clipboardData).getData("text");
        const clean = core.sanitizeMathText(pasted);
        const start = mathInput.selectionStart ?? mathInput.value.length;
        const end = mathInput.selectionEnd ?? mathInput.value.length;
        mathInput.setRangeText(clean, start, end, "end");

        if (pasted !== clean) {
            showAlert(MathDost.i18n.t().solver.alertPaste);
        } else {
            hideAlert();
        }
    });

    mathInput.addEventListener("input", () => {
        const clean = core.sanitizeMathText(mathInput.value);
        if (clean !== mathInput.value) {
            mathInput.value = clean;
            showAlert(MathDost.i18n.t().solver.alertOnlySigns);
        }
    });

    mathInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            solveMath();
        }
    });

    // Operator pad inserts math signs at cursor position
    document.getElementById("operatorPad").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-insert]");
        if (!btn) return;
        const symbol = btn.dataset.insert;
        const start = mathInput.selectionStart ?? mathInput.value.length;
        const end = mathInput.selectionEnd ?? mathInput.value.length;
        mathInput.setRangeText(symbol, start, end, "end");
        mathInput.focus();
        hideAlert();
    });

    document.getElementById("solveBtn").addEventListener("click", solveMath);

    document.getElementById("clearBtn").addEventListener("click", () => {
        lastSolved = null;
        aiRequestId++;
        mathInput.value = "";
        hideAlert();
        answerBanner.hidden = true;
        stepsToolbar.hidden = true;
        stepsGrid.hidden = true;
        aiStepCard.hidden = true;
        aiExplainStatus.textContent = "";
        mathInput.focus();
    });

    document.getElementById("presetChips").addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        mathInput.value = btn.dataset.expr;
        solveMath();
    });

    compareLangsBtn.addEventListener("click", () => {
        compareAll = !compareAll;
        updateStepVisibility();
    });

    MathDost.i18n.onChange(() => {
        updateStepVisibility();
        if (lastSolved) {
            requestAiEnrichment(lastSolved.raw, lastSolved.answer, MathDost.i18n.getLang());
        }
    });
};
