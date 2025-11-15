let inp = document.querySelector("input");
let btn = document.querySelector("#addbtn");



btn.addEventListener("click", function (event) {

    let todotask = inp.value.trim();

    if (todotask !== "") {

        let li = document.createElement("li");
        li.innerText = todotask;


        let delbtn = document.createElement("button");
        delbtn.innerText = "remove";
        li.appendChild(delbtn);

        let ul = document.querySelector("ul");//not necessary
        ul.appendChild(li);

        inp.value = "";

        // delbtn.addEventListener("click", function () {
        //     li.remove();
        // })
    }

    // *** if write this code here it does work for new element created by above btn.addEventlisnter
    //***Reason is the eventlisnter we add to our page is works for existing element only

    //note : code is not exaxttly right example see notes of event delegation


    // let delbtn = document.createElement("button");
    // delbtn.innerText = "remove";
    // li.appendChild(delbtn);
    // delbtn.addEventListener("click", function () {
    //     li.remove();
    // })

    // let ul = document.querySelector("ul");

    // ul.addEventListener("click", function (event) {
    //     console.log(event.target);
    //     console.log("ul clicked");

    // })


});

let ul = document.querySelector("ul");

ul.addEventListener("click", function (event) {
    if (event.target.nodeName == "BUTTON") {
        let parentitem = event.target.parentElement;
        parentitem.remove();
    }
});