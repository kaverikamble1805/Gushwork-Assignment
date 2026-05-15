window.addEventListener("scroll", function () {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.classList.add("sticky-active");
    }
    else {
        header.classList.remove("sticky-active");
    }

});

const faqCards = document.querySelectorAll(".faq-card");

faqCards.forEach(card => {

    const question = card.querySelector(".faq-question");

    question.addEventListener("click", () => {

        faqCards.forEach(item => {

            if (item !== card) {
                item.classList.remove("active");
                item.querySelector(".faq-answer").style.maxHeight = null;
            }

        });

        card.classList.toggle("active");

        const answer = card.querySelector(".faq-answer");

        if (card.classList.contains("active")) {
            answer.style.maxHeight = answer.scrollHeight + "px";
        } else {
            answer.style.maxHeight = null;
        }

    });

});



function reveal() {

    let reveals = document.querySelectorAll(".reveal");

    reveals.forEach((element) => {

        let windowHeight = window.innerHeight;
        let revealTop = element.getBoundingClientRect().top;
        let revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            element.classList.add("active");
        }

    });

}

window.addEventListener("scroll", reveal);
reveal();

const slider = document.querySelector(".industry-slider");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const cards = document.querySelectorAll(".industry-card");

let currentPosition = 0;

function getSlideAmount() {

    const cardStyle = window.getComputedStyle(cards[0]);

    const cardWidth = cards[0].offsetWidth;

    const gap = parseInt(cardStyle.marginRight) || 24;

    return cardWidth + gap;
}

nextBtn.addEventListener("click", () => {

    const maxScroll =
        slider.scrollWidth - slider.parentElement.offsetWidth;

    currentPosition += getSlideAmount();

    if (currentPosition > maxScroll) {
        currentPosition = 0;
    }

    slider.style.transform =
        `translate3d(-${currentPosition}px,0,0)`;
});

prevBtn.addEventListener("click", () => {

    const maxScroll =
        slider.scrollWidth - slider.parentElement.offsetWidth;

    currentPosition -= getSlideAmount();

    if (currentPosition < 0) {
        currentPosition = maxScroll;
    }

    slider.style.transform =
        `translate3d(-${currentPosition}px,0,0)`;
});


document.querySelector('.top-arrow').addEventListener('click', function (e) {

    e.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

});

window.addEventListener('scroll', function () {

    const backToTop = document.getElementById('back-to-top');

    if (window.scrollY > 300) {
        backToTop.classList.add('show');
    }
    else {
        backToTop.classList.remove('show');
    }

});
