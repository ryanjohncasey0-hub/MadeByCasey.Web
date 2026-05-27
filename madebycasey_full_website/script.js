const menuButton = document.querySelector(".mobile-menu-btn");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => revealObserver.observe(element));

const applicationForm = document.getElementById("applicationForm");

if (applicationForm) {
  applicationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const form = new FormData(applicationForm);
    const name = form.get("name") || "";
    const email = form.get("email") || "";
    const phone = form.get("phone") || "";
    const business = form.get("business") || "";
    const website = form.get("website") || "";
    const service = form.get("service") || "";
    const budget = form.get("budget") || "";
    const message = form.get("message") || "";

    const subject = encodeURIComponent(`New Made.By.Casey Application - ${business || name}`);
    const body = encodeURIComponent(
`Name: ${name}
Email: ${email}
Phone: ${phone}
Business: ${business}
Website/Socials: ${website}
Service Needed: ${service}
Monthly Budget: ${budget}

Project Details:
${message}`
    );

    window.location.href = `mailto:madebycasey.ryan@gmail.com?subject=${subject}&body=${body}`;
  });
}
