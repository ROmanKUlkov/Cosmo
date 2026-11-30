// 1. Анимация звёздного неба на Canvas
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 140; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.8,
        speed: Math.random() * 0.6 + 0.1
    });
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    });
    requestAnimationFrame(animateStars);
}
animateStars();

// 2. Плавное появление элементов при прокрутке + запуск счётчиков
const reveals = document.querySelectorAll(".reveal");
let countersStarted = false;

function handleScroll() {
    reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 80) {
            el.classList.add("active");
        }
    });

    // Анимация чисел статистики
    const statsSection = document.getElementById("about");
    if (!countersStarted && statsSection.getBoundingClientRect().top < window.innerHeight) {
        countersStarted = true;
        document.querySelectorAll(".counter").forEach(counter => {
            const target = +counter.getAttribute("data-target");
            let current = 0;
            const step = Math.ceil(target / 60);
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = current;
                }
            }, 25);
        });
    }
}
window.addEventListener("scroll", handleScroll);
handleScroll();

// 3. Фильтрация карточек направлений
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");

        cards.forEach(card => {
            if (filter === "all" || card.getAttribute("data-category") === filter) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// 4. Калькулятор стоимости полёта
const destSelect = document.getElementById("dest-select");
const passengersRange = document.getElementById("passengers");
const passengersVal = document.getElementById("passengers-val");
const vipCheckbox = document.getElementById("vip-cabin");
const totalPriceEl = document.getElementById("total-price");

function calculatePrice() {
    const base = +destSelect.value;
    const count = +passengersRange.value;
    const vip = vipCheckbox.checked ? 15000 : 0;
    passengersVal.textContent = count;
    const total = (base + vip) * count;
    totalPriceEl.textContent = "$" + total.toLocaleString("ru-RU");
}

destSelect.addEventListener("change", calculatePrice);
passengersRange.addEventListener("input", calculatePrice);
vipCheckbox.addEventListener("change", calculatePrice);

// 5. Слайдер отзывов
const reviewsData = [
    { text: "«Увидеть Землю целиком из иллюминатора — это чувство невозможно описать словами. Полёт прошёл идеально мягко!»", author: "— Елена Соколова, рейс №104" },
    { text: "«Невесомость в отеле Аврора и ужин с видом на ночные огни городов — лучшее путешествие в моей жизни.»", author: "— Максим Орлов, рейс №118" },
    { text: "«Прогулка по Луне превзошла все ожидания. Команда инструкторов работает на высочайшем уровне!»", author: "— Артём Волков, миссия Луна-7" }
];

function setReview(index) {
    document.getElementById("review-text").textContent = reviewsData[index].text;
    document.getElementById("review-author").textContent = reviewsData[index].author;
    document.querySelectorAll(".dot").forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
    });
}

// 6. Модальное окно
function openModal(tourName = "") {
    document.getElementById("modal").style.display = "flex";
    document.getElementById("selected-tour").textContent = tourName
        ? `Выбранный тур: ${tourName}`
        : "Заполните форму, и мы свяжемся с вами";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function submitForm(e) {
    e.preventDefault();
    alert("Спасибо! Ваша заявка на космический полёт принята.");
    closeModal();
}
