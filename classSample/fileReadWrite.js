"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
function readFromFile() {
    try {
        fs.readfile('Employee.json', 'uft-8', function (err, data) { return ; });
        {
            if (err) {
                console.log(err);
            }
            else {
                console.log(data);
            }
        }
    }
    catch (error) {
        console.error('error handling file:', error);
    }
}
readFromFile();
