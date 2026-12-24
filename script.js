
// ========================================
// MOBILE DOCTOR - MAIN JAVASCRIPT
// ========================================


// 1. MOBILE MENU
// ========================================

function toggleMenu() {
    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}


// CLOSE MENU WHEN LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        document.getElementById("navLinks")
            .classList.remove("active");

    });

});


// 2. DARK AND LIGHT MODE
// ========================================

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {

            themeBtn.textContent = "☀️";

        } else {

            themeBtn.textContent = "🌙";

        }

    });

}


// 3. CURRENT YEAR
// ========================================

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 4. MOBILE BRAND AND MODEL DATABASE
// ========================================

const mobileModels = {

    Samsung: [
        "Galaxy S24", "Galaxy S23", "Galaxy S22",
        "Galaxy S21", "Galaxy A55", "Galaxy A54",
        "Galaxy A35", "Galaxy A34", "Galaxy A15",
        "Galaxy A14", "Galaxy M55", "Galaxy M51",
        "Galaxy M31", "Galaxy M21", "Galaxy J7",
        "Galaxy J2", "Galaxy J1"
    ],

    Apple: [
        "iPhone 16", "iPhone 15", "iPhone 14",
        "iPhone 13", "iPhone 12", "iPhone 11",
        "iPhone X", "iPhone XR", "iPhone XS",
        "iPhone 8", "iPhone 7", "iPhone 6s",
        "iPhone 5s", "iPhone 4s"
    ],

    Vivo: [
        "Vivo V40", "Vivo V30", "Vivo V29",
        "Vivo V27", "Vivo V25", "Vivo Y200",
        "Vivo Y100", "Vivo Y56", "Vivo Y33T",
        "Vivo Y21", "Vivo Y20", "Vivo Y12",
        "Vivo Y11", "Vivo S1 Pro"
    ],

    Oppo: [
        "Oppo Reno 12", "Oppo Reno 11",
        "Oppo Reno 10", "Oppo F27", "Oppo F25",
        "Oppo F21 Pro", "Oppo A78", "Oppo A58",
        "Oppo A57", "Oppo A17", "Oppo A15",
        "Oppo A5"
    ],

    Realme: [
        "Realme 13 Pro", "Realme 12 Pro",
        "Realme 11 Pro", "Realme 10", "Realme 9",
        "Realme 8", "Realme 7", "Realme C67",
        "Realme C55", "Realme C35", "Realme C25",
        "Realme Narzo 50"
    ],

    Redmi: [
        "Redmi Note 13", "Redmi Note 12",
        "Redmi Note 11", "Redmi Note 10",
        "Redmi Note 9", "Redmi 13C", "Redmi 12",
        "Redmi 10", "Redmi 9", "Redmi 8",
        "Redmi 7", "Redmi 5A", "Redmi 4A",
        "Redmi 3S"
    ],

    Xiaomi: [
        "Xiaomi 14", "Xiaomi 13", "Xiaomi 12",
        "Xiaomi 11", "Xiaomi 11 Lite"
    ],

    POCO: [
        "POCO X6 Pro", "POCO X6", "POCO X5",
        "POCO M6 Pro", "POCO M5", "POCO M4",
        "POCO C65", "POCO F5", "POCO F4"
    ],

    OnePlus: [
        "OnePlus 12", "OnePlus 11", "OnePlus 10 Pro",
        "OnePlus Nord 4", "OnePlus Nord 3",
        "OnePlus Nord CE 3", "OnePlus 9",
        "OnePlus 8"
    ],

    Motorola: [
        "Moto G85", "Moto G84", "Moto G73",
        "Moto G54", "Moto G34", "Moto Edge 50",
        "Moto Edge 40"
    ],

    Nokia: [
        "Nokia G42", "Nokia G21", "Nokia C32",
        "Nokia C22", "Nokia 5.4", "Nokia 6.1"
    ],

    iQOO: [
        "iQOO 12", "iQOO 11", "iQOO Neo 9",
        "iQOO Z9", "iQOO Z7", "iQOO Z6"
    ],

    Infinix: [
        "Infinix Note 40", "Infinix Note 30",
        "Infinix Hot 40", "Infinix Hot 30",
        "Infinix Smart 8"
    ],

    Tecno: [
        "Tecno Camon 30", "Tecno Spark 20",
        "Tecno Pova 6", "Tecno Pop 8"
    ],

    Nothing: [
        "Nothing Phone 2", "Nothing Phone 2a",
        "Nothing Phone 1"
    ],

    Lava: [
        "Lava Blaze 5G", "Lava Agni 2",
        "Lava Yuva 3", "Lava Storm 5G"
    ]

};


