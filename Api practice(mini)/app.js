
let url = "https://dog.ceo/api/breeds/image/random";

// async function getjokes(params) {

//     let res = await fetch(url);
//     let data = await res.json();
//     let joke = "data.setup" + "data.punchline";
//     console.log(joke);
// }

let btn = document.querySelector("#btn");

btn.addEventListener("click", async () => {
    let image = await getDogPic();
    let img = document.querySelector("img");
    img.setAttribute("src", image);



})

async function getDogPic(params) {

    // try {
    //     let res = await axios.get(url);s
    //     console.log(res);
    // } catch (err) {
    //     alert(err);
    // }
    let res = await fetch(url);
    let data = await res.json();
    return data.message;

}