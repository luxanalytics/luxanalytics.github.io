/* ========================================
   LUXANALYTICS - RESPONSIVE TABLEAU SIZING
   ======================================== */

const mobileScreen = window.matchMedia("(max-width: 600px)");

function resizeTableauVisualizations() {

    const visualizations = document.querySelectorAll(
        "tableau-viz[data-desktop-height][data-mobile-height]"
    );

    visualizations.forEach(function (viz) {

        const height = mobileScreen.matches
            ? viz.dataset.mobileHeight
            : viz.dataset.desktopHeight;

        viz.setAttribute("height", height + "px");

    });

}

/* Set the initial dashboard height */

resizeTableauVisualizations();

/* Adjust when the screen crosses the mobile breakpoint */

mobileScreen.addEventListener("change", resizeTableauVisualizations);
