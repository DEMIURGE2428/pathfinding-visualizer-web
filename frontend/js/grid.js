const canvas = document.getElementById("grid")
const ctx = canvas.getContext("2d")

const rows = 25
const cols = 25
const cellSize = 25

canvas.width = cols * cellSize
canvas.height = rows * cellSize

let grid = []

for(let r = 0; r < rows; r++){

let row = []

for(let c = 0; c < cols; c++){
row.push(0)
}

grid.push(row)

}

let start = [0,0]
let end = [20,20]

grid[start[0]][start[1]] = 2
grid[end[0]][end[1]] = 3

let dragging = null


function drawGrid(){

ctx.clearRect(0,0,canvas.width,canvas.height)

for(let r=0;r<rows;r++){

for(let c=0;c<cols;c++){

let x=c*cellSize
let y=r*cellSize

if(grid[r][c]==1) ctx.fillStyle="black"
else if(grid[r][c]==2) ctx.fillStyle="green"
else if(grid[r][c]==3) ctx.fillStyle="red"
else if(grid[r][c]==4) ctx.fillStyle="blue"
else if(grid[r][c]==5) ctx.fillStyle="yellow"
else ctx.fillStyle="white"

ctx.fillRect(x,y,cellSize,cellSize)
ctx.strokeRect(x,y,cellSize,cellSize)

}

}

}

drawGrid()


// CLICK TO CREATE WALLS

canvas.addEventListener("click",(e)=>{

const rect = canvas.getBoundingClientRect()

const x = e.clientX - rect.left
const y = e.clientY - rect.top

const col = Math.floor(x / cellSize)
const row = Math.floor(y / cellSize)

if(row<0 || row>=rows || col<0 || col>=cols) return

if(grid[row][col] == 0){

grid[row][col] = 1

}

drawGrid()

})


// DRAG START / END

canvas.addEventListener("mousedown",(e)=>{

const rect = canvas.getBoundingClientRect()

const x = e.clientX - rect.left
const y = e.clientY - rect.top

const col = Math.floor(x / cellSize)
const row = Math.floor(y / cellSize)

if(grid[row][col] == 2) dragging = "start"
if(grid[row][col] == 3) dragging = "end"

})


canvas.addEventListener("mousemove",(e)=>{

if(!dragging) return

const rect = canvas.getBoundingClientRect()

const x = e.clientX - rect.left
const y = e.clientY - rect.top

const col = Math.floor(x / cellSize)
const row = Math.floor(y / cellSize)

if(row<0 || row>=rows || col<0 || col>=cols) return

if(dragging == "start" && grid[row][col] != 1){

grid[start[0]][start[1]] = 0
start = [row,col]
grid[row][col] = 2

}

if(dragging == "end" && grid[row][col] != 1){

grid[end[0]][end[1]] = 0
end = [row,col]
grid[row][col] = 3

}

drawGrid()

})


canvas.addEventListener("mouseup",()=>{

dragging = null

})


// CLEAR GRID

function clearGrid(){

for(let r=0;r<rows;r++){

for(let c=0;c<cols;c++){

grid[r][c]=0

}

}

grid[start[0]][start[1]] = 2
grid[end[0]][end[1]] = 3

drawGrid()

}


// MAZE GENERATION

function generateMaze(){

clearGrid()

for(let r=0;r<rows;r++){

grid[r][0] = 1
grid[r][cols-1] = 1

}

for(let c=0;c<cols;c++){

grid[0][c] = 1
grid[rows-1][c] = 1

}

divide(1,1,rows-2,cols-2,"horizontal")

animateMaze()

}


// RECURSIVE DIVISION

function divide(r,c,height,width,orientation){

if(height < 3 || width < 3) return

let horizontal = orientation === "horizontal"

let wallRow = horizontal
? r + Math.floor(Math.random()*(height-2))
: r + Math.floor(Math.random()*height)

let wallCol = horizontal
? c + Math.floor(Math.random()*width)
: c + Math.floor(Math.random()*(width-2))

let hole = horizontal
? c + Math.floor(Math.random()*width)
: r + Math.floor(Math.random()*height)

for(let i=0;i<(horizontal?width:height);i++){

let row = horizontal ? wallRow : r+i
let col = horizontal ? c+i : wallCol

if(horizontal && col===hole) continue
if(!horizontal && row===hole) continue

grid[row][col] = 1

}

if(horizontal){

divide(r,c,wallRow-r+1,width,"vertical")
divide(wallRow+1,c,r+height-wallRow-1,width,"vertical")

}else{

divide(r,c,height,wallCol-c+1,"horizontal")
divide(r,wallCol+1,height,c+width-wallCol-1,"horizontal")

}

}


// ANIMATED MAZE

function animateMaze(){

let delay = 0

for(let r=0;r<rows;r++){

for(let c=0;c<cols;c++){

if(grid[r][c] === 1){

setTimeout(()=>{

drawGrid()

},delay)

delay += 5

}

}

}

}