/* ================= LEARNERS VIEWING ================= */

const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");
const slider = document.querySelector(".course-container");

if (nextBtn && prevBtn && slider) {

    nextBtn.addEventListener("click", () => {
        slider.scrollBy({
            left: 377,
            behavior: "smooth"
        });
    });

    prevBtn.addEventListener("click", () => {
        slider.scrollBy({
            left: -377,
            behavior: "smooth"
        });
    });

}

/* ================= LOGIN MODAL ================= */

const loginBtn = document.getElementById("loginBtn");
const loginModal = document.getElementById("loginModal");
const closeBtn = document.getElementById("closeBtn");

if (loginBtn && loginModal) {

    loginBtn.addEventListener("click", () => {
        loginModal.style.display = "flex";
    });

}

if (closeBtn && loginModal) {

    closeBtn.addEventListener("click", () => {
        loginModal.style.display = "none";
    });

}

/* ================= SIGNUP MODAL ================= */

const signupBtn = document.getElementById("signupBtn");
const signupModal = document.getElementById("signupModal");
const closeSignup = document.querySelector(".close-signup");

if (signupBtn && signupModal) {

    signupBtn.addEventListener("click", () => {
        signupModal.style.display = "flex";
    });

}

if (closeSignup && signupModal) {

    closeSignup.addEventListener("click", () => {
        signupModal.style.display = "none";
    });

}

/* ================= CLOSE MODALS OUTSIDE CLICK ================= */

window.addEventListener("click", (e) => {

    if (loginModal && e.target === loginModal) {
        loginModal.style.display = "none";
    }

    if (signupModal && e.target === signupModal) {
        signupModal.style.display = "none";
    }

});

/* ================= LOGIN ↔ SIGNUP SWITCH ================= */

const openSignup = document.getElementById("openSignup");
const openLogin = document.getElementById("openLogin");

if (openSignup) {

    openSignup.addEventListener("click", (e) => {

        e.preventDefault();

        if (loginModal) loginModal.style.display = "none";
        if (signupModal) signupModal.style.display = "flex";

    });

}

if (openLogin) {

    openLogin.addEventListener("click", (e) => {

        e.preventDefault();

        if (signupModal) signupModal.style.display = "none";
        if (loginModal) loginModal.style.display = "flex";

    });

}

/* ================= DROPDOWN ================= */

const dropdownBtn = document.getElementById("dropdownBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

if (dropdownBtn && dropdownMenu) {

    dropdownBtn.addEventListener("click", (e) => {

        e.stopPropagation();
        dropdownMenu.classList.toggle("show");

    });

    document.addEventListener("click", () => {

        dropdownMenu.classList.remove("show");

    });

    document.querySelectorAll(".dropdown-item").forEach(item => {

        item.addEventListener("click", function () {

            dropdownBtn.querySelector("span").textContent =
                this.textContent;

            dropdownMenu.classList.remove("show");

        });

    });

}

/* ================= COURSE SLIDER ARROWS ================= */

document.querySelectorAll(".credential-card").forEach(card => {

    const courseList = card.querySelector(".course-list");
    const nextArrow = card.querySelector(".arrow-right");
    const prevArrow = card.querySelector(".arrow-left");

    if (courseList && nextArrow && prevArrow) {

        nextArrow.addEventListener("click", () => {

            courseList.scrollBy({
                left: 390,
                behavior: "smooth"
            });

        });

        prevArrow.addEventListener("click", () => {

            courseList.scrollBy({
                left: -390,
                behavior: "smooth"
            });

        });

    }

});

const enrollBtn = document.querySelector(".enroll-btn");
const enrollPopup = document.getElementById("enrollPopup");
const closePopup = document.getElementById("closePopup");

console.log(enrollBtn);
console.log(enrollPopup);

if(enrollBtn && enrollPopup){

    enrollBtn.addEventListener("click", () => {

        console.log("Enroll clicked");

        enrollPopup.classList.add("show");

    });

}

if(closePopup){

    closePopup.addEventListener("click", () => {

        enrollPopup.classList.remove("show");

    });

}
/* ================= MONTH SELECTION ================= 

const monthButtons = document.querySelectorAll(".month-options button");

monthButtons.forEach(button => {

    button.addEventListener("click", () => {

        monthButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

    });

});*/

/* ================= CHECKOUT POPUP ================= */

const continueBtn = document.getElementById("continueBtn");
const checkoutPopup = document.getElementById("checkoutPopup");
const closeCheckout = document.getElementById("closeCheckout");

if(continueBtn && checkoutPopup){

    continueBtn.addEventListener("click", () => {

        if(enrollPopup){
            enrollPopup.classList.remove("show");
        }

        checkoutPopup.classList.add("show");

    });

}

if(closeCheckout){

    closeCheckout.addEventListener("click", () => {

        checkoutPopup.classList.remove("show");

    });

}

window.addEventListener("click", (e) => {

    if(e.target === checkoutPopup){
        checkoutPopup.classList.remove("show");
    }

});

const payBtn = document.querySelector(".pay-btn");
const successPopup = document.getElementById("successPopup");
const doneBtn = document.getElementById("doneBtn");

if(payBtn){

    payBtn.addEventListener("click", () => {

        checkoutPopup.classList.remove("show");

        successPopup.classList.add("show");

    });

}

if(doneBtn){

    doneBtn.addEventListener("click", () => {

        successPopup.classList.remove("show");

        // Optional redirect
         window.location.href = "index.html";

    });

}