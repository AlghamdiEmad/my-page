// Small enhancements for the portfolio page.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Keep the project counter in sync when you add or remove project-card elements.
  const projectCards = document.querySelectorAll(".project-card");
  const count = document.getElementById("project-count");
  if (count) {
    const total = String(projectCards.length).padStart(2, "0");
    count.textContent = `${total} ${projectCards.length === 1 ? "PROJECT" : "PROJECTS"}`;
  }

  // Reveal sections gently as they enter the viewport.
  const revealTargets = document.querySelectorAll(
    ".hero-copy, .hero-bottom, .section-heading, .project-card, .footer"
  );
  revealTargets.forEach((element) => element.classList.add("reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }
});

/*
  ADDING A PROJECT:
  1) Duplicate an <article class="project-card"> block in index.html.
  2) Update its link, title, category and description.
  3) To use an image later, replace the .project-art placeholder with:
     <img class="project-image" src="images/your-image.jpg" alt="Project name">
  4) Add the image file inside an "images" folder beside these files.
  No CSS or JavaScript edits are needed.
*/
