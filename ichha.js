
function gifthehe() {
    const statsContainer = document.getElementById("stats");
    const button = document.querySelector(".gift");
    const stats = document.querySelectorAll(".stat");

    statsContainer.style.display = "block";
    button.style.display = "none";

    stats.forEach((stat, index) => {
        setTimeout(() => {
            stat.style.display = "block";
        }, (index + 1) * 1800);
    });
}
