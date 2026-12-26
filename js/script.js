// Navigation and motion
const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
  ? 0
  : 240;
const menu = $("#menu");
function toggleMenu() {
  const open = menu.attr("aria-expanded") === "true";
  menu.attr("aria-expanded", String(!open));
  $("#links").stop(true, true)[open ? "slideUp" : "slideDown"](duration);
}
menu.on("click", toggleMenu);
$(document).on("keydown", (event) => {
  if (event.key === "Escape" && menu.attr("aria-expanded") === "true") {
    toggleMenu();
    menu.focus();
  }
});
$("#year").text(new Date().getFullYear());
$(window).on("scroll", () => $("#top").prop("hidden", window.scrollY < 420));
$("#top").on("click", () =>
  $("html,body").stop().animate({ scrollTop: 0 }, duration),
);
if (duration && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        observer.unobserve(entry.target);
      }
  });
  document
    .querySelectorAll(".hero,.about,.grid article")
    .forEach((item) => observer.observe(item));
}
// Keep the initials visible until the portrait loads.
const photo = document.querySelector("[data-photo]");
if (photo) {
  photo.onload = () => (photo.hidden = false);
  photo.src = photo.dataset.photo;
}
$(".save,.print").on("click", () => window.print());
if (location.hash === "#pdf")
  window.addEventListener("load", () => window.print());
$("#copy").on("click", async () => {
  const email = document.querySelector('main a[href^="mailto"]');
  try {
    await navigator.clipboard.writeText(email.textContent.trim());
    $("[role=status]").text("Email copied.");
  } catch {
    window.getSelection().selectAllChildren(email);
    $("[role=status]").text("Email selected. Press Ctrl+C or ⌘C to copy.");
  }
});
