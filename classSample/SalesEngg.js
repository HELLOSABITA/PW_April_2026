"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.SalesEngg = void 0;
var Employee_1 = require("./Employee");
var SalesEngg = /** @class */ (function (_super) {
    __extends(SalesEngg, _super);
    function SalesEngg(empId, empName, empDept) {
        var _this = _super.call(this, empId, empName) || this;
        _this.baseSal = 50000;
        _this.assignDept(empDept);
        return _this;
    }
    SalesEngg.prototype.assignDept = function (dept) {
        this.dept = dept;
        console.log("sales eng: ".concat(this.empId, " assigned to  Dept: ").concat(this.dept));
    };
    SalesEngg.prototype.calSal = function (incentive) {
        return this.baseSal + incentive;
    };
    return SalesEngg;
}(Employee_1.Employee));
exports.SalesEngg = SalesEngg;