// 5. GET FORM ELEMENTS
// ========================================

const brandSelect = document.getElementById("mobileBrand");
const modelSelect = document.getElementById("mobileModel");

const manualModelBox = document.getElementById("manualModelBox");
const manualBrandBox = document.getElementById("manualBrandBox");

const manualModel = document.getElementById("manualModel");
const manualBrand = document.getElementById("manualBrand");


// 6. BRAND SELECTION
// ========================================

if (brandSelect && modelSelect) {

    brandSelect.addEventListener("change", function () {

        const selectedBrand = this.value;

        // RESET MODEL DROPDOWN

        modelSelect.innerHTML =
            '<option value="">Choose Mobile Model</option>';

        modelSelect.disabled = true;

        manualModelBox.style.display = "none";
        manualBrandBox.style.display = "none";

        manualModel.required = false;
        manualBrand.required = false;

        manualModel.value = "";
        manualBrand.value = "";


        // OTHER BRAND

        if (selectedBrand === "Other") {

            manualBrandBox.style.display = "block";
            manualModelBox.style.display = "block";

            manualBrand.required = true;
            manualModel.required = true;

            return;

        }


        // NO BRAND SELECTED

        if (!selectedBrand) {

            return;

        }


        // LOAD MODELS

        const models = mobileModels[selectedBrand] || [];

        modelSelect.disabled = false;

        models.forEach(model => {

            const option = document.createElement("option");

            option.value = model;
            option.textContent = model;

            modelSelect.appendChild(option);

        });


        // OTHER MODEL OPTION

        const otherOption = document.createElement("option");

        otherOption.value = "Other";
        otherOption.textContent = "Other / Model Not Listed";

        modelSelect.appendChild(otherOption);

    });


    // 7. MODEL SELECTION
    // ========================================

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

}


// 8. BOOKING FORM
// ========================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();


        // GET CUSTOMER DETAILS

        const name = document.getElementById("customerName").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const brand = brandSelect.value;

        const model = modelSelect.value;

        const service = document.getElementById("service").value;

        const problem = document.getElementById("problem").value.trim();

        const message = document.getElementById("message");


        // 9. NAME VALIDATION

        if (name.length < 2) {

            message.textContent = "Please enter a valid name.";

            message.style.color = "red";

            return;

        }


        // 10. PHONE VALIDATION

        if (!/^[6-9]\d{9}$/.test(phone)) {

            message.textContent = "Enter a valid 10-digit mobile number.";

            message.style.color = "red";

            return;

        }


        // 11. BRAND AND MODEL VALIDATION

        if (!brand) {

            message.textContent = "Please select your mobile brand.";

            message.style.color = "red";

            return;

        }

        if (brand === "Other" && !manualBrand.value.trim()) {

            message.textContent = "Please enter your mobile brand.";

            message.style.color = "red";

            return;

        }

        if (brand !== "Other" && !model) {

            message.textContent = "Please select your mobile model.";

            message.style.color = "red";

            return;

        }


        // 12. FINAL MOBILE DETAILS

        const finalBrand = brand === "Other"
            ? manualBrand.value.trim()
            : brand;

        const finalModel = brand === "Other"
            ? manualModel.value.trim()
            : model === "Other"
                ? manualModel.value.trim()
                : model;


        if (!finalModel) {

            message.textContent = "Please enter your mobile model.";

            message.style.color = "red";

            return;

        }


        // 13. WHATSAPP BOOKING MESSAGE

        const bookingMessage =

            "Hello Mobile Doctor! 📱\n\n" +

            "NEW SERVICE BOOKING\n" +

            "--------------------------\n" +

            "Name: " + name + "\n" +

            "Phone: " + phone + "\n" +

            "Brand: " + finalBrand + "\n" +

            "Mobile: " + finalModel + "\n" +

            "Service: " + service + "\n" +

            "Problem: " + problem + "\n\n" +

            "Thank you!";


        // 14. OPEN WHATSAPP

        const whatsappURL =

            "https://wa.me/919514019841?text=" +

            encodeURIComponent(bookingMessage);


        message.textContent =
            "Opening WhatsApp to send your booking...";

        message.style.color = "green";


        window.open(whatsappURL, "_blank");


    });

}


// ========================================
// MOBILE DOCTOR - JAVASCRIPT END
// ========================================
