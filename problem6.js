/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
if(startingSalary > 0 && startingSalary <= 1000000 && experience > 0 && experience <= 50){
    var salary = startingSalary;
    for(var i = 1; i <= experience; i++){
        salary = salary + (salary * 0.05);
    }
    console.log(salary.toFixed(2));
} 
else{
    console.log('Salary and Experience is invalid');
}
