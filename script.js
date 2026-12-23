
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

    // MOBILE BRAND AND MODEL DATABASE

const mobileModels = {

    Samsung: [
        "Galaxy S24",
        "Galaxy S23",
        "Galaxy S22",
        "Galaxy S21",
        "Galaxy A55",
        "Galaxy A54",
        "Galaxy A35",
        "Galaxy A34",
        "Galaxy A15",
        "Galaxy A14",
        "Galaxy M55",
        "Galaxy M51",
        "Galaxy M31",
        "Galaxy M21",
        "Galaxy J7",
        "Galaxy J2",
        "Galaxy J1"
    ],

    Apple: [
        "iPhone 16",
        "iPhone 15",
        "iPhone 14",
        "iPhone 13",
        "iPhone 12",
        "iPhone 11",
        "iPhone X",
        "iPhone XR",
        "iPhone XS",
        "iPhone 8",
        "iPhone 7",
        "iPhone 6s",
        "iPhone 5s",
        "iPhone 4s"
    ],

    Vivo: [
        "Vivo V40",
        "Vivo V30",
        "Vivo V29",
        "Vivo V27",
        "Vivo V25",
        "Vivo Y200",
        "Vivo Y100",
        "Vivo Y56",
        "Vivo Y33T",
        "Vivo Y21",
        "Vivo Y20",
        "Vivo Y12",
        "Vivo Y11",
        "Vivo S1 Pro"
    ],

    Oppo: [
        "Oppo Reno 12",
        "Oppo Reno 11",
        "Oppo Reno 10",
        "Oppo F27",
        "Oppo F25",
        "Oppo F21 Pro",
        "Oppo A78",
        "Oppo A58",
        "Oppo A57",
        "Oppo A17",
        "Oppo A15",
        "Oppo A5"
    ],

    Realme: [
        "Realme 13 Pro",
        "Realme 12 Pro",
        "Realme 11 Pro",
        "Realme 10",
        "Realme 9",
        "Realme 8",
        "Realme 7",
        "Realme C67",
        "Realme C55",
        "Realme C35",
        "Realme C25",
        "Realme Narzo 50"
    ],

    Redmi: [
        "Redmi Note 13",
        "Redmi Note 12",
        "Redmi Note 11",
        "Redmi Note 10",
        "Redmi Note 9",
        "Redmi 13C",
        "Redmi 12",
        "Redmi 10",
        "Redmi 9",
        "Redmi 8",
        "Redmi 7",
        "Redmi 5A",
        "Redmi 4A",
        "Redmi 3S"
    ],

    Xiaomi: [
        "Xiaomi 14",
        "Xiaomi 13",
        "Xiaomi 12",
        "Xiaomi 11",
        "Xiaomi 11 Lite"
    ],

    POCO: [
        "POCO X6 Pro",
        "POCO X6",
        "POCO X5",
        "POCO M6 Pro",
        "POCO M5",
        "POCO M4",
        "POCO C65",
        "POCO F5",
        "POCO F4"
    ],

    OnePlus: [
        "OnePlus 12",
        "OnePlus 11",
        "OnePlus 10 Pro",
        "OnePlus Nord 4",
        "OnePlus Nord 3",
        "OnePlus Nord CE 3",
        "OnePlus 9",
        "OnePlus 8"
    ],

    Motorola: [
        "Moto G85",
        "Moto G84",
        "Moto G73",
        "Moto G54",
        "Moto G34",
        "Moto Edge 50",
        "Moto Edge 40"
    ],

    Nokia: [
        "Nokia G42",
        "Nokia G21",
        "Nokia C32",
        "Nokia C22",
        "Nokia 5.4",
        "Nokia 6.1"
    ],

    iQOO: [
        "iQOO 12",
        "iQOO 11",
        "iQOO Neo 9",
        "iQOO Z9",
        "iQOO Z7",
        "iQOO Z6"
    ],

    Infinix: [
        "Infinix Note 40",
        "Infinix Note 30",
        "Infinix Hot 40",
        "Infinix Hot 30",
        "Infinix Smart 8"
    ],

    Tecno: [
        "Tecno Camon 30",
        "Tecno Spark 20",
        "Tecno Pova 6",
        "Tecno Pop 8"
    ],

    Nothing: [
        "Nothing Phone 2",
        "Nothing Phone 2a",
        "Nothing Phone 1"
    ],

    Lava: [
        "Lava Blaze 5G",
        "Lava Agni 2",
        "Lava Yuva 3",
        "Lava Storm 5G"
    ]

};


// GET HTML ELEMENTS

const brandSelect = document.getElementById("mobileBrand");

const modelSelect = document.getElementById("mobileModel");

const manualModelBox = document.getElementById("manualModelBox");

const manualBrandBox = document.getElementById("manualBrandBox");

const manualModel = document.getElementById("manualModel");

const manualBrand = document.getElementById("manualBrand");


// WHEN BRAND CHANGES

brandSelect.addEventListener("change", function () {

    const selectedBrand = this.value;

    // Reset model dropdown

    modelSelect.innerHTML =
        '<option value="">Choose Mobile Model</option>';

    manualModelBox.style.display = "none";

    manualBrandBox.style.display = "none";

    manualModel.required = false;

    manualBrand.required = false;

    manualModel.value = "";

    manualBrand.value = "";

    // Other brand

    if (selectedBrand === "Other") {

        modelSelect.disabled = true;

        manualBrandBox.style.display = "block";

        manualBrand.required = true;

        manualModelBox.style.display = "block";

        manualModel.required = true;

        return;
    }

    // No brand selected

    if (!selectedBrand) {

        modelSelect.disabled = true;

        return;

    }

    // Display available models

    modelSelect.disabled = false;

    const models = mobileModels[selectedBrand] || [];

    models.forEach(function (model) {

        const option = document.createElement("option");

        option.value = model;

        option.textContent = model;

        modelSelect.appendChild(option);

    });

    // Add manual entry option

    const otherOption = document.createElement("option");

    otherOption.value = "Other";

    otherOption.textContent = "Other / Model Not Listed";

    modelSelect.appendChild(otherOption);

});


// WHEN MODEL CHANGES

modelSelect.addEventListener("change", function () {

    if (this.value === "Other") {

        manualModelBox.style.display = "block";

        manualModel.required = true;

    } else {

        manualModelBox.style.display = "none";

        manualModel.required = false;

        manualModel.value = "";

    }

});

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
