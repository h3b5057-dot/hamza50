document.addEventListener("DOMContentLoaded", () => {
    const actionBtn = document.getElementById("action-btn");
    const sectionHeading = document.querySelector("#interactive-section h2");
    
    const messages = [
        "عاملين إيه؟ اضغط علشان تعرف الباقي",
        "متأكد هتخش؟ من رأيي ما تخشش",
        "أكيد؟ آخر تحذير",
        "مبروك عليك أو مبروك علينا. خدنا وقتك."
    ];

    let clickCount = 0;

    actionBtn.addEventListener("click", () => {
        actionBtn.style.transform = "scale(0.95)";
        setTimeout(() => {
            actionBtn.style.transform = "scale(1)";
        }, 150);

        sectionHeading.textContent = messages[clickCount % messages.length];
        
        const colors = ["#2d3748", "#1a365d", "#2c5282", "#234e52"];
        document.body.style.backgroundColor = colors[clickCount % colors.length];

        clickCount += 1;
    });
});