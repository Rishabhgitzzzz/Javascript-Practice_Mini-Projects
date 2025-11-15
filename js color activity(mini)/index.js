let btn = document.querySelector("#btn")

btn.addEventListener("click", function () {

    let h1 = document.querySelector("h1");
    let randomcolor = randomcolour();
    h1.innerText = randomcolor;

    let box = document.querySelector("#box");
    box.style.backgroundColor = randomcolor;


});

function randomcolour() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let colour = `rgb(${red},${green},${blue})`;

    return colour;
};