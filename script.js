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

// Veille : filtre des articles par catégorie et bouton "Voir plus / Voir moins".
document.addEventListener("DOMContentLoaded", function () {
    const frise = document.querySelector(".timeline");
    if (!frise) return;
    const LIMITE = 3; // nombre d'articles affichés avant "Voir plus"
    const boutons = document.querySelectorAll(".veille-filters button");
    const plus = document.querySelector(".veille-more");
    let filtre = "all";
    let ouvert = false;

    function afficher() {
        let compte = 0;
        document.querySelectorAll(".tl-month").forEach(function (mois) {
            let visibles = 0;
            mois.querySelectorAll(".tl-card").forEach(function (carte) {
                const correspond = filtre === "all" || carte.dataset.tag === filtre;
                const montre = correspond && (ouvert || compte < LIMITE);
                if (correspond) compte++;
                carte.hidden = !montre;
                if (montre) visibles++;
            });
            mois.hidden = visibles === 0;
        });
        const restants = compte - LIMITE;
        plus.hidden = restants <= 0;
        plus.textContent = ouvert ? "Voir moins" : "Voir plus (" + restants + " article" + (restants > 1 ? "s" : "") + ")";
        plus.setAttribute("aria-expanded", ouvert);
    }

    boutons.forEach(function (bouton) {
        bouton.addEventListener("click", function () {
            filtre = bouton.dataset.filter;
            boutons.forEach(function (b) {
                b.classList.toggle("active", b === bouton);
                b.setAttribute("aria-pressed", b === bouton);
            });
            afficher();
        });
    });

    plus.addEventListener("click", function () {
        ouvert = !ouvert;
        afficher();
        if (!ouvert) document.querySelector(".veille-sub").scrollIntoView({ block: "start" });
    });

    afficher();
});
