console.log("JavaScript is connected!");
// grab all the nav links and the sections they point to
const navLinks = document.querySelectorAll(".menu ul li a");
const sections = document.querySelectorAll("section[id]");

// ---- 1. underline the nav link for whichever section is on screen ----

const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");

            // remove "active" from every link first
            navLinks.forEach((link) => link.classList.remove("active"));

            // then add it back to the link that matches this section
            const currentLink = document.querySelector(`.menu ul li a[href="#${id}"]`);
            if (currentLink) {
                currentLink.classList.add("active");
            }
        }
    });
}, {
    threshold: 0.4 // section counts as "in view" once 40% of it is visible
});

sections.forEach((section) => navObserver.observe(section));

// ---- 2. fade the cards in as they scroll into view ----

const fadeElements = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.2
});

fadeElements.forEach((el) => fadeObserver.observe(el));