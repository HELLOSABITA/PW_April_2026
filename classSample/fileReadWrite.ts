import * as fs from 'fs';

function readFromFile(){
    try{
        fs.readfile('Employee.json','uft-8', (err,data) => {
            if(err){
                console.log(err)
            }
            else{
                console.log(data)
            }

        })
    }catch(error){
        console.error('error handling file:', error)
    }

}
readFromFile();

function writeToFile(){
    const data= JSON.stringify({
        Employee: [

             {id: 9,name: "shailesh",position:  "Sales Exec",dept: "Prod"}
             
        ]
    },null, 1);
    fs.writeFile('Employee.json', data, 'uft8', (err) =>{
        if(err){
                console.log(err)
            }
            else{
                console.log('file has been written')
            }
    });
}
writeToFile();