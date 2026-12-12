const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");
menuIcon.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryCards = document.querySelectorAll(".gallery-card");
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        const category = button.getAttribute("data-category");
        galleryCards.forEach(function (card) {
            const cardCategory = card.getAttribute("data-category");
            if (category === "all" || category === cardCategory) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });
    });
});

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const eventType = document.getElementById("event-type").value;
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("form-message");

        if (!name || !email || !phone || !eventType || !message) {
            formMessage.style.color = "red";
            formMessage.textContent = "Please fill in all fields.";
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            formMessage.style.color = "red";
            formMessage.textContent = "Please enter a valid email address.";
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            formMessage.style.color = "red";
            formMessage.textContent = "Please enter a valid 10-digit phone number.";
            return;
        }

        formMessage.style.color = "green";
        formMessage.textContent = "Thank you! Your message has been submitted successfully.";

        contactForm.reset();

    });

}