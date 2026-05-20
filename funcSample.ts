function display(msg: string){
    console.log("Hello welcome..." +msg)
}
display("Sabita")
display("kunu")

function add(a: number, b: number){
    return a + b

}
console.log("the sum of a and b is " + add(10,20))

//Annonymous fuction
let mul= function (a: number, b: number){
    if(a > 0 && b > 0)
    return a * b

}
console.log("the multiplication  of a and b is " + mul(10,20))
//ES6 arrow fuction
let div= function (a: number, b: number){
    if(a > 0 && b > 0)
    return a / b

}
console.log("the division of a and b is " + div(10,20))

//Optional parameter
function addAll(a: number, b: number, c?: number): number {
    if(c == undefined)

        return a + b
    
    else
        return a + b + c
}

    console.log("the addition  of a,b and c is: " + addAll(10,20,30))
    console.log("the addition  of a and b  is :" + addAll(10,20))

//Default Parameter
function addThreeNums(a: number, b: number, c: number = 0): number {
   

        return a + b + c
}

    console.log("the addition  of a,b and c is: " + addThreeNums(10,20,30))
    console.log("the addition  of a , b  and c is :" + addThreeNums(10,20))

//rest Parameter
function addAllString(...str: string[]): string  {
   

        return str.join(" - ")
}

    console.log("the concatinated string is:" +addAllString("Hello","world", "welcome","to", "Typescript"))
    
//task 1= Produce the task
//task 2= Will print the task
//Create a function that accepts call back

function executeCallback(callback: (msg: string) => void ){
console.log("Executing call back function....")
callback("this is a call back")
}

//call back function
function printMessage(message: string){
    console.log("call back message :" + message)
    
}
executeCallback(printMessage)