// Challenge 2 
//Declaring a function 
function speedLimit(){
//A program that inputs the speed of the car
let speed = parseInt(prompt("Enter the speed of the car: "));
const speedLimit=70
// If the speed is < 70, it should print "Ok"
if(speed<70){
    return(`OK`)
// The program to check the speed of the car and to assign demerit points where necessary
// For every 5km above 70km, it should give the driver one demerit point
// If the driver gets more than 12 points, the program should print "License suspended"
}else {
    let demeritPoints=Math.floor((speed=70)/5);
    if (demeritPoints>12){
          return(`License suspended`);
    }else{
        return (`points:${demeritPoints}`);
    }
}
}
