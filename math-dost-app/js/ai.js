/* =========================================================
   Math Dost v2.0 - Free AI Tutor Connector & Chat Module
   Supports 3 modes:
     1. offline (default) - Built-in smart multilingual fallback
     2. proxy - POST /api/ai-tutor (keys kept server-side)
     3. custom - User-entered OpenAI-compatible endpoint/key
        stored strictly in sessionStorage (tab-scoped)
   ========================================================= */

window.MathDost = window.MathDost || {};

MathDost.AI = (function () {
    const SETTINGS_KEY = "mathdost_ai_cfg_session_v2";
    const MAX_HISTORY = 8;

    const LANG_INSTRUCTIONS = {
        roman_ur: "Reply strictly in simple, friendly Roman Urdu (using English alphabet letters).",
        sd: "Reply strictly in simple, warm Sindhi script (سنڌي).",
        pa: "Reply strictly in simple, warm Pakistani Punjabi Shahmukhi script (پنجابی). Do NOT use Gurmukhi.",
        en: "Reply strictly in simple, clear English suitable for ages 6-12."
    };

    const defaultSettings = {
        mode: "offline",
        endpoint: "",
        model: "",
        apiKey: ""
    };

    let settings = loadSettings();
    let history = [];

    function loadSettings() {
        try {
            const raw = sessionStorage.getItem(SETTINGS_KEY);
            if (!raw) return { ...defaultSettings };
            const parsed = JSON.parse(raw);
            return {
                mode: ["offline", "proxy", "custom"].includes(parsed.mode) ? parsed.mode : "offline",
                endpoint: typeof parsed.endpoint === "string" ? parsed.endpoint.trim() : "",
                model: typeof parsed.model === "string" ? parsed.model.trim() : "",
                apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey.trim() : ""
            };
        } catch (_err) {
            return { ...defaultSettings };
        }
    }

    function saveSettings(next) {
        settings = {
            mode: ["offline", "proxy", "custom"].includes(next.mode) ? next.mode : "offline",
            endpoint: (next.endpoint || "").trim(),
            model: (next.model || "").trim(),
            apiKey: (next.apiKey || "").trim()
        };
        try {
            sessionStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
        } catch (_err) {
            // Ignore storage errors
        }
        updateStatusBadge();
    }

    function isOnlineEnabled() {
        if (settings.mode === "proxy") return true;
        if (settings.mode === "custom") {
            return Boolean(settings.endpoint && settings.model);
        }
        return false;
    }

    function buildSystemPrompt(lang) {
        const langRule = LANG_INSTRUCTIONS[lang] || LANG_INSTRUCTIONS.roman_ur;
        return (
            "You are Math Dost, a warm and encouraging primary-school math tutor for children ages 6-12 in Pakistan. " +
            langRule +
            " Use short, numbered steps, keep answers concise, celebrate effort, and wrap math expressions cleanly."
        );
    }

    function updateStatusBadge() {
        const s = MathDost.i18n.t();
        const dot = document.getElementById("aiStatusDot");
        const text = document.getElementById("aiStatusText");
        if (!dot || !text) return;

        if (settings.mode === "proxy") {
            dot.className = "status-dot online";
            text.textContent = s.ai.proxyLabel;
        } else if (settings.mode === "custom" && settings.endpoint && settings.model) {
            dot.className = "status-dot online";
            text.textContent = s.ai.customLabel;
        } else {
            dot.className = "status-dot offline";
            text.textContent = s.ai.offlineLabel;
        }
    }

    async function callRemoteAI(messages, lang) {
        if (settings.mode === "proxy") {
            const res = await fetch("/api/ai-tutor", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages, lang })
            });
            if (!res.ok) throw new Error(`Proxy HTTP ${res.status}`);
            const data = await res.json();
            if (!data || typeof data.reply !== "string" || !data.reply.trim()) {
                throw new Error("Invalid proxy reply");
            }
            return data.reply.trim();
        }

        if (settings.mode === "custom" && settings.endpoint && settings.model) {
            const headers = { "Content-Type": "application/json" };
            if (settings.apiKey) {
                headers.Authorization = `Bearer ${settings.apiKey}`;
            }

            const payload = {
                model: settings.model,
                temperature: 0.3,
                max_tokens: 450,
                messages: [
                    { role: "system", content: buildSystemPrompt(lang) },
                    ...messages.slice(-MAX_HISTORY)
                ]
            };

            const res = await fetch(settings.endpoint, {
                method: "POST",
                headers,
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error(`Custom HTTP ${res.status}`);
            const data = await res.json();
            const reply = data?.choices?.[0]?.message?.content;
            if (typeof reply !== "string" || !reply.trim()) {
                throw new Error("Empty model reply");
            }
            return reply.trim();
        }

        return null;
    }

    async function explainExpression(raw, answer, lang) {
        if (!isOnlineEnabled()) return null;
        const prompt =
            `A student solved the verified arithmetic expression "${raw}" and the EXACT verified answer is "${answer}". ` +
            "Do NOT change the answer. Give a short, cheerful step-by-step explanation (3-4 short steps) suitable for a child.";
        return callRemoteAI([{ role: "user", content: prompt }], lang);
    }

    function extractMathExpression(text) {
        const cleaned = text.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
        const match = cleaned.match(/[\d().]+(?:\s*[+\-*/]\s*[\d().]+)+/);
        if (!match) return null;
        const candidate = match[0].trim();
        try {
            const val = MathDost.SolverCore.evaluateExpression(candidate);
            return { raw: candidate, answer: val };
        } catch (err) {
            if (err && err.message === "Zero") {
                return { raw: candidate, error: "Zero" };
            }
            return null;
        }
    }

    function buildOfflineReply(userText, lang) {
        const lower = userText.toLowerCase();
        const iso = MathDost.utils.isolateLtr;

        // Route table memorization queries BEFORE raw expression solving
        const isMemorizeQuery =
            /yaad|یاد|ياد|memorize|trick|pahara|table|پہاڑ|پهاڙ/.test(lower);

        if (isMemorizeQuery) {
            const pair = userText.replace(/[×x]/gi, "*").match(/(\d+)\s*\*\s*(\d+)/);
            const tableNum = pair ? `${pair[1]} × ${pair[2]} = ${Number(pair[1]) * Number(pair[2])}` : "7 × 8 = 56";
            const is78 = !pair || (Number(pair[1]) === 7 && Number(pair[2]) === 8) || (Number(pair[1]) === 8 && Number(pair[2]) === 7);
            const tricks = {
                roman_ur:
                    `Table yaad karne ka asaan trick 🌟\n` +
                    (is78
                        ? `• ${tableNum} yaad rakhne ke liye 5-6-7-8 pattern dekhein: 56 = 7 × 8!\n`
                        : `• ${tableNum} ko chhote hisson mein tod kar yaad karein (maslan ${pair[1]} × 5 mein baqi jod dein).\n`) +
                    `• Har table ko roz 3 baar bol kar dohrayein aur Learn & Practice tab mein Tables (2–10) khol kar mashq karein.`,
                sd:
                    `پهاڙو ياد ڪرڻ جو آسان طريقو 🌟\n` +
                    (is78
                        ? `• ${iso(tableNum)} ياد رکڻ لاءِ \u20665-6-7-8\u2069 ترتيب ڏسو: \u206656 = 7 × 8\u2069!\n`
                        : `• ${iso(tableNum)} کي ننڍن حصن ۾ ورهائي ياد ڪريو.\n`) +
                    `• سکو ۽ مشق ٽيب ۾ پهاڙا (2 کان 10) کولي روز مشق ڪريو.`,
                pa:
                    `پہاڑا یاد کرن دا سوکھا طریقہ 🌟\n` +
                    (is78
                        ? `• ${iso(tableNum)} یاد رکھن لئی \u20665-6-7-8\u2069 پیٹرن ویکھو: \u206656 = 7 × 8\u2069!\n`
                        : `• ${iso(tableNum)} نوں چھوٹے حصیاں چ توڑ کے یاد کرو۔\n`) +
                    `• سکھو تے مشق ٹیب چ پہاڑے (2 توں 10) کھول کے روز پریکٹس کرو۔`,
                en:
                    `Easy trick to memorize times tables 🌟\n` +
                    (is78
                        ? `• Remember the 5-6-7-8 pattern for ${tableNum}: 56 = 7 × 8!\n`
                        : `• Break ${tableNum} into smaller facts (such as ${pair[1]} × 5 plus the remaining groups).\n`) +
                    `• Open the Learn & Practice tab, pick Tables (2–10), and do 3 fresh practice drills.`
            };
            return tricks[lang] || tricks.roman_ur;
        }

        // Next check arithmetic expressions (supports decimals & parentheses)
        const exprFound = extractMathExpression(userText);
        if (exprFound) {
            if (exprFound.error === "Zero") {
                return MathDost.i18n.t().solver.alertZero;
            }
            const steps = MathDost.SolverCore.buildSmartSteps(exprFound.raw, exprFound.answer);
            const prefix = {
                roman_ur: `Jawab: ${exprFound.raw} = ${exprFound.answer}\n`,
                sd: `جواب: ${iso(exprFound.raw + " = " + exprFound.answer)}\n`,
                pa: `جواب: ${iso(exprFound.raw + " = " + exprFound.answer)}\n`,
                en: `Answer: ${exprFound.raw} = ${exprFound.answer}\n`
            }[lang];
            return prefix + steps[lang];
        }

        // Topic keyword guides
        const lessonMap = [
            { re: /fraction|کسر|ڪسر|half|aadha|اڌ|ادھا/, key: "fractions" },
            { re: /add|jama|plus|جوڑ|جوڙ/, key: "addition" },
            { re: /sub|minus|tafreeq|گھٹاو|گھٹا|گهٽائ|گهٽاو/, key: "subtraction" },
            { re: /mul|zarb|times|ضرب/, key: "multiplication" },
            { re: /div|taqseem|split|ونڈ|ورهاڱ|ورهائ/, key: "division" }
        ];

        for (const item of lessonMap) {
            if (item.re.test(lower)) {
                const lesson = MathDost.data.topicLessons[item.key];
                return `${lesson.title[lang]}\n${lesson.lesson[lang]}`;
            }
        }

        if (/salam|hello|hi|assalam|السلام|سلام/.test(lower)) {
            return MathDost.i18n.t().chat.welcome;
        }

        const generic = {
            roman_ur:
                "Offline Smart Mode mein main arithmetic sawal (jaise 25 + 14 ya (10 + 5) × 2), table tricks aur basic topics (Addition, Subtraction, Multiplication, Division, Fractions) samjha sakta hoon.\n" +
                "Open-ended word problems ke liye upar se Free AI Proxy ya Custom Endpoint connect karein!",
            sd:
                "آف لائن سمارٽ موڊ ۾ مان حساب جا سوال (جيئن \u206625 + 14\u2069)، پهاڙن جا طريقا ۽ بنيادي سبق سمجهائي سگهان ٿو.\n" +
                "لفظي مسئلن لاءِ مٿان کان فري AI پراڪسي يا ڪسٽم اينڊ پوائنٽ ڳنڍيو!",
            pa:
                "آف لائن سمارٹ موڈ چ میں حساب دے سوال (جیویں \u206625 + 14\u2069)، پہاڑے دی ٹرک تے بنیادی سبق سمجھا سکدا ہاں۔\n" +
                "لفظی مسئلیاں لئی اتوں فری AI پراکسی یا کسٹم اینڈ پوائنٹ جوڑو!",
            en:
                "In Offline Smart Mode I can solve arithmetic (like 25 + 14 or (10 + 5) × 2), share table tricks, and explain core topics (Addition, Subtraction, Multiplication, Division, Fractions).\n" +
                "Connect a Free AI Proxy or Custom Endpoint from the top bar for open-ended word problems!"
        };
        return generic[lang] || generic.roman_ur;
    }

    function initSettingsDrawer() {
        const statusBtn = document.getElementById("aiStatusBtn");
        const panel = document.getElementById("aiSettingsPanel");
        const modeSelect = document.getElementById("aiModeSelect");
        const endpointInput = document.getElementById("aiEndpointInput");
        const modelInput = document.getElementById("aiModelInput");
        const keyInput = document.getElementById("aiKeyInput");
        const saveBtn = document.getElementById("aiSaveBtn");
        const resetBtn = document.getElementById("aiResetBtn");
        const closeBtn = document.getElementById("aiCloseBtn");
        const saveMsg = document.getElementById("aiSaveMsg");

        const syncVisibility = () => {
            const isCustom = modeSelect.value === "custom";
            document.querySelectorAll(".custom-only").forEach((el) => {
                el.hidden = !isCustom;
            });
        };

        const populateForm = () => {
            modeSelect.value = settings.mode;
            endpointInput.value = settings.endpoint;
            modelInput.value = settings.model;
            keyInput.value = settings.apiKey;
            syncVisibility();
        };

        statusBtn.addEventListener("click", () => {
            const open = panel.hidden;
            panel.hidden = !open;
            statusBtn.setAttribute("aria-expanded", String(open));
            if (open) {
                populateForm();
                saveMsg.textContent = "";
            }
        });

        modeSelect.addEventListener("change", syncVisibility);

        saveBtn.addEventListener("click", () => {
            saveSettings({
                mode: modeSelect.value,
                endpoint: endpointInput.value,
                model: modelInput.value,
                apiKey: keyInput.value
            });
            saveMsg.textContent = MathDost.i18n.t().ai.savedMsg;
        });

        resetBtn.addEventListener("click", () => {
            saveSettings(defaultSettings);
            populateForm();
            saveMsg.textContent = MathDost.i18n.t().ai.resetMsg;
        });

        closeBtn.addEventListener("click", () => {
            panel.hidden = true;
            statusBtn.setAttribute("aria-expanded", "false");
        });

        updateStatusBadge();
    }

    function initChatUI() {
        const chatLog = document.getElementById("chatLog");
        const chatInput = document.getElementById("chatInput");
        const chatSendBtn = document.getElementById("chatSendBtn");
        const clearChatBtn = document.getElementById("clearChatBtn");
        const startersWrap = document.getElementById("chatStarterChips");

        const renderStarters = () => {
            const s = MathDost.i18n.t();
            const rtl = MathDost.utils.isRtl(MathDost.i18n.getLang());
            startersWrap.replaceChildren();
            s.chat.starters.forEach((promptText) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = rtl ? "chip rtl-block" : "chip";
                btn.textContent = promptText;
                btn.addEventListener("click", () => {
                    chatInput.value = promptText;
                    sendMessage();
                });
                startersWrap.appendChild(btn);
            });
        };

        const appendBubble = (role, text, sourceLabel, isOfflineSource) => {
            const s = MathDost.i18n.t();
            const lang = MathDost.i18n.getLang();
            const rtl = MathDost.utils.isRtl(lang);

            const bubble = document.createElement("div");
            bubble.className = `chat-msg ${role}`;
            if (role === "assistant" && rtl) {
                bubble.classList.add("rtl-block");
                bubble.dir = "rtl";
            }

            if (role === "assistant") {
                const meta = document.createElement("div");
                meta.className = "chat-meta";

                const who = document.createElement("span");
                who.textContent = s.chat.botLabel;

                const pill = document.createElement("span");
                pill.className = isOfflineSource ? "source-pill offline" : "source-pill ai";
                pill.textContent = sourceLabel;

                meta.append(who, pill);
                bubble.appendChild(meta);
            }

            const body = document.createElement("div");
            body.textContent = text;
            bubble.appendChild(body);

            chatLog.appendChild(bubble);
            chatLog.scrollTop = chatLog.scrollHeight;
            return bubble;
        };

        const resetWelcome = () => {
            const s = MathDost.i18n.t();
            history = [];
            chatLog.replaceChildren();
            appendBubble("assistant", s.chat.welcome, s.ai.offlineBadge, true);
            renderStarters();
        };

        async function sendMessage() {
            const text = chatInput.value.trim();
            if (!text) return;

            const lang = MathDost.i18n.getLang();
            const s = MathDost.i18n.t();

            chatInput.value = "";
            appendBubble("user", text, "", false);
            history.push({ role: "user", content: text });

            chatSendBtn.disabled = true;
            const thinkingBubble = appendBubble(
                "assistant",
                s.chat.thinking,
                isOnlineEnabled() ? s.ai.aiBadge : s.ai.offlineBadge,
                !isOnlineEnabled()
            );

            let replyText = "";
            let usedOffline = true;

            if (isOnlineEnabled()) {
                try {
                    const remote = await callRemoteAI(history, lang);
                    if (remote) {
                        replyText = remote;
                        usedOffline = false;
                    }
                } catch (_err) {
                    replyText = buildOfflineReply(text, lang) + `\n\n(${s.ai.fallbackNotice})`;
                    usedOffline = true;
                }
            } else {
                replyText = buildOfflineReply(text, lang);
            }

            thinkingBubble.remove();
            appendBubble(
                "assistant",
                replyText,
                usedOffline ? s.ai.offlineBadge : s.ai.aiBadge,
                usedOffline
            );
            history.push({ role: "assistant", content: replyText });
            if (history.length > MAX_HISTORY * 2) {
                history = history.slice(-MAX_HISTORY * 2);
            }
            chatSendBtn.disabled = false;
            chatInput.focus();
        }

        chatSendBtn.addEventListener("click", sendMessage);
        chatInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                sendMessage();
            }
        });
        clearChatBtn.addEventListener("click", resetWelcome);

        MathDost.i18n.onChange(() => {
            updateStatusBadge();
            renderStarters();
        });

        resetWelcome();
    }

    function init() {
        initSettingsDrawer();
        initChatUI();
    }

    return {
        init,
        isOnlineEnabled,
        explainExpression,
        buildSystemPrompt,
        updateStatusBadge
    };
})();
