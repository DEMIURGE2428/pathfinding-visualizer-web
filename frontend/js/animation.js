let speed = 20

document.getElementById("speed").oninput = function(e){

speed = e.target.value

}

function animateVisited(nodes){

nodes.forEach((node,i)=>{

setTimeout(()=>{

if(!grid[node[0]] || grid[node[0]][node[1]] === undefined) return

grid[node[0]][node[1]] = 4
drawGrid()

},speed*i)

})

}


function animatePath(nodes){

nodes.forEach((node,i)=>{

setTimeout(()=>{

if(!grid[node[0]] || grid[node[0]][node[1]] === undefined) return

grid[node[0]][node[1]] = 5
drawGrid()

},speed*i)

})

}