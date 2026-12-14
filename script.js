const services = {
  face: [
    ["Чистка лица", "60 мин", "1 400 Kč"],
    ["Увлажняющий уход", "75 мин", "1 800 Kč"],
    ["Пилинг и маска", "50 мин", "1 600 Kč"],
    ["Массаж лица", "30 мин", "900 Kč"]
  ],
  hair: [
    ["Женская стрижка", "60 мин", "1 300 Kč"],
    ["Окрашивание в один тон", "120 мин", "2 600 Kč"],
    ["Укладка", "45 мин", "800 Kč"],
    ["Уход для волос", "40 мин", "1 100 Kč"]
  ],
  nails: [
    ["Маникюр классический", "50 мин", "700 Kč"],
    ["Маникюр с гель-лаком", "90 мин", "1 100 Kč"],
    ["Педикюр", "75 мин", "1 200 Kč"],
    ["Снятие покрытия", "20 мин", "300 Kč"]
  ]
};

const list = document.getElementById("prices");
const tabs = document.querySelectorAll(".tab");

function showTab(key) {
  list.innerHTML = services[key]
    .map(([name, time, cost]) =>
      `<li><span>${name}<span class="time">${time}</span></span><span class="cost">${cost}</span></li>`)
    .join("");
  tabs.forEach(t => t.classList.toggle("active", t.dataset.tab === key));
}
tabs.forEach(t => t.addEventListener("click", () => showTab(t.dataset.tab)));
showTab("face");

// header shadow on scroll
const header = document.getElementById("top");
addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });

// mobile menu
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", false);
  }
});

// booking form
const form = document.getElementById("form");
const msg = document.getElementById("msg");
form.date.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", e => {
  e.preventDefault();
  const phoneOk = /^[+\d][\d\s()-]{6,}$/.test(form.phone.value.trim());
  const checks = [
    [form.name, form.name.value.trim().length > 1],
    [form.phone, phoneOk],
    [form.date, !!form.date.value]
  ];
  checks.forEach(([el, ok]) => el.classList.toggle("invalid", !ok));

  if (checks.some(([, ok]) => !ok)) {
    msg.className = "msg err";
    msg.textContent = "Проверьте выделенные поля: имя, телефон и дату.";
    return;
  }
  msg.className = "msg ok";
  msg.textContent = `Спасибо, ${form.name.value.trim()}! Мы позвоним вам в течение дня и подтвердим запись.`;
  form.reset();
  form.date.min = new Date().toISOString().split("T")[0];
});
