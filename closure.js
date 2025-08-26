
function createCounter(){
   let count = 1
   return function () {
    count++
    return count
   }
   
}
const counter = createCounter()

console.log(counter())
console.log(counter())
console.log(counter())


