// 1. MA'LUMOTLAR BAZASI
const quizData = {
    html: [
        { q: "1) HTMLda necha xil teglar bor?", a: "Juft va toq", options: ["Faqat juft", "Faqat toq", "Juft va toq", "Sanoqsiz"] },
        { q: "2) Linkni yangi tabda ochish?", a: "target='_blank'", options: ["href='_blank'", "target='_blank'", "rel='new'", "open='tab'"] },
        { q: "3) Sarlavha tegi?", a: "h1", options: ["p", "h1", "span", "div"] },
        { q: "4) Attribute nima?", a: "Teg xususiyati", options: ["Teg nomi", "Teg xususiyati", "Yopuvchi teg", "Klass"] },
        { q: "5) imgda majburiy attributlar?", a: "src va alt", options: ["src va alt", "href va src", "alt va title", "id va class"] },
        { q: "6) Semantik teglar?", a: "header, nav, main", options: ["div, span", "header, nav, main", "b, i", "table, tr"] },
        { q: "7) Inline va block farqi?", a: "Block to'liq egallaydi", options: ["Farqi yo'q", "Block to'liq egallaydi", "Inline katta", "Hech biri"] },
        { q: "8) Ma'lumot kiritish tegi?", a: "input", options: ["input", "p", "div", "form"] },
        { q: "9) iframe tegi nima?", a: "Boshqa saytni ko'rsatish", options: ["Rasm", "Video", "Boshqa saytni ko'rsatish", "Link"] },
        { q: "10) HTML o'zi nima?", a: "Belgilash tili", options: ["Dasturlash tili", "Belgilash tili", "Stil tili", "Baza tili"] }
    ],
    css: [
        { q: "1) CSS nima?", a: "Stillar jadvali", options: ["Dasturlash", "Stillar jadvali", "Baza", "Struktura"] },
        { q: "2) CSS bog'lash necha xil?", a: "3 xil", options: ["1 xil", "2 xil", "3 xil", "4 xil"] },
        { q: "3) Kuchli selektor?", a: "ID", options: ["Tag", "Class", "ID", "Universal"] },
        { q: "4) Flexboxni yoqish?", a: "display:flex", options: ["flex:on", "display:flex", "position:flex", "float"] },
        { q: "5) Tashqi masofa?", a: "margin", options: ["padding", "margin", "border", "gap"] },
        { q: "6) Ichki masofa?", a: "padding", options: ["margin", "padding", "border", "inside"] },
        { q: "7) Soya berish?", a: "box-shadow", options: ["text-shadow", "box-shadow", "shadow", "border"] },
        { q: "8) overflow:hidden nima?", a: "Chiqib ketganini yashiradi", options: ["O'chiradi", "Chiqib ketganini yashiradi", "Rang beradi", "Kattalashtiradi"] },
        { q: "9) Border uziq-uziq bo'lishi?", a: "dashed", options: ["solid", "dashed", "dotted", "double"] },
        { q: "10) Text tagiga chizish?", a: "text-decoration", options: ["underline", "text-decoration", "border", "font-style"] },
        { q: "11) pseudo-element?", a: "::after", options: [":hover", "::after", ":focus", ":active"] },
        { q: "12) Qatorlar masofasi?", a: "line-height", options: ["spacing", "line-height", "padding", "margin"] },
        { q: "13) Textni qalin qilish?", a: "font-weight", options: ["font-bold", "font-weight", "text-thick", "b"] },
        { q: "14) Gridni yoqish?", a: "display:grid", options: ["flex", "grid", "display:grid", "table"] },
        { q: "15) Element tartibi?", a: "order", options: ["z-index", "order", "index", "sort"] },
        { q: "16) align-items vazifasi?", a: "Vertikal tekislash", options: ["Gorizontal", "Vertikal tekislash", "Rang", "O'lcham"] },
        { q: "17) Position relative nima?", a: "O'z joyiga nisbatan", options: ["Sahifaga", "O'z joyiga nisbatan", "Ota elementga", "Qat'iy"] },
        { q: "18) Transform rotate nima?", a: "Aylantirish", options: ["Kattartirish", "Aylantirish", "Surish", "Qiyshaytirish"] },
        { q: "19) Transition nima?", a: "Silliq o'tish", options: ["Vaqt", "Silliq o'tish", "Tezlik", "Rang"] },
        { q: "20) Z-index nima?", a: "Qatlam tartibi", options: ["Rang", "Kenglik", "Qatlam tartibi", "Balandlik"] }
    ],
    js: [
        { q: "1) JS nima?", a: "Interaktiv til", options: ["Stil tili", "Belgilash tili", "Interaktiv til", "Baza tili"] },
        { q: "2) O'zgaruvchi e'lon qilish?", a: "let, var, const", options: ["make", "let, var, const", "int", "new"] },
        { q: "3) Const nima?", a: "O'zgarmas", options: ["O'zgaruvchi", "O'zgarmas", "Funksiya", "Massiv"] },
        { q: "4) console.log()?", a: "Konsolga chiqarish", options: ["Alert", "Konsolga chiqarish", "Yozish", "O'chirish"] },
        { q: "5) Boolean turi?", a: "true/false", options: ["1/0", "text", "true/false", "null"] },
        { q: "6) Qat'iy tenglik?", a: "===", options: ["=", "==", "===", "!="] },
        { q: "7) Shart operatori?", a: "if", options: ["for", "if", "while", "switch"] },
        { q: "8) Sikl turi?", a: "for", options: ["if", "for", "const", "let"] },
        { q: "9) Funksiya e'loni?", a: "function nomi()", options: ["function nomi()", "nomi()", "func", "call"] },
        { q: "10) Arrow function?", a: "=>", options: ["->", "=>", ">>", ">"] },
        { q: "11) Array belgisi?", a: "[]", options: ["{}", "[]", "()", "<>"] },
        { q: "12) Massivga qo'shish?", a: "push", options: ["add", "push", "pop", "get"] },
        { q: "13) DOM nima?", a: "Obyektlar modeli", options: ["Baza", "Obyektlar modeli", "Server", "Brauzer"] },
        { q: "14) ID orqali olish?", a: "getElementById", options: ["getId", "getElementById", "select", "find"] },
        { q: "15) Event qo'shish?", a: "addEventListener", options: ["onEvent", "addEventListener", "set", "get"] },
        { q: "16) Click nima?", a: "Bosish", options: ["Bosish", "Yozish", "Scroll", "Hover"] },
        { q: "17) Taymer funksiyasi?", a: "setTimeout", options: ["wait", "delay", "setTimeout", "stop"] },
        { q: "18) Undefined nima?", a: "Berilmagan qiymat", options: ["Bo'sh", "Berilmagan qiymat", "Nol", "Xato"] },
        { q: "19) Null nima?", a: "Ataylab bo'shatilgan", options: ["Nol", "Ataylab bo'shatilgan", "Xato", "Yo'q"] },
        { q: "20) typeof nima?", a: "Turni aniqlaydi", options: ["Qiymat", "Turni aniqlaydi", "O'chiradi", "Qo'shadi"] },
        { q: "21) Tasodifiy son?", a: "Math.random()", options: ["rand()", "Math.random()", "random()", "Math.floor()"] },
        { q: "22) String nima?", a: "Matn", options: ["Son", "Matn", "Mantiq", "Obyekt"] },
        { q: "23) Number nima?", a: "Son", options: ["Matn", "Son", "Mantiq", "Massiv"] },
        { q: "24) Massiv uzunligi?", a: "length", options: ["size", "count", "length", "index"] },
        { q: "25) Alert nima?", a: "Xabar oynasi", options: ["Xabar oynasi", "Kiritish", "Tasdiqlash", "Konsol"] },
        { q: "26) Confirm nima?", a: "Tasdiqlash", options: ["Xabar", "Tasdiqlash", "Kiritish", "Xato"] },
        { q: "27) Prompt nima?", a: "Kiritish", options: ["Xabar", "Tasdiqlash", "Kiritish", "Konsol"] },
        { q: "28) querySelector nima?", a: "Selektor orqali olish", options: ["ID orqali", "Selektor orqali", "Rang", "O'lcham"] },
        { q: "29) Object belgisi?", a: "{}", options: ["[]", "{}", "()", "||"] },
        { q: "30) Hoisting nima?", a: "Yuqoriga ko'tarilish", options: ["Pastga tushish", "Yuqoriga ko'tarilish", "Yozish", "O'chirish"] }
    ]
};

