document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");

    const descriptions = {
        "DietNerd": "We answer your diet and nutrition questions based on the strongest scientific evidence.",
        "WirelessNerd": "We answer your wireless technology questions based on scientific articles and technical documents.",
        "InvestorNerd": "Mapping your path to financial success, one decision at a time."
    };

    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            const name = card.getAttribute("data-name");
            card.querySelector(".description").textContent = descriptions[name];
        });
        // // On click, open the website in the same tab
        // card.addEventListener("click", (event) => {
        //     event.preventDefault(); // Prevent default anchor behavior
        //     let url = card.querySelector("a").href;
        //     window.location.href = url; // Open in the same tab
        // });
        card.addEventListener("mouseleave", () => {
            const name = card.getAttribute("data-name");
            const originalText = {
                "DietNerd": "Evidence-based nutrition answers",
                "WirelessNerd": "Expert wireless technology guidance", 
                "InvestorNerd": "Smart financial decision making"
            };
            card.querySelector(".description").textContent = originalText[name];
        });
    });
});


