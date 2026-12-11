// Agrandit une image (CV, photos de projets...) en plein écran quand on clique dessus.
document.addEventListener("DOMContentLoaded", function () {
    const images = document.querySelectorAll("[data-zoom]");
    if (images.length === 0) return;

    const box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<button type="button" aria-label="Fermer">&times;</button><img alt="">';
    document.body.appendChild(box);
    const big = box.querySelector("img");

    function fermer() {
        box.classList.remove("open");
        document.body.style.overflow = "";
    }

    images.forEach(function (img) {
        img.addEventListener("click", function () {
            big.src = img.dataset.zoom || img.src;
            big.alt = img.alt;
            box.classList.add("open");
            document.body.style.overflow = "hidden";
        });
    });

    box.addEventListener("click", fermer);
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fermer();
    });
});

// Veille : filtre des articles par catégorie.
document.addEventListener("DOMContentLoaded", function () {
    const boutons = document.querySelectorAll(".veille-filters button");
    boutons.forEach(function (bouton) {
        bouton.addEventListener("click", function () {
            const filtre = bouton.dataset.filter;
            boutons.forEach(function (b) {
                b.classList.toggle("active", b === bouton);
                b.setAttribute("aria-pressed", b === bouton);
            });
            document.querySelectorAll(".tl-month").forEach(function (mois) {
                let visibles = 0;
                mois.querySelectorAll(".tl-card").forEach(function (carte) {
                    const ok = filtre === "all" || carte.dataset.tag === filtre;
                    carte.hidden = !ok;
                    if (ok) visibles++;
                });
                mois.hidden = visibles === 0;
            });
        });
    });
});
