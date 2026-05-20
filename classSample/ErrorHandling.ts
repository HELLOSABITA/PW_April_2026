function throwError ("message: string"): never {

    console.error('Erorr: ' + message);

   // throw new error('system will throw and error: ' +message);
}
function sqrtValue(val: number){
    if(val < 0)
    {
        throw new Error('cannot calculate square of a negative number');
    }
    else{
        console.log('sqrt of no ' +val + 'is' + Math.sqrt(val));
    }
} catch(error){
    console.error('Error' + error.message );
}

sqrtValue(-1);
sqrtValuewithtry(2);
