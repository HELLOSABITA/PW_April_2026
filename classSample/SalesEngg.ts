import {Employee} from "./Employee";

class SalesEngg extends Employee{
    private baseSal: number = 50000
     constructor(empId: number, empName: string, empDept: string ){
       super(empId,empName)
       this.assignDept(empDept)
    }
    assignDept(dept: string):void {
        this.dept= dept
        console.log(`sales eng: ${this.empId} assigned to  Dept: ${this.dept}`)
    }
    calSal(incentive:number): number {
        return this.baseSal+incentive

    }
}
export {SalesEngg}