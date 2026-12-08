// Elysian by Sukh and Ashmeet - Interactive Behavior (Modules 6 & 7)

document.addEventListener("DOMContentLoaded", function () {
    setupMobileMenu();
    setupReviewSlider();
    setupFilterGroup("service-filters", ".service-card");
    setupFilterGroup("gallery-filters", ".gallery-item");
    setupFilterGroup("review-filters", ".review-card");
    setupGalleryModal();
    setupWhatsAppBooking();
});

// 1. Mobile Navigation Menu Toggle
function setupMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (!menuToggle || !navLinks) {
        return;
    }

    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("is-open");

        if (navLinks.classList.contains("is-open")) {
            menuToggle.innerText = "Close";
        } else {
            menuToggle.innerText = "Menu";
        }
    });
}

// 2. Home Page Google Reviews Slider (uses modular arithmetic)
function setupReviewSlider() {
    const reviewCards = document.querySelectorAll(".slider-card");
    const prevButton = document.getElementById("prev-review");
    const nextButton = document.getElementById("next-review");
    const statusLabel = document.getElementById("slider-status");

    if (reviewCards.length === 0 || !prevButton || !nextButton || !statusLabel) {
        return;
    }

    let currentIndex = 0;

    function showReview(indexValue) {
        for (let i = 0; i < reviewCards.length; i++) {
            if (i === indexValue) {
                reviewCards[i].classList.remove("is-hidden");
            } else {
                reviewCards[i].classList.add("is-hidden");
            }
        }
        statusLabel.innerText = `Review ${indexValue + 1} of ${reviewCards.length}`;
    }

    nextButton.addEventListener("click", function () {
        currentIndex = (currentIndex + 1) % reviewCards.length;
        showReview(currentIndex);
    });

    prevButton.addEventListener("click", function () {
        currentIndex = (currentIndex - 1 + reviewCards.length) % reviewCards.length;
        showReview(currentIndex);
    });
}

// 3. Reusable Category Filter (Services, Gallery, and Reviews) using Event Delegation
function setupFilterGroup(filterBarId, cardSelector) {
    const filterBar = document.getElementById(filterBarId);
    const cards = document.querySelectorAll(cardSelector);

    if (!filterBar || cards.length === 0) {
        return;
    }

    filterBar.addEventListener("click", function (e) {
        const clickedButton = e.target;
        const selectedCategory = clickedButton.getAttribute("data-filter");

        if (!selectedCategory) {
            return;
        }

        const allButtons = filterBar.querySelectorAll(".filter-btn");
        for (const button of allButtons) {
            button.classList.remove("active");
        }
        clickedButton.classList.add("active");

        for (const card of cards) {
            const cardCategory = card.getAttribute("data-category");
            if (selectedCategory === "all" || cardCategory === selectedCategory) {
                card.classList.remove("is-hidden");
            } else {
                card.classList.add("is-hidden");
            }
        }
    });
}

// 4. Gallery Photo Enlarge Preview Modal (click image or press Escape to close)
function setupGalleryModal() {
    const galleryGrid = document.getElementById("gallery-grid");
    const modalOverlay = document.getElementById("photo-modal");
    const modalImage = document.getElementById("modal-image");
    const modalCaption = document.getElementById("modal-caption");
    const closeButton = document.getElementById("modal-close");

    if (!galleryGrid || !modalOverlay || !modalImage || !modalCaption || !closeButton) {
        return;
    }

    galleryGrid.addEventListener("click", function (e) {
        const target = e.target;
        if (target.classList.contains("gallery-thumb")) {
            const imageSrc = target.getAttribute("src");
            const imageAlt = target.getAttribute("alt");
            const cardElement = target.parentElement;
            const captionElement = cardElement.querySelector(".gallery-caption");

            modalImage.setAttribute("src", imageSrc);
            modalImage.setAttribute("alt", imageAlt);

            if (captionElement) {
                modalCaption.innerText = captionElement.innerText;
            } else {
                modalCaption.innerText = imageAlt;
            }

            modalOverlay.classList.remove("is-hidden");
        }
    });

    function closeModal() {
        modalOverlay.classList.add("is-hidden");
    }

    closeButton.addEventListener("click", closeModal);

    modalOverlay.addEventListener("click", function (e) {
        if (e.target === e.currentTarget) {
            closeModal();
        }
    });

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !modalOverlay.classList.contains("is-hidden")) {
            closeModal();
        }
    });
}

