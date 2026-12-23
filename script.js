
// MOBILE MENU

function toggleMenu() {
    document.getElementById("navLinks")
        .classList.toggle("active");
}

// CLOSE MENU WHEN LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks")
            .classList.remove("active");
    });
});

// DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});

// CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// BOOKING FORM

document.getElementById("bookingForm")
    .addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const model = document.getElementById("mobileModel").value.trim();
    const service = document.getElementById("service").value;
    const problem = document.getElementById("problem").value.trim();

    const message = document.getElementById("message");

    // NAME VALIDATION

    if (name.length < 2) {
        message.textContent = "Please enter a valid name.";
        message.style.color = "red";
        return;
    }

    // PHONE VALIDATION

    if (!/^[6-9]\d{9}$/.test(phone)) {
        message.textContent = "Enter a valid 10-digit mobile number.";
        message.style.color = "red";
        return;
    }

    // BOOKING DETAILS

    const bookingMessage =
        "Hello Mobile Doctor!%0A%0A" +
        "New Service Booking%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Phone: " + encodeURIComponent(phone) + "%0A" +
        "Mobile: " + encodeURIComponent(model) + "%0A" +
        "Service: " + encodeURIComponent(service) + "%0A" +
        "Problem: " + encodeURIComponent(problem);

    message.textContent = "Opening WhatsApp to send your booking...";
    message.style.color = "green";

    // OPEN WHATSAPP

    const whatsappURL =
        "https://wa.me/919514019841?text=" + bookingMessage;

    window.open(whatsappURL, "_blank");

});
