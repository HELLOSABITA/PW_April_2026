import { Employee } from "./Employee";
import { SalesEngg } from "./SalesEngg";
import { ProdEngg } from "./ProdEngg";

class EmpDetails
{
    private employees: Employee[] = [];
    addEmployee(): void {
       // let SalesEngg1= n
    let salesEngg1= new SalesEngg(101, "Dnyani", "Sales")
    let prodEngg1= new ProdEngg(101, "Sabita", "Production")
    this.employees.push(salesEngg1,prodEngg1)
    }
    

printAllEmployees(): void {
    this.employees.forEach(emp => {
        console.log('Employee Name .....',emp.empName)
        if(emp instanceof SalesEngg){
            emp.display();
            console.log('salary of sales eng with incentive is ...', emp.calSal(5000))
        }
        else if (emp instanceof ProdEngg){
             emp.display();
            console.log('salary of prod eng with allowances is ...', emp.calSal(3000))
        }
    });
}
}
let empdetails= new EmpDetails()
empdetails.addEmployee()
empdetails.printAllEmployees()


 


