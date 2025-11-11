document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    link.addEventListener("mouseenter", () => link.style.color = "#ffea00");
    link.addEventListener("mouseleave", () => link.style.color = "white");
  });
});