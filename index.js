//Challenge 1
//declaring the function
function studentGrade(){
//A program that inputs students grades
let marks = parseInt(prompt("Enter student marks (0-100): "));
// The program generates students grades based on their marks
if (marks >= 79 && marks <= 100) {
  console.log("marks A");
} else if (marks >= 60 && marks <= 79) {
  console.log("marks B");
} else if (marks >= 49 && marks <= 59) {
  console.log("marks C");
} else if (marks >= 40 && marks <= 49) {
  console.log("marks D");
} else if (marks >= 0 && marks <= 39) {
  console.log("marks E");
} else if (marks >100 || marks <0){
    console.log("invalid");
} 
}
// 79-100: A
// 60-79: B
// 49-59: C
// 40-49: D
// 0-39: E
// If the input is < 0 || > 100, it should print "Invalid"
