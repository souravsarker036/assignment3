/** Problem -03 ( Medicine Planner ) */
var lastDay = 21 ;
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
