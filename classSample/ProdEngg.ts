import {Employee} from "./Employee";

class ProdEngg extends Employee{
    private baseSal: number = 70000
     constructor(empId: number, empName: string, empDept: string ){
       super(empId,empName)
       this.assignDept(empDept)
    }
    assignDept(dept: string):void {
        this.dept= dept
        console.log(`Product eng: ${this.empId} assigned to  Dept: ${this.dept}`)
    }
    calSal(allowances:number): number {
        return this.baseSal+allowances

    }
}
export {ProdEngg}