let numbers: number[]= [1,2,3, 4,5]
console.log(numbers)
numbers.push(6)
console.log(numbers)
console.log(numbers.length)

let popedEle=numbers.pop()
console.log(popedEle)
console.log(numbers.length)

let names= ["sabita", "kunu", "ssd"]
console.log(names)

let empIds: (number | string)[]= [101, 102,"103"]
console.log(empIds)

let empList: [number, string][]=[[101, "shailesh"], [102,"dnyani"]]

console.log("details of emp1 is "+ empList[1])
