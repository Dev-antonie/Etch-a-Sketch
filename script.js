const container = document.querySelector("#container");
const grid = document.createElement("div");
grid.classList.add("container");
container.appendChild(grid);

const interactionCount = document.querySelector("#interaction-count");
const gridSizeButton = document.querySelector("#grid-size");
let interactions = 0;

function createGrid(size) {
    grid.replaceChildren();

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${100 / size}%`;
        square.style.height = `${100 / size}%`;
        square.dataset.visits = "0";
        square.addEventListener("mouseenter", () => {
            let red = Number(square.dataset.red);
            let green = Number(square.dataset.green);
            let blue = Number(square.dataset.blue);

            if (square.dataset.visits === "0") {
                red = Math.floor(Math.random() * 256);
                green = Math.floor(Math.random() * 256);
                blue = Math.floor(Math.random() * 256);
            } else {
                red = Math.floor(red * 0.9);
                green = Math.floor(green * 0.9);
                blue = Math.floor(blue * 0.9);
            }

            square.dataset.red = red;
            square.dataset.green = green;
            square.dataset.blue = blue;
            square.dataset.visits = String(Number(square.dataset.visits) + 1);
            square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;

            interactions++;
            interactionCount.textContent = `Interactions: ${interactions}`;
        });
        grid.appendChild(square);
    }
}

gridSizeButton.addEventListener("click", () => {
    const input = prompt("Enter a grid size between 1 and 100:");
    if (input === null) {
        return;
    }

    const size = Number(input);
    if (!Number.isInteger(size) || size < 1 || size > 100) {
        alert("Please enter a whole number between 1 and 100.");
        return;
    }

    createGrid(size);
});

createGrid(16);
