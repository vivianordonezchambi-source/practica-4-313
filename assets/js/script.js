const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        alert("Seleccionaste a " + card.querySelector("h2").innerText);

    });

});