"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Employee = void 0;
var Employee = /** @class */ (function () {
    function Employee(empId, empName) {
        this.empId = empId;
        this.empName = empName;
    }
    Employee.prototype.assignDept = function (dept) {
        this.dept = dept;
    };
    Employee.prototype.display = function () {
        console.log("employee id: ".concat(this.empId, ", Name: ").concat(this.empName, ", Dept: ").concat(this.dept));
    };
    return Employee;
}());
exports.Employee = Employee;
