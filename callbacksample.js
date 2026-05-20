console.log("start")
setTimeout(() => {
    console.log("inside set timeout")
}, 2000)
console.log("End")

console.log("start")
function fetchData(callback){
setTimeout(() => {
    console.log("Data fetched")
    callback
}, 4000)
}

fetchData(() => {
console.log("Now continue after data fetch")
})

console.log("End")