/*
    CREATE an initial 16x16 square grids
        INIT grid row and grid item
        LOOP through until num
            APPEND grid row
            LOOP through until num
                For each grid row, append the grid items
        RANDOMIZE grids color

    IF a square is hovered over, change its color and improve its opacity by 0.1 making its color the fullest at 10 interactions

    IF user clicks button and input in a number
        REMOVE previous grid
        CREATE new grid based on those number
        Number must not be greater than 100 or less than 0
*/

const gridContainer = document.querySelector(".grid-container");
const newGridBtn = document.querySelector(".prompt");
let gridNum = 16;

function createGrid (num) {
    gridContainer.innerHTML = "";
    for (let i = 0; i < num; i++) {
        let gridRow = document.createElement("div");
        gridRow.classList.add("grid-row");
        
        gridRow.style.display = "flex";
        gridRow.style.flex = "1";
        
        gridContainer.appendChild(gridRow);

        for (let j = 0; j < num; j++) {
            let gridItem = document.createElement("div");
            gridItem.classList.add("grid-item");
            gridItem.style.backgroundColor = "navy";
            gridRow.appendChild(gridItem);
            gridItem.style.flex = "1";
            gridItem.hover = 0;
            gridItem.addEventListener("mouseover", (e) => {
                if (gridItem.hover <= 1) gridItem.hover += 0.1;
                gridItem.style.opacity = `${gridItem.hover}`;
                randomizeColor(e.target);
            });
        }
    }
    
}

function random(number) {
    return Math.floor(Math.random() * (number + 1));
}


function randomizeColor (square) {
    const rndCol = `rgb(${random(255)} ${random(255)} ${random(255)})`;
    square.style.backgroundColor = rndCol;
}

newGridBtn.addEventListener("click", () => {
    gridNum = +prompt("Number of squares for the next grid?");
    if (gridNum != null && gridNum <= 100 && gridNum >= 0) createGrid(gridNum);
    else alert("Invalid input");
})

createGrid(gridNum);