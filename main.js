// Update Time Functionality
function updateTime() {
    const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        timeZoneName: 'short',
        hour12: false
    };

    const now = new Date().toLocaleTimeString('en-IN', options);
    const timeElement = document.getElementById('time');
    if (timeElement) {
        timeElement.textContent = now;
    }
}

setInterval(updateTime, 1000);

// Scroll reveal logic (optional but nice)
function handleScroll() {
    const header = document.querySelector('.header');
    if (header) {
        header.classList.toggle('sticky', window.scrollY > 100);
    }
}

window.addEventListener('scroll', handleScroll);

// Main Initialization Function
function initPage() {
    updateTime();

    // Typed.js Initialization (only if element exists)
    const typedElement = document.querySelector(".text");
    if (typedElement) {
        new Typed(".text", {
            strings: ["Java Developer", "Backend Developer", "Frontend Developer"],
            typeSpeed: 100,
            backSpeed: 100,
            backDelay: 1000,
            loop: true
        });
    }

    // Hamburger Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const navbar = document.getElementById("navbar");
    if (menuToggle && navbar) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navbar.classList.toggle("active");
        });
    }

    // Certificate Modal Functionality
    const cards = document.querySelectorAll(".certificate-card");
    const modal = document.getElementById("certificateModal");
    const modalImg = document.getElementById("modalImage");
    const modalTitle = document.getElementById("modalTitle");
    const modalOrg = document.getElementById("modalOrg");
    const closeBtn = document.querySelector(".certificate-modal .close");

    if (cards.length && modal && modalImg && modalTitle && modalOrg && closeBtn) {
        cards.forEach(card => {
            card.addEventListener("click", () => {
                modal.style.display = "flex";
                modalImg.src = card.querySelector("img").src;
                modalTitle.textContent = card.querySelector("h3").textContent;
                modalOrg.textContent = card.querySelector("p").textContent;
            });
        });

        closeBtn.addEventListener("click", () => {
            modal.style.display = "none";
        });

        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.style.display = "none";
            }
        });
    }
}

// Run on every page load
document.addEventListener('DOMContentLoaded', initPage);
