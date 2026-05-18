const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const revealItems = document.querySelectorAll(".reveal");
const cartNote = document.querySelector("#cart-note");
let wishlistCount = 0;

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => observer.observe(item));

document.querySelectorAll("[data-product]").forEach((button) => {
  button.addEventListener("click", () => {
    wishlistCount += 1;
    const productName = button.dataset.product;
    cartNote.textContent = `${productName} added to your wishlist. ${wishlistCount} item${wishlistCount === 1 ? "" : "s"} selected.`;
    button.textContent = "Added";
    window.setTimeout(() => {
      button.textContent = "Add";
    }, 1200);
  });
});
