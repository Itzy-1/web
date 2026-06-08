let botones = document.querySelectorAll(".titulo");

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        let contenido = boton.nextElementSibling;

        contenido.style.display =
        contenido.style.display === "block" ? "none" : "block";
    });
});


let preguntas = document.querySelectorAll(".pregunta");

preguntas.forEach(pregunta => {

    pregunta.addEventListener("click", () => {

        let respuesta = pregunta.nextElementSibling;

        respuesta.style.display =
        respuesta.style.display === "block"
        ? "none"
        : "block";

    });

});