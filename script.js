
let count = 0;
let cart = [];
let english = false;

const langBtn = document.getElementById("langBtn");

langBtn.addEventListener("click", () => {
  english = !english;

  document.body.classList.toggle("en", english);
  document.documentElement.lang = english ? "en" : "fa";
  document.documentElement.dir = english ? "ltr" : "rtl";

  document.querySelectorAll("[data-fa]").forEach(el => {
    el.textContent = english ? el.dataset.en : el.dataset.fa;
  });

  document.getElementById("heroTitle").textContent =
    english ? "The aroma of life in every cup" : "عطر زندگی در هر فنجان";

  document.getElementById("heroDesc").textContent =
    english ? "Welcome to the world of special coffee and freshly roasted beans." :
    "به دنیای قهوه‌های خاص و دانه‌های تازه‌برشت خوش آمدی.";

  document.getElementById("shopBtn").textContent =
    english ? "Explore Products" : "مشاهده محصولات";

  document.getElementById("productsTitle").textContent =
    english ? "A selection of the finest coffees" : "انتخابی از بهترین قهوه‌ها";

  document.getElementById("productsDesc").textContent =
    english ? "Find your favourite flavour." : "طعم مورد علاقه‌ات را پیدا کن.";

  document.getElementById("aboutTitle").textContent =
    english ? "Coffee is more than a drink!" : "قهوه فقط یک نوشیدنی نیست!";

  document.getElementById("aboutDesc").textContent =
    english ? "Coffee means a little pause, deep calm and the beginning of a beautiful day." :
    "قهوه یعنی مکثی کوتاه، آرامشی عمیق و شروع یک روز زیبا.";

  document.getElementById("cartTitle").textContent =
    english ? "My shopping bag" : "سبد خرید من";

  langBtn.textContent = english ? "FA" : "EN";
});

document.querySelectorAll(".add").forEach(button => {
  button.addEventListener("click", () => {
    const name = english ? button.dataset.nameEn : button.dataset.nameFa;

    cart.push(name);
    count++;

    document.getElementById("cartCount").textContent = count;
    updateCart();

    button.textContent = english ? "Added ✓" : "اضافه شد ✓";

    setTimeout(() => {
      button.textContent = english ? "Add to bag +" : "افزودن به سبد +";
    }, 1200);
  });
});

function updateCart() {
  const items = document.getElementById("cartItems");

  if (cart.length === 0) {
    items.textContent = english ? "Your cart is empty." : "سبد خرید خالی است.";
    return;
  }

  items.innerHTML = cart.map(item =>
    `<div>☕ ${item}</div>`
  ).join("");
}

document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("cartPanel").classList.add("open");
});

document.getElementById("closeCart").addEventListener("click", () => {
  document.getElementById("cartPanel").classList.remove("open");
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    const category = button.dataset.filter;

    document.querySelectorAll(".product-card").forEach(card => {
      card.style.display =
        category === "all" || card.dataset.category === category
          ? ""
          : "none";
    });
  });
});
