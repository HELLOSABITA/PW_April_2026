let msg= "Hello World : wellcome to playwright training session";
console.log(msg);

let age: number = 35
let empname: string = "Sabita"
let Ismarried: boolean= true

console.log(age)

let employee = {
    id: 101,
    firstname: "Sabita"
}
console.log(employee.firstname)

let employee2: {
    id: number | string 
    firstname: string
}

employee2 = {
    id: 102,
    firstname: "Sabitapadhi"
}
console.log(employee2.firstname)



function greet(msg: string): void{
    console.log("Hello welcome....", msg)
}