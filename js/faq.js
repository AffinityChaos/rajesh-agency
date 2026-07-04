document.addEventListener("DOMContentLoaded", () => {

    const faqs = document.querySelectorAll(".faq-item");
    const faqsToShow = document.querySelectorAll(".faq-item.to-show");
    const faqBtn = document.getElementById("faq-btn");

    let expanded = false;

    // Accordion toggle
    faqs.forEach((faq) => {
        const question = faq.querySelector(".faq-question");
        if (!question) return;

        question.addEventListener("click", () => {
            faqs.forEach(item => {
                if (item !== faq) item.classList.remove("active");
            });
            faq.classList.toggle("active");
        });
    });

    // Show More / Show Less button
    if (faqBtn) {
        faqBtn.addEventListener("click", () => {

            expanded = !expanded;

            faqsToShow.forEach(faq => {
                faq.classList.toggle("visible", expanded);
            });

            faqBtn.textContent = expanded ? "Show Less" : "Show More";
        });
    }

});