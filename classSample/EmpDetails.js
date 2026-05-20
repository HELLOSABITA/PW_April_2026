"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var SalesEngg_1 = require("./SalesEngg");
var ProdEngg_1 = require("./ProdEngg");
var EmpDetails = /** @class */ (function () {
    function EmpDetails() {
        this.employees = [];
    }
    EmpDetails.prototype.addEmployee = function () {
        // let SalesEngg1= n
        var salesEngg1 = new SalesEngg_1.SalesEngg(101, "Dnyani", "Sales");
        var prodEngg1 = new ProdEngg_1.ProdEngg(101, "Sabita", "Production");
        this.employees.push(salesEngg1, prodEngg1);
    };
    EmpDetails.prototype.printAllEmployees = function () {
        this.employees.forEach(function (emp) {
            console.log('Employee Name .....', emp.empName);
            if (emp instanceof SalesEngg_1.SalesEngg) {
                emp.display();
                console.log('salary of sales eng with incentive is ...', emp.calSal(5000));
            }
            else if (emp instanceof ProdEngg_1.ProdEngg) {
                emp.display();
                console.log('salary of prod eng with allowances is ...', emp.calSal(3000));
            }
        });
    };
    return EmpDetails;
}());
var empdetails = new EmpDetails();
empdetails.addEmployee();
empdetails.printAllEmployees();
