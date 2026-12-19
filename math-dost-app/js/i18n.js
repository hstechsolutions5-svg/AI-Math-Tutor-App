/* =========================================================
   Math Dost v2.0 - Localization & Global Language State
   Supports Roman Urdu, Sindhi (RTL), Punjabi Shahmukhi (RTL)
   and English with localStorage persistence
   ========================================================= */

window.MathDost = window.MathDost || {};

MathDost.i18n = (function () {
    const STORAGE_KEY = "mathdost_lang_v2";
    const VALID_LANGS = ["roman_ur", "sd", "pa", "en"];
    let currentLang = "roman_ur";
    const listeners = [];

    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && VALID_LANGS.includes(saved)) {
            currentLang = saved;
        }
    } catch (_err) {
        currentLang = "roman_ur";
    }

    const strings = {
        roman_ur: {
            tagline: "Math ko banao easy aur fun! • رياضي سکو • ریاضی سکھو",
            tabs: {
                solver: "🧮 Solver",
                chat: "💬 AI Tutor",
                learn: "📚 Learn & Practice",
                quiz: "🎯 Quiz (100)"
            },
            ai: {
                offlineLabel: "Offline Smart Mode",
                proxyLabel: "Free AI Proxy Ready",
                customLabel: "Custom AI Connected",
                settingsTitle: "⚙️ Free AI Model Settings",
                settingsNote: "Pure math hamesha local engine se verify hota hai. Free AI aap ki language mein asaan tutoring deta hai.",
                modeLabel: "AI Mode",
                endpointLabel: "Endpoint URL",
                modelLabel: "Model ID",
                keyLabel: "API Key (sirf session ke liye)",
                saveBtn: "Save Settings",
                resetBtn: "Reset to Offline",
                closeBtn: "Close",
                securityHint: "Yahan di gayi API key sirf browser sessionStorage mein rehti hai. Public website ke liye Free AI Proxy aur host environment variables use karein.",
                savedMsg: "✅ AI settings save ho gayin.",
                resetMsg: "Offline Smart Mode wapas active hai.",
                aiStepTitle: "🤖 Free AI Explanation",
                aiBadge: "Free AI Model",
                offlineBadge: "Offline Smart Mode",
                verifiedBadge: "Verified Math",
                verifiedAiBadge: "Verified Math + Free AI",
                explaining: "Free AI explanation tayyar ho raha hai...",
                fallbackNotice: "Free AI dastiyab nahi, built-in explanation dikhaya gaya hai."
            },
            solver: {
                heading: "Apna Math sawal likho",
                badge: "Verified BODMAS + AI Ready",
                placeholder: "Sirf numbers aur signs: 20 * 5",
                solveBtn: "Solve ✨",
                clearBtn: "Clear",
                opPadLabel: "Quick Signs:",
                compareAll: "Compare All (4 Languages)",
                singleView: "Show Only Selected Language",
                answerPrefix: "✅ Final Answer:",
                alertAlpha: "Alphabets allowed nahi hain — sirf numbers aur (+, -, ×, ÷) use karein.",
                alertPaste: "Paste se alphabets remove kar diye gaye hain.",
                alertOnlySigns: "Sirf numbers aur math signs allowed hain.",
                alertEmpty: "Pehle koi numbers aur sign likho, maslan 20 * 5.",
                alertZero: "Zero se divide nahi ho sakta.",
                alertInvalid: "Simple expression likho, maslan 20 * 5 ya (4 + 6) × 2."
            },
            chat: {
                heading: "💬 Math Dost AI Tutor",
                subtitle: "Apna math sawal, word problem, ya table trick poochhein!",
                clearBtn: "Clear Chat",
                placeholder: "Sawal likhein: 25 + 14 samjhao ya Fraction kya hai?",
                sendBtn: "Send ➤",
                thinking: "Math Dost soch raha hai...",
                welcome: "Assalam-o-Alaikum! Main Math Dost hoon 😊\nMujh se koi bhi math sawal, word problem, ya table trick Roman Urdu mein poochho!",
                starters: [
                    "25 + 14 samjhao",
                    "Fraction kya hota hai?",
                    "7 × 8 kaise yaad karein?",
                    "(10 + 5) × 2"
                ],
                youLabel: "Aap",
                botLabel: "Math Dost"
            },
            learn: {
                heading: "📚 Learn & Practice Maths Topics",
                practiceHeading: "✍️ Practice Window",
                newBtn: "🔄 Naye Sawal",
                prevBtn: "⬅️ Pichla",
                nextBtn: "Agla ➡️",
                tableBadge: (n) => `Table of ${n}`,
                tableTitle: (n) => `🔢 Table of ${n} (2 se 10 tak)`,
                tableTip: (n, next) => `${n} ka table yaad ho jaye to Agla ➡️ daba kar ${next} ka table dekhein.`,
                practiceLabel: (idx, q) => `Practice ${idx}: ${q} = ?`,
                fractionPrompt: (whole, denom) => `${whole} ka 1/${denom}`,
                answerPlaceholder: "Answer",
                checkBtn: "Check",
                emptyAlert: "Pehle apna jawab likho!",
                correctMsg: (exp) => `✅ Shabash! Sahi jawab. (${exp})`,
                wrongMsg: (exp) => `❌ Dobara koshish karo! Hint: ${exp}`,
                topics: {
                    addition: "➕ Addition",
                    subtraction: "➖ Subtraction",
                    multiplication: "✖ Multiplication",
                    division: "➗ Division",
                    tables: "🔢 Tables",
                    fractions: "🍕 Fractions"
                }
            },
            quiz: {
                heading: "🎯 Maths Quiz (Max Score: 100)",
                cats: {
                    all: "🌟 All (20)",
                    addition: "➕ Addition (10)",
                    subtraction: "➖ Subtraction (10)",
                    multiplication: "✖ Multiplication (10)",
                    division: "➗ Division (10)"
                },
                questionProgress: (i, total) => `Question ${i} / ${total}`,
                scoreProgress: (s, pts) => `Score: ${s} / 100 (+${pts} pts)`,
                placeholder: "Apna Jawab",
                submitBtn: "Submit",
                emptyAlert: "Pehle jawab likho!",
                correctMsg: (pts) => `✅ Correct! +${pts} Score`,
                wrongMsg: (ans) => `❌ Correct Answer: ${ans}`,
                doneTitle: "🎉 Quiz Completed!",
                finalScore: (s) => `Total Score: ${s} / 100`,
                playAgain: "Play Again"
            },
            footer: "Made with 💖 for young learners across Pakistan | Math Dost v2.0"
        },

        sd: {
            tagline: "رياضي کي آسان ۽ مزيدار نموني سکو • Roman Urdu • پنجابی",
            tabs: {
                solver: "🧮 حل ڪندڙ",
                chat: "💬 AI استاد",
                learn: "📚 سکو ۽ مشق",
                quiz: "🎯 ڪوئز (100)"
            },
            ai: {
                offlineLabel: "آف لائن سمارٽ موڊ",
                proxyLabel: "فري AI پراڪسي تيار",
                customLabel: "ڪسٽم AI ڳنڍيل",
                settingsTitle: "⚙️ فري AI ماڊل سيٽنگون",
                settingsNote: "رياضي جو حساب هميشه لوڪل انجڻ سان پڪو ڪيو وڃي ٿو. فري AI توهان جي ٻولي ۾ آسان سمجهاڻي ڏئي ٿو.",
                modeLabel: "AI موڊ",
                endpointLabel: "اينڊ پوائنٽ URL",
                modelLabel: "ماڊل ID",
                keyLabel: "API ڪي (صرف سيشن لاءِ)",
                saveBtn: "سيٽنگ محفوظ ڪريو",
                resetBtn: "آف لائن تي واپس",
                closeBtn: "بند ڪريو",
                securityHint: "هتي لکيل API ڪي صرف برائوزر جي sessionStorage ۾ محفوظ رهي ٿي. پبلڪ ويب سائيٽ لاءِ فري AI پراڪسي استعمال ڪريو.",
                savedMsg: "✅ AI سيٽنگون محفوظ ٿي ويون.",
                resetMsg: "آف لائن سمارٽ موڊ ٻيهر شروع آهي.",
                aiStepTitle: "🤖 فري AI سمجهاڻي",
                aiBadge: "فري AI ماڊل",
                offlineBadge: "آف لائن سمارٽ موڊ",
                verifiedBadge: "تصديق ٿيل حساب",
                verifiedAiBadge: "تصديق ٿيل + فري AI",
                explaining: "فري AI سمجهاڻي تيار ٿي رهي آهي...",
                fallbackNotice: "فري AI موجود ناهي، اندروني سمجهاڻي ڏيکاري وئي آهي."
            },
            solver: {
                heading: "پنهنجو رياضي جو سوال لکو",
                badge: "BODMAS + AI تيار",
                placeholder: "صرف انگ ۽ نشان: 20 * 5",
                solveBtn: "حل ڪريو ✨",
                clearBtn: "صاف ڪريو",
                opPadLabel: "تيز نشان:",
                compareAll: "سڀ 4 ٻوليون گڏ ڏسو",
                singleView: "صرف چونڊيل ٻولي ڏسو",
                answerPrefix: "✅ آخري جواب:",
                alertAlpha: "اکر اجازت نه آهن — صرف انگ ۽ (+, -, ×, ÷) استعمال ڪريو.",
                alertPaste: "پيسٽ مان اکر هٽايا ويا آهن.",
                alertOnlySigns: "صرف انگ ۽ رياضي جا نشان اجازت آهن.",
                alertEmpty: "پهرين ڪو انگ ۽ نشان لکو، جيئن 20 * 5.",
                alertZero: "صفر سان ورهاڱو نٿو ٿي سگهي.",
                alertInvalid: "آسان سوال لکو، جيئن 20 * 5 يا (4 + 6) × 2."
            },
            chat: {
                heading: "💬 ميٿ دوست AI استاد",
                subtitle: "پنهنجو سوال، لفظي مسئلو يا پهاڙي جو طريقو پڇو!",
                clearBtn: "چيٽ صاف ڪريو",
                placeholder: "سوال لکو: 25 + 14 سمجهايو يا ڪسر ڇا آهي؟",
                sendBtn: "موڪليو ➤",
                thinking: "ميٿ دوست سوچي رهيو آهي...",
                welcome: "السلام عليڪم! مان ميٿ دوست آهيان 😊\nمون کان سنڌي ۾ ڪو به رياضي جو سوال يا پهاڙي جو طريقو پڇو!",
                starters: [
                    "25 + 14 سمجهايو",
                    "ڪسر ڇا آهي؟",
                    "7 × 8 ڪيئن ياد ڪريون؟",
                    "(10 + 5) × 2"
                ],
                youLabel: "توهان",
                botLabel: "ميٿ دوست"
            },
            learn: {
                heading: "📚 رياضي جا سبق ۽ مشق",
                practiceHeading: "✍️ مشق واري ونڊو",
                newBtn: "🔄 نوان سوال",
                prevBtn: "⬅️ پوئتي",
                nextBtn: "اڳتي ➡️",
                tableBadge: (n) => `${n} جو پهاڙو`,
                tableTitle: (n) => `🔢 ${n} جو پهاڙو (2 کان 10 تائين)`,
                tableTip: (n, next) => `جڏهن ${n} جو پهاڙو ياد ٿي وڃي ته اڳتي ➡️ دٻائي ${next} جو پهاڙو ڏسو.`,
                practiceLabel: (idx, q) => `مشق ${idx}: \u2066${q} = ?\u2069`,
                fractionPrompt: (whole, denom) => `\u2066${whole}\u2069 جو \u20661/${denom}\u2069`,
                answerPlaceholder: "جواب",
                checkBtn: "چيڪ ڪريو",
                emptyAlert: "پهرين پنهنجو جواب لکو!",
                correctMsg: (exp) => `✅ شاباش! صحيح جواب. (${exp})`,
                wrongMsg: (exp) => `❌ ٻيهر ڪوشش ڪريو! مدد: ${exp}`,
                topics: {
                    addition: "➕ جوڙ",
                    subtraction: "➖ گهٽائڻ",
                    multiplication: "✖ ضرب",
                    division: "➗ ورهاڱو",
                    tables: "🔢 پهاڙا",
                    fractions: "🍕 ڪسر"
                }
            },
            quiz: {
                heading: "🎯 رياضي ڪوئز (وڌ ۾ وڌ نمبر: 100)",
                cats: {
                    all: "🌟 سڀ (20)",
                    addition: "➕ جوڙ (10)",
                    subtraction: "➖ گهٽائڻ (10)",
                    multiplication: "✖ ضرب (10)",
                    division: "➗ ورهاڱو (10)"
                },
                questionProgress: (i, total) => `سوال ${i} / ${total}`,
                scoreProgress: (s, pts) => `اسڪور: ${s} / 100 (+${pts})`,
                placeholder: "توهان جو جواب",
                submitBtn: "جمع ڪرايو",
                emptyAlert: "پهرين جواب لکو!",
                correctMsg: (pts) => `✅ صحيح! +${pts} نمبر`,
                wrongMsg: (ans) => `❌ صحيح جواب: ${ans}`,
                doneTitle: "🎉 ڪوئز مڪمل ٿيو!",
                finalScore: (s) => `ڪل اسڪور: ${s} / 100`,
                playAgain: "ٻيهر کيڏو"
            },
            footer: "پاڪستان جي ننڍن سکندڙن لاءِ پيار سان ٺاهيل | Math Dost v2.0"
        },

        pa: {
            tagline: "ریاضی نوں سوکھا تے مزیدار طریقے نال سکھو • Roman Urdu • سنڌي",
            tabs: {
                solver: "🧮 حل کرن والا",
                chat: "💬 AI استاد",
                learn: "📚 سکھو تے مشق",
                quiz: "🎯 کوئز (100)"
            },
            ai: {
                offlineLabel: "آف لائن سمارٹ موڈ",
                proxyLabel: "فری AI پراکسی تیار",
                customLabel: "کسٹم AI جڑیا",
                settingsTitle: "⚙️ فری AI ماڈل سیٹنگاں",
                settingsNote: "ریاضی دا حساب ہمیشہ لوکل انجن نال پکا ہوندا اے۔ فری AI تہاڈی زبان چ سوکھی وضاحت دیندا اے۔",
                modeLabel: "AI موڈ",
                endpointLabel: "اینڈ پوائنٹ URL",
                modelLabel: "ماڈل ID",
                keyLabel: "API کی (صرف سیشن لئی)",
                saveBtn: "سیٹنگ بچاؤ",
                resetBtn: "آف لائن تے واپس",
                closeBtn: "بند کرو",
                securityHint: "ایتھے لکھی API کی صرف براؤزر دے sessionStorage چ رہندی اے۔ پبلک ویب سائیٹ لئی فری AI پراکسی ورتو۔",
                savedMsg: "✅ AI سیٹنگاں محفوظ ہو گئیاں۔",
                resetMsg: "آف لائن سمارٹ موڈ فیر شروع ہو گیا۔",
                aiStepTitle: "🤖 فری AI وضاحت",
                aiBadge: "فری AI ماڈل",
                offlineBadge: "آف لائن سمارٹ موڈ",
                verifiedBadge: "تصدیق شدہ حساب",
                verifiedAiBadge: "تصدیق شدہ + فری AI",
                explaining: "فری AI وضاحت تیار ہو رہا اے...",
                fallbackNotice: "فری AI دستیاب نہیں، اندرونی وضاحت دکھایا گیا اے۔"
            },
            solver: {
                heading: "اپنا ریاضی دا سوال لکھو",
                badge: "BODMAS + AI تیار",
                placeholder: "صرف نمبر تے نشان: 20 * 5",
                solveBtn: "حل کرو ✨",
                clearBtn: "صاف کرو",
                opPadLabel: "جلدی نشان:",
                compareAll: "ساریاں 4 زباناں اکٹھیاں ویکھو",
                singleView: "صرف چنی ہوئی زبان ویکھو",
                answerPrefix: "✅ آخری جواب:",
                alertAlpha: "حروف اجازت نہیں نیں — صرف نمبر تے (+, -, ×, ÷) ورتو۔",
                alertPaste: "پیسٹ چوں حروف ہٹا دتے گئے نیں۔",
                alertOnlySigns: "صرف نمبر تے ریاضی دے نشان اجازت نیں۔",
                alertEmpty: "پہلاں کوئی نمبر تے نشان لکھو، جیویں 20 * 5۔",
                alertZero: "صفر نال ونڈ نہیں ہو سکدی۔",
                alertInvalid: "سادہ سوال لکھو، جیویں 20 * 5 یا (4 + 6) × 2۔"
            },
            chat: {
                heading: "💬 میتھ دوست AI استاد",
                subtitle: "اپنا سوال، لفظی مسئلہ یا پہاڑے دی ٹرک پچھو!",
                clearBtn: "چیٹ صاف کرو",
                placeholder: "سوال لکھو: 25 + 14 سمجھاؤ یا کسر کی ہوندی اے؟",
                sendBtn: "بھیجو ➤",
                thinking: "میتھ دوست سوچ رہا اے...",
                welcome: "السلام علیکم! میں میتھ دوست ہاں 😊\nمینوں پنجابی چ کوئی وی ریاضی دا سوال یا پہاڑے دی ٹرک پچھو!",
                starters: [
                    "25 + 14 سمجھاؤ",
                    "کسر کی ہوندی اے؟",
                    "7 × 8 کیویں یاد کریئے؟",
                    "(10 + 5) × 2"
                ],
                youLabel: "تسیں",
                botLabel: "میتھ دوست"
            },
            learn: {
                heading: "📚 ریاضی دے سبق تے مشق",
                practiceHeading: "✍️ مشق دی کھڑکی",
                newBtn: "🔄 نویں سوال",
                prevBtn: "⬅️ پچھلا",
                nextBtn: "اگلا ➡️",
                tableBadge: (n) => `${n} دا پہاڑا`,
                tableTitle: (n) => `🔢 ${n} دا پہاڑا (2 توں 10 تک)`,
                tableTip: (n, next) => `جدوں ${n} دا پہاڑا یاد ہو جائے تاں اگلا ➡️ دبا کے ${next} دا پہاڑا ویکھو۔`,
                practiceLabel: (idx, q) => `مشق ${idx}: \u2066${q} = ?\u2069`,
                fractionPrompt: (whole, denom) => `\u2066${whole}\u2069 دا \u20661/${denom}\u2069`,
                answerPlaceholder: "جواب",
                checkBtn: "چیک کرو",
                emptyAlert: "پہلاں اپنا جواب لکھو!",
                correctMsg: (exp) => `✅ شاباش! بالکل صحیح۔ (${exp})`,
                wrongMsg: (exp) => `❌ فیر کوشش کرو! مدد: ${exp}`,
                topics: {
                    addition: "➕ جوڑ",
                    subtraction: "➖ گھٹاو",
                    multiplication: "✖ ضرب",
                    division: "➗ ونڈ",
                    tables: "🔢 پہاڑے",
                    fractions: "🍕 کسر"
                }
            },
            quiz: {
                heading: "🎯 ریاضی کوئز (کل نمبر: 100)",
                cats: {
                    all: "🌟 سارے (20)",
                    addition: "➕ جوڑ (10)",
                    subtraction: "➖ گھٹاو (10)",
                    multiplication: "✖ ضرب (10)",
                    division: "➗ ونڈ (10)"
                },
                questionProgress: (i, total) => `سوال ${i} / ${total}`,
                scoreProgress: (s, pts) => `سکور: ${s} / 100 (+${pts})`,
                placeholder: "تہاڈا جواب",
                submitBtn: "جمع کرو",
                emptyAlert: "پہلاں جواب لکھو!",
                correctMsg: (pts) => `✅ صحیح! +${pts} نمبر`,
                wrongMsg: (ans) => `❌ صحیح جواب: ${ans}`,
                doneTitle: "🎉 کوئز مکمل ہو گیا!",
                finalScore: (s) => `کل سکور: ${s} / 100`,
                playAgain: "فیر کھیڈو"
            },
            footer: "پاکستان دے بچیاں لئی پیار نال بنایا گیا | Math Dost v2.0"
        },

        en: {
            tagline: "Make Math easy and fun! • Roman Urdu • سنڌي • پنجابی",
            tabs: {
                solver: "🧮 Solver",
                chat: "💬 AI Tutor",
                learn: "📚 Learn & Practice",
                quiz: "🎯 Quiz (100)"
            },
            ai: {
                offlineLabel: "Offline Smart Mode",
                proxyLabel: "Free AI Proxy Ready",
                customLabel: "Custom AI Connected",
                settingsTitle: "⚙️ Free AI Model Settings",
                settingsNote: "Pure math is always verified locally for 100% accuracy. Free AI adds friendly tutoring in your chosen language.",
                modeLabel: "AI Mode",
                endpointLabel: "Endpoint URL",
                modelLabel: "Model ID",
                keyLabel: "API Key (session only)",
                saveBtn: "Save Settings",
                resetBtn: "Reset to Offline",
                closeBtn: "Close",
                securityHint: "Keys entered here stay strictly in browser sessionStorage. For public hosting, use Free AI Proxy with host environment variables.",
                savedMsg: "✅ AI settings saved.",
                resetMsg: "Offline Smart Mode is active again.",
                aiStepTitle: "🤖 Free AI Explanation",
                aiBadge: "Free AI Model",
                offlineBadge: "Offline Smart Mode",
                verifiedBadge: "Verified Math",
                verifiedAiBadge: "Verified Math + Free AI",
                explaining: "Generating Free AI explanation...",
                fallbackNotice: "Free AI unavailable; showing built-in explanation."
            },
            solver: {
                heading: "Type your Math question",
                badge: "Verified BODMAS + AI Ready",
                placeholder: "Numbers and signs only: 20 * 5",
                solveBtn: "Solve ✨",
                clearBtn: "Clear",
                opPadLabel: "Quick Signs:",
                compareAll: "Compare All (4 Languages)",
                singleView: "Show Only Selected Language",
                answerPrefix: "✅ Final Answer:",
                alertAlpha: "Letters are not allowed — use numbers and (+, -, ×, ÷) only.",
                alertPaste: "Letters were removed from pasted text.",
                alertOnlySigns: "Only numbers and math signs are allowed.",
                alertEmpty: "Please enter numbers and a sign first, e.g., 20 * 5.",
                alertZero: "Division by zero is not allowed.",
                alertInvalid: "Enter a simple expression like 20 * 5 or (4 + 6) × 2."
            },
            chat: {
                heading: "💬 Math Dost AI Tutor",
                subtitle: "Ask a math question, word problem, or times-table trick!",
                clearBtn: "Clear Chat",
                placeholder: "Type a question: Explain 25 + 14 or What is a fraction?",
                sendBtn: "Send ➤",
                thinking: "Math Dost is thinking...",
                welcome: "Hello! I'm Math Dost 😊\nAsk me any arithmetic problem, word problem, or table trick in simple English!",
                starters: [
                    "Explain 25 + 14",
                    "What is a fraction?",
                    "How to memorize 7 × 8?",
                    "(10 + 5) × 2"
                ],
                youLabel: "You",
                botLabel: "Math Dost"
            },
            learn: {
                heading: "📚 Learn & Practice Maths Topics",
                practiceHeading: "✍️ Practice Window",
                newBtn: "🔄 New Questions",
                prevBtn: "⬅️ Previous",
                nextBtn: "Next ➡️",
                tableBadge: (n) => `Table of ${n}`,
                tableTitle: (n) => `🔢 Table of ${n} (2 to 10)`,
                tableTip: (n, next) => `Once you memorize table ${n}, press Next ➡️ to view table ${next}.`,
                practiceLabel: (idx, q) => `Practice ${idx}: ${q} = ?`,
                fractionPrompt: (whole, denom) => `1/${denom} of ${whole}`,
                answerPlaceholder: "Answer",
                checkBtn: "Check",
                emptyAlert: "Please type your answer first!",
                correctMsg: (exp) => `✅ Great job! Correct answer. (${exp})`,
                wrongMsg: (exp) => `❌ Try again! Hint: ${exp}`,
                topics: {
                    addition: "➕ Addition",
                    subtraction: "➖ Subtraction",
                    multiplication: "✖ Multiplication",
                    division: "➗ Division",
                    tables: "🔢 Tables",
                    fractions: "🍕 Fractions"
                }
            },
            quiz: {
                heading: "🎯 Maths Quiz (Max Score: 100)",
                cats: {
                    all: "🌟 All (20)",
                    addition: "➕ Addition (10)",
                    subtraction: "➖ Subtraction (10)",
                    multiplication: "✖ Multiplication (10)",
                    division: "➗ Division (10)"
                },
                questionProgress: (i, total) => `Question ${i} / ${total}`,
                scoreProgress: (s, pts) => `Score: ${s} / 100 (+${pts} pts)`,
                placeholder: "Your Answer",
                submitBtn: "Submit",
                emptyAlert: "Please enter an answer first!",
                correctMsg: (pts) => `✅ Correct! +${pts} pts`,
                wrongMsg: (ans) => `❌ Correct Answer: ${ans}`,
                doneTitle: "🎉 Quiz Completed!",
                finalScore: (s) => `Total Score: ${s} / 100`,
                playAgain: "Play Again"
            },
            footer: "Made with 💖 for young learners across Pakistan | Math Dost v2.0"
        }
    };

    function getLang() {
        return currentLang;
    }

    function t() {
        return strings[currentLang] || strings.roman_ur;
    }

    function applyStaticText() {
        const s = t();
        const rtl = MathDost.utils.isRtl(currentLang);

        const setText = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };

        setText("headerTagline", s.tagline);
        setText("tabSolverBtn", s.tabs.solver);
        setText("tabChatBtn", s.tabs.chat);
        setText("tabLearnBtn", s.tabs.learn);
        setText("tabQuizBtn", s.tabs.quiz);

        setText("aiSettingsTitle", s.ai.settingsTitle);
        setText("aiSettingsNote", s.ai.settingsNote);
        setText("aiModeLabel", s.ai.modeLabel);
        setText("aiEndpointLabel", s.ai.endpointLabel);
        setText("aiModelLabel", s.ai.modelLabel);
        setText("aiKeyLabel", s.ai.keyLabel);
        setText("aiSaveBtn", s.ai.saveBtn);
        setText("aiResetBtn", s.ai.resetBtn);
        setText("aiCloseBtn", s.ai.closeBtn);
        setText("aiSecurityHint", s.ai.securityHint);
        setText("aiStepTitle", s.ai.aiStepTitle);

        setText("solverHeading", s.solver.heading);
        setText("solverVerifiedBadge", s.solver.badge);
        const mathInput = document.getElementById("mathInput");
        if (mathInput) mathInput.placeholder = s.solver.placeholder;
        setText("solveBtn", s.solver.solveBtn);
        setText("clearBtn", s.solver.clearBtn);
        setText("opPadLabel", s.solver.opPadLabel);

        setText("chatHeading", s.chat.heading);
        setText("chatSubtitle", s.chat.subtitle);
        setText("clearChatBtn", s.chat.clearBtn);
        const chatInput = document.getElementById("chatInput");
        if (chatInput) {
            chatInput.placeholder = s.chat.placeholder;
            chatInput.dir = rtl ? "rtl" : "ltr";
        }
        setText("chatSendBtn", s.chat.sendBtn);

        setText("learnHeading", s.learn.heading);
        setText("practiceHeading", s.learn.practiceHeading);
        setText("newPracticeBtn", s.learn.newBtn);
        setText("prevTableBtn", s.learn.prevBtn);
        setText("nextTableBtn", s.learn.nextBtn);
        document.querySelectorAll("#topicButtons [data-topic]").forEach((btn) => {
            const key = btn.dataset.topic;
            if (s.learn.topics[key]) btn.textContent = s.learn.topics[key];
        });

        setText("quizHeading", s.quiz.heading);
        document.querySelectorAll("#quizButtons [data-cat]").forEach((btn) => {
            const key = btn.dataset.cat;
            if (s.quiz.cats[key]) btn.textContent = s.quiz.cats[key];
        });

        setText("footerText", s.footer);

        // Apply active pill styling & RTL hint on headings where helpful
        document.querySelectorAll("#langBar .lang-pill").forEach((pill) => {
            pill.classList.toggle("active", pill.dataset.lang === currentLang);
        });

        ["solverHeading", "chatHeading", "chatSubtitle", "learnHeading", "quizHeading"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.dir = rtl ? "rtl" : "ltr";
        });
    }

    function setLang(lang) {
        if (!VALID_LANGS.includes(lang)) return;
        currentLang = lang;
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (_err) {
            // Ignore storage quota / privacy mode failures
        }
        applyStaticText();
        listeners.forEach((fn) => fn(currentLang));
    }

    function onChange(fn) {
        if (typeof fn === "function") listeners.push(fn);
    }

    function init() {
        const langBar = document.getElementById("langBar");
        if (langBar) {
            langBar.addEventListener("click", (e) => {
                const btn = e.target.closest("[data-lang]");
                if (!btn) return;
                setLang(btn.dataset.lang);
            });
        }
        applyStaticText();
    }

    return {
        getLang,
        setLang,
        t,
        onChange,
        init
    };
})();
