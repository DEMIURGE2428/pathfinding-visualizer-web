/*
async function runAlgorithm(){

const algorithm = document.getElementById("algorithm").value

const res = await fetch("http://127.0.0.1:8000/algorithm/"+algorithm,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
grid:grid,
start:start,
end:end
})
})

const data = await res.json()

animateVisited(data.visited)
animatePath(data.path)

}

async function compareAlgorithms(){

const algorithms = ["bfs","dfs","dijkstra","astar"]

for(let algo of algorithms){

const startTime = performance.now()

await fetch("http://127.0.0.1:8000/algorithm/"+algo,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
grid:grid,
start:start,
end:end
})
})

const endTime = performance.now()

console.log(algo,"time:",endTime-startTime)

}

}
*/


// Dummy run algorithm (for testing)

async function runAlgorithm(){

const visited = [
[0,1],[0,2],[0,3],[1,3],[2,3],[3,3],[4,3]
]

const path = [
[4,3],[5,3],[6,3],[7,3]
]

animateVisited(visited)

setTimeout(()=>{
animatePath(path)
},visited.length*speed)

}


// Dummy compare

async function compareAlgorithms(){

const algorithms = ["bfs","dfs","dijkstra","astar"]

for(let algo of algorithms){

const startTime = performance.now()

await new Promise(resolve => setTimeout(resolve,300))

const endTime = performance.now()

console.log(algo,"time:",(endTime-startTime).toFixed(2),"ms")

}

}