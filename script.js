

const container = document.createElement("div");
container.classList.add("container")
document.body.appendChild(container)

let colorChoice = false;

function constructGrid(N) {

    let HEIGHT = parseFloat(window.getComputedStyle(container).getPropertyValue("height"));
    let tileHeight = HEIGHT / N;
    console.log(HEIGHT);

    for (let i = 0; i < N*N; i++) {

        //Create Tile
        const tile = document.createElement("div")
        tile.classList.add("tile")

        //Set Height and Width
        tile.style.flex = `1 0 ${100 / N}%`;
        tile.style.aspectRatio = "1";
        tile.style.opacity = 0.1

        //Add Event Listener
        tile.addEventListener("mouseover", () => {

            console.log(colorChoice);

            if (!colorChoice) {
                tile.style.backgroundColor = "black";
            } else {
                tile.style.backgroundColor = randomColor();
            }
            
            tile.style.opacity = parseFloat(tile.style.opacity) + parseFloat(0.1);

 
        })

        //Append Tile
        container.appendChild(tile);

    }

}

constructGrid(16)

const input = document.querySelector("input");
input.addEventListener("input", () => {
    deleteGrid();
    constructGrid(input.value);
})


function deleteGrid() {
    container.innerHTML = '';
}


let slider = document.querySelector("#myRange");
let value = document.querySelector(".slidervalue");

value.innerHTML = slider.value;

slider.addEventListener("input", (e) => {
    value.innerHTML = e.target.value;
})

function randomRange(n) {
    return Math.floor(Math.random() * n)
}

function randomColor() {
    return `rgb(${randomRange(256)}, ${randomRange(256)}, ${randomRange(256)})`
}

const button = document.querySelector(".colorbutton");
button.addEventListener("click", () => {

    colorChoice = !colorChoice;
    console.log(`Now color choice is: ${colorChoice}`)

})
