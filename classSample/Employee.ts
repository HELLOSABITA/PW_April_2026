class Employee{
   public readonly empId: number
  public empName: string
    protected dept: string
    constructor(empId: number, empName: string ){
        this.empId= empId
        this.empName= empName
    }
    assignDept(dept: string){
        this.dept= dept
    }
    display(){
        console.log(`employee id: ${this.empId}, Name: ${this.empName}, Dept: ${this.dept}`)
    }

}

/*const emp1= new Employee(200, "sabita")
emp1.assignDept("IT")
emp1.display()
const emp2= new Employee(300, "Shailes N")
emp1.assignDept("HR")
emp2.display() */

export {Employee}