// 5. WhatsApp Booking Form Validation & Pre-Filled Link Generator
function setupWhatsAppBooking() {
    const prepareButton = document.getElementById("prepare-booking-btn");
    const nameInput = document.getElementById("client-name");
    const dateInput = document.getElementById("booking-date");
    const phoneInput = document.getElementById("client-phone");
    const emailInput = document.getElementById("client-email");
    const feedbackBox = document.getElementById("booking-feedback");
    const previewBox = document.getElementById("booking-preview");
    const previewText = document.getElementById("preview-text");
    const whatsappLink = document.getElementById("whatsapp-send-link");

    if (!prepareButton || !nameInput || !dateInput || !phoneInput || !feedbackBox || !previewBox) {
        return;
    }

    function showFeedback(message, isError) {
        feedbackBox.innerText = message;
        feedbackBox.classList.remove("is-hidden");

        if (isError) {
            feedbackBox.classList.add("msg-error");
            feedbackBox.classList.remove("msg-success");
        } else {
            feedbackBox.classList.add("msg-success");
            feedbackBox.classList.remove("msg-error");
        }
    }

    // Encodes spaces and special symbols using basic string traversal
    function formatWhatsAppText(rawText) {
        let encoded = "";
        for (let i = 0; i < rawText.length; i++) {
            const ch = rawText.slice(i, i + 1);
            if (ch === " ") {
                encoded += "%20";
            } else if (ch === "\n") {
                encoded += "%0A";
            } else if (ch === "&") {
                encoded += "%26";
            } else if (ch === "+") {
                encoded += "%2B";
            } else if (ch === "#") {
                encoded += "%23";
            } else if (ch === ":") {
                encoded += "%3A";
            } else if (ch === ",") {
                encoded += "%2C";
            } else {
                encoded += ch;
            }
        }
        return encoded;
    }

    prepareButton.addEventListener("click", function () {
        const clientName = nameInput.value.trim();
        const preferredDate = dateInput.value.trim();
        const phoneValue = phoneInput.value.trim();
        const emailValue = emailInput.value.trim();

        const serviceBoxes = document.querySelectorAll("input[name='service']");
        const selectedServices = [];
        for (const box of serviceBoxes) {
            if (box.checked) {
                selectedServices.push(box.value);
            }
        }

        const timingRadios = document.querySelectorAll("input[name='timing']");
        let selectedTiming = "";
        for (const radio of timingRadios) {
            if (radio.checked) {
                selectedTiming = radio.value;
                break;
            }
        }

        // Validation checks
        if (clientName.length < 2) {
            showFeedback("Please enter your full name (at least 2 characters).", true);
            previewBox.classList.add("is-hidden");
            return;
        }

        if (selectedServices.length === 0) {
            showFeedback("Please select at least one service.", true);
            previewBox.classList.add("is-hidden");
            return;
        }

        if (preferredDate.length < 3) {
            showFeedback("Please enter your preferred appointment date.", true);
            previewBox.classList.add("is-hidden");
            return;
        }

        if (selectedTiming === "") {
            showFeedback("Please choose a preferred timing slot.", true);
            previewBox.classList.add("is-hidden");
            return;
        }

        if (phoneValue.length < 10 || phoneValue.length > 12) {
            showFeedback("Please enter a valid 10-digit mobile number.", true);
            previewBox.classList.add("is-hidden");
            return;
        }

        if (emailValue !== "" && (emailValue.indexOf("@") === -1 || emailValue.indexOf(".") === -1)) {
            showFeedback("Please enter a valid email address or leave it blank.", true);
            previewBox.classList.add("is-hidden");
            return;
        }

        // Build comma-separated services string using a for loop
        let servicesText = "";
        for (let i = 0; i < selectedServices.length; i++) {
            servicesText += selectedServices[i];
            if (i < selectedServices.length - 1) {
                servicesText += ", ";
            }
        }

        let emailLine = "Not provided";
        if (emailValue !== "") {
            emailLine = emailValue;
        }

        const messageBody =
            `Hello Elysian by Sukh & Ashmeet,\n` +
            `I would like to book an appointment:\n` +
            `Name: ${clientName}\n` +
            `Services: ${servicesText}\n` +
            `Preferred Date: ${preferredDate}\n` +
            `Preferred Timing: ${selectedTiming}\n` +
            `Contact No: ${phoneValue}\n` +
            `Email: ${emailLine}`;

        const whatsappUrl = `https://wa.me/919049922243?text=${formatWhatsAppText(messageBody)}`;

        showFeedback("Booking details verified! Click 'Send Booking on WhatsApp' below.", false);
        previewText.innerText = messageBody;
        whatsappLink.setAttribute("href", whatsappUrl);
        previewBox.classList.remove("is-hidden");
    });
}