// 2. IDLARNI ULASH
const mainContent = document.getElementById('main-content');
const catSelector = document.getElementById('category-selector');
const startBtn = document.getElementById('start-test-btn');
const backBtn = document.getElementById('back-home-btn');
const lastResultDiv = document.getElementById('last-result');

// 3. SAVOLLARNI EKRANGA CHIQARISH (HOME)
function showQuestions() {
    startBtn.classList.remove('hidden');
    backBtn.classList.add('hidden');
    catSelector.classList.add('hidden');
    mainContent.innerHTML = "";

    for (let cat in quizData) {
        let section = document.createElement('div');
        section.className = 'category-card';
        let html = `<h2 class="category-title">${cat.toUpperCase()} Savol-Javoblari</h2>`;
        quizData[cat].forEach(item => {
            html += `
                <div class="quiz-item">
                    <span class="question">${item.q}</span>
                    <div class="answer">Javob: <strong>${item.a}</strong></div>
                </div>`;
        });
        section.innerHTML = html;
        mainContent.appendChild(section);
    }
}

// 4. TEST REJIMIGA O'TISH
startBtn.addEventListener('click', () => {
    mainContent.innerHTML = "";
    startBtn.classList.add('hidden');
    backBtn.classList.remove('hidden');
    catSelector.classList.remove('hidden');
});

backBtn.addEventListener('click', showQuestions);

// 5. TESTNI BOSHLASH
window.initTest = function(type) {
    catSelector.classList.add('hidden');
    const questions = quizData[type];
    let html = `<h2>${type.toUpperCase()} Testi</h2>`;
    questions.forEach((item, index) => {
        html += `
            <div class="test-card">
                <p><strong>${index + 1}. ${item.q}</strong></p>
                <div class="options">
                    ${item.options.map(opt => `<label><input type="radio" name="q${index}" value="${opt}"> ${opt}</label>`).join('')}
                </div>
            </div>`;
    });
    html += `<button class="btn primary" onclick="checkResults('${type}')">Natijani tekshirish</button>`;
    mainContent.innerHTML = html;
};

// 6. NATIJANI TEKSHIRISH (Uchchala natijani saqlash uchun)
window.checkResults = function(type) {
    const questions = quizData[type];
    let score = 0;
    questions.forEach((item, index) => {
        const sel = document.querySelector(`input[name="q${index}"]:checked`);
        if (sel && sel.value === item.a) score++;
    });

    const percent = Math.round((score / questions.length) * 100);
    const categoryName = type.toUpperCase();
    const resText = `${categoryName}: ${questions.length}/${score} (${percent}%)`;

    // Har bir yo'nalishni alohida saqlaymiz
    localStorage.setItem(`result_${type}`, resText);

    // Ekranda hammasini yangilab ko'rsatamiz
    updateResultDisplay();

    mainContent.innerHTML = `
        <div class="category-card" style="text-align:center">
            <h1>${categoryName} Natijangiz: ${score} / ${questions.length}</h1>
            <p style="font-size: 1.5rem; color: #2c3e50;">Ko'rsatkich: ${percent}%</p>
            <button class="btn primary" onclick="showQuestions()">Bosh sahifaga qaytish</button>
        </div>`;
};

// Natijalarni headerda ko'rsatish funksiyasi
function updateResultDisplay() {
    const htmlRes = localStorage.getItem('result_html') || "HTML: yechilmagan";
    const cssRes = localStorage.getItem('result_css') || "CSS: yechilmagan";
    const jsRes = localStorage.getItem('result_js') || "JS: yechilmagan";

    // Headerdagi natija joyiga uchalasini ham chiqaramiz
    lastResultDiv.innerHTML = `
        <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
            <span>${htmlRes}</span> | <span>${cssRes}</span> | <span>${jsRes}</span>
        </div>`;
}

// Sahifa yuklanganda hammasini chiqarish
window.onload = () => {
    showQuestions();
    updateResultDisplay();
};
