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


// SCROLL ANIMATION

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
