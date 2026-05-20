function display(msg) {
    console.log("Hello welcome..." + msg);
}
display("Sabita");
display("kunu");
function add(a, b) {
    return a + b;
}
console.log("the sum of a and b is " + add(10, 20));
//Annonymous fuction
var mul = function (a, b) {
    if (a > 0 && b > 0)
        return a * b;
};
console.log("the multiplication  of a and b is " + mul(10, 20));
//ES6 arrow fuction
var div = function (a, b) {
    if (a > 0 && b > 0)
        return a / b;
};
console.log("the division of a and b is " + div(10, 20));
//Optional parameter
function addAll(a, b, c) {
    if (c == undefined)
        return a + b;
    else
        return a + b + c;
}
console.log("the addition  of a,b and c is: " + addAll(10, 20, 30));
console.log("the addition  of a and b  is :" + addAll(10, 20));
//Default Parameter
function addThreeNums(a, b, c) {
    if (c === void 0) { c = 0; }
    return a + b + c;
}
console.log("the addition  of a,b and c is: " + addThreeNums(10, 20, 30));
console.log("the addition  of a , b  and c is :" + addThreeNums(10, 20));
//rest Parameter
function addAllString() {
    var str = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        str[_i] = arguments[_i];
    }
    return str.join(" - ");
}
console.log("the concatinated string is:" + addAllString("Hello", "world", "welcome", "to", "Typescript"));
//task 1= Produce the task
//task 2= Will print the task
//Create a function that accepts call back
function executeCallback(callback) {
    console.log("Executing call back function....");
    callback("this is a call back");
}
//call back function
function printMessage(message) {
    console.log("call back message :" + message);
}
executeCallback(printMessage);
