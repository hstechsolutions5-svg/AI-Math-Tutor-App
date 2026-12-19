/* =========================================================
   Math Dost v2.0 - Data & Shared Utilities
   4-language metadata (Roman Urdu, Sindhi RTL, Punjabi RTL, English),
   6 topic lessons, and 40 static quiz items
   ========================================================= */

window.MathDost = window.MathDost || {};

MathDost.utils = {
    randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    isRtl(lang) {
        return lang === "sd" || lang === "pa";
    },

    isolateLtr(text) {
        return `\u2066${text}\u2069`;
    }
};

MathDost.data = {
    languages: [
        { code: "roman_ur", label: "Roman Urdu", heading: "🗣️ Roman Urdu", rtl: false },
        { code: "sd", label: "سنڌي", heading: "🌷 سنڌي (Sindhi)", rtl: true },
        { code: "pa", label: "پنجابی", heading: "🌾 پنجابی (Punjabi)", rtl: true },
        { code: "en", label: "English", heading: "📘 English", rtl: false }
    ],

    topicLessons: {
        addition: {
            title: {
                roman_ur: "➕ Addition (Jama Karna)",
                sd: "➕ جوڙ (Addition)",
                pa: "➕ جوڑ (Addition)",
                en: "➕ Addition"
            },
            lesson: {
                roman_ur:
                    "Addition ka matlab do ya zyada numbers ko jama karna hai.\n" +
                    "Example: 2 + 5 = 7\n" +
                    "Jab hum 2 aur 5 ko milate hain, to kul 7 banta hai.",
                sd:
                    "جوڙ جو مطلب ٻه يا وڌيڪ انگ گڏ ڪرڻ آهي.\n" +
                    "مثال: \u20662 + 5 = 7\u2069\n" +
                    "جڏهن اسان \u20662\u2069 ۽ \u20665\u2069 کي گڏ ڪريون ٿا ته ڪل \u20667\u2069 ٿين ٿا.",
                pa:
                    "جوڑ دا مطلب دو یا ودھ نمبراں نوں اکٹھا کرنا ہوندا اے۔\n" +
                    "مثال: \u20662 + 5 = 7\u2069\n" +
                    "جدوں اسیں \u20662\u2069 تے \u20665\u2069 ملائیے تاں کل \u20667\u2069 بندے نیں۔",
                en:
                    "Addition means putting two or more numbers together.\n" +
                    "Example: 2 + 5 = 7\n" +
                    "When you combine 2 and 5, you get a total of 7."
            }
        },

        subtraction: {
            title: {
                roman_ur: "➖ Subtraction (Kam Karna)",
                sd: "➖ گهٽائڻ (Subtraction)",
                pa: "➖ گھٹاو (Subtraction)",
                en: "➖ Subtraction"
            },
            lesson: {
                roman_ur:
                    "Subtraction ka matlab baray number mein se chhota number kam karna hai.\n" +
                    "Example: 9 - 4 = 5\n" +
                    "9 cheezon mein se 4 nikal dein to 5 bachti hain.",
                sd:
                    "گهٽائڻ جو مطلب هڪ انگ مان ٻيو انگ ڪڍڻ آهي.\n" +
                    "مثال: \u20669 - 4 = 5\u2069\n" +
                    "\u20669\u2069 شين مان \u20664\u2069 ڪڍي ڇڏجن ته \u20665\u2069 بچن ٿيون.",
                pa:
                    "گھٹاو دا مطلب وڈے نمبر چوں چھوٹا نمبر کڈھنا ہوندا اے۔\n" +
                    "مثال: \u20669 - 4 = 5\u2069\n" +
                    "\u20669\u2069 چیزاں چوں \u20664\u2069 کڈھ دیو تاں \u20665\u2069 بچدیاں نیں۔",
                en:
                    "Subtraction means taking one number away from another.\n" +
                    "Example: 9 - 4 = 5\n" +
                    "If you have 9 items and take away 4, 5 remain."
            }
        },

        multiplication: {
            title: {
                roman_ur: "✖ Multiplication (Zarb)",
                sd: "✖ ضرب (Multiplication)",
                pa: "✖ ضرب (Multiplication)",
                en: "✖ Multiplication"
            },
            lesson: {
                roman_ur:
                    "Zarb ka matlab aik number ko baar baar jama karna hai.\n" +
                    "Example: 3 × 4 = 12\n" +
                    "Yani 4 ko 3 baar jama karein: 4 + 4 + 4 = 12.",
                sd:
                    "ضرب جو مطلب هڪ انگ کي بار بار جوڙڻ آهي.\n" +
                    "مثال: \u20663 × 4 = 12\u2069\n" +
                    "يعني \u20664\u2069 کي \u20663\u2069 دفعا جوڙيو: \u20664 + 4 + 4 = 12\u2069.",
                pa:
                    "ضرب دا مطلب اک نمبر نوں بار بار جوڑنا ہوندا اے۔\n" +
                    "مثال: \u20663 × 4 = 12\u2069\n" +
                    "یعنی \u20664\u2069 نوں \u20663\u2069 واری جوڑو: \u20664 + 4 + 4 = 12\u2069۔",
                en:
                    "Multiplication is repeated addition.\n" +
                    "Example: 3 × 4 = 12\n" +
                    "This means adding 4 three times: 4 + 4 + 4 = 12."
            }
        },

        division: {
            title: {
                roman_ur: "➗ Division (Taqseem)",
                sd: "➗ ورهاڱو (Division)",
                pa: "➗ ونڈ (Division)",
                en: "➗ Division"
            },
            lesson: {
                roman_ur:
                    "Division ka matlab cheezon ko barabar hisson mein baantna hai.\n" +
                    "Example: 12 ÷ 3 = 4\n" +
                    "12 cheezon ko 3 logon mein barabar baantein to har aik ko 4 milte hain.",
                sd:
                    "ورهاڱي جو مطلب شين کي برابر حصن ۾ ورهائڻ آهي.\n" +
                    "مثال: \u206612 ÷ 3 = 4\u2069\n" +
                    "\u206612\u2069 شين کي \u20663\u2069 ڄڻن ۾ برابر ورهايون ته هر هڪ کي \u20664\u2069 ملن ٿيون.",
                pa:
                    "ونڈ دا مطلب چیزاں نوں برابر حصیاں چ ونڈنا ہوندا اے۔\n" +
                    "مثال: \u206612 ÷ 3 = 4\u2069\n" +
                    "\u206612\u2069 چیزاں \u20663\u2069 بندیاں چ برابر ونڈو تاں ہر اک نوں \u20664\u2069 ملدیاں نیں۔",
                en:
                    "Division means sharing equally.\n" +
                    "Example: 12 ÷ 3 = 4\n" +
                    "If 12 items are shared equally among 3 friends, each gets 4."
            }
        },

        tables: {
            title: {
                roman_ur: "🔢 Tables (2 se 10 tak)",
                sd: "🔢 پهاڙا (2 کان 10 تائين)",
                pa: "🔢 پہاڑے (2 توں 10 تک)",
                en: "🔢 Tables (2 to 10)"
            },
            lesson: { roman_ur: "", sd: "", pa: "", en: "" }
        },

        fractions: {
            title: {
                roman_ur: "🍕 Fractions (Barabar Hissay)",
                sd: "🍕 ڪسر (برابر حصا)",
                pa: "🍕 کسر (برابر حصے)",
                en: "🍕 Fractions (Equal Parts)"
            },
            lesson: {
                roman_ur:
                    "Fraction kisi cheez ka barabar hissa batata hai.\n" +
                    "1/2 ka matlab 2 barabar hisson mein se 1 hissa (aadha).\n" +
                    "Example: 10 ka 1/2 = 5.",
                sd:
                    "ڪسر ڪنهن شيءِ جو برابر حصو ڏيکاري ٿي.\n" +
                    "\u20661/2\u2069 جو مطلب \u20662\u2069 برابر حصن مان \u20661\u2069 حصو (اڌ) آهي.\n" +
                    "مثال: \u206610\u2069 جو \u20661/2 = 5\u2069.",
                pa:
                    "کسر کسے چیز دا برابر حصّہ دسدی اے۔\n" +
                    "\u20661/2\u2069 دا مطلب \u20662\u2069 برابر حصیاں چوں \u20661\u2069 حصّہ (ادھا) اے۔\n" +
                    "مثال: \u206610\u2069 دا \u20661/2 = 5\u2069۔",
                en:
                    "A fraction shows an equal part of a whole.\n" +
                    "1/2 means 1 out of 2 equal parts (half).\n" +
                    "Example: 1/2 of 10 = 5."
            }
        }
    },

    quizBanks: {
        addition: [
            ["5 + 3", 8], ["7 + 6", 13], ["9 + 8", 17], ["12 + 5", 17], ["14 + 9", 23],
            ["18 + 7", 25], ["21 + 6", 27], ["15 + 15", 30], ["24 + 8", 32], ["11 + 19", 30]
        ],
        subtraction: [
            ["10 - 4", 6], ["15 - 8", 7], ["18 - 9", 9], ["20 - 7", 13], ["25 - 10", 15],
            ["30 - 12", 18], ["16 - 5", 11], ["22 - 8", 14], ["40 - 15", 25], ["19 - 6", 13]
        ],
        multiplication: [
            ["2 × 5", 10], ["4 × 4", 16], ["3 × 6", 18], ["5 × 5", 25], ["6 × 7", 42],
            ["8 × 3", 24], ["9 × 2", 18], ["7 × 4", 28], ["10 × 6", 60], ["5 × 9", 45]
        ],
        division: [
            ["12 ÷ 3", 4], ["20 ÷ 5", 4], ["18 ÷ 6", 3], ["16 ÷ 4", 4], ["24 ÷ 8", 3],
            ["30 ÷ 5", 6], ["21 ÷ 7", 3], ["36 ÷ 6", 6], ["40 ÷ 8", 5], ["28 ÷ 4", 7]
        ]
    }
};
