/* ========================================
   LUXANALYTICS PICTOGRAM GENERATOR
   ======================================== */

document.querySelectorAll(".pictogram-people").forEach(group => {

    const total = Number(group.dataset.total);
    const highlighted = Number(group.dataset.highlighted);

    for (let i = 0; i < total; i++) {

        const person = document.createElementNS(
            "http://www.w3.org/2000/svg", "svg"
        );

        person.setAttribute("viewBox", "0 0 20 38");
        person.classList.add("pictogram-person");

        if (i < highlighted) {
            person.classList.add("pictogram-person--highlighted");
        }

        const silhouette = document.createElementNS(
            "http://www.w3.org/2000/svg", "use"
        );

        silhouette.setAttribute("href", "/assets/icons/person.svg#person");

        person.appendChild(silhouette);
        group.appendChild(person);

    }

});
