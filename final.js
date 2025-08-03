/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here
if(area > 0 && area <= 1000000000){
    sum = area / 2;
    console.log(sum);
}
else{
    console.log('Area is greater');
}


/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here
if(money > 0 && money <= 1000000000){
    if(money >=25000){
        console.log('Laptop')
    }
    else if(money >= 10000){
        console.log('Cycle')
    }
    else{
        console.log('Chocolate')
    }
} 
else{
    console.log('Insufficient Balance');
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
if(lastDay > 3 && lastDay <= 30){
    for(var date = 1; date <= lastDay; date++){
        if(date % 3 === 0){
            console.log(date + ' - medicine');
     } 
        else{
            console.log(date + ' - rest');
        }
    }
} 
else{
    console.log('Medicine course complete');
}


/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here
var firstsign = fileName[0];
var pdf = fileName.slice(-4);
var docx = fileName.slice(-5);
if(firstsign === '#' || pdf === '.pdf' || docx === '.docx'){
    console.log('Store');
} 
else{
    console.log('Delete');
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhankar" , roll: 1014 ,department: "cse" };
//write your code here
console.log(student.name + student.roll + '.' + student.department + '@ph.ac.bd');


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
