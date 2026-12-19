// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;
const passingScore = 51;

console.log ("score: " + score);

if (score >= 91) {
  grade = "A";
}

// continue the chain here
else if (score >= 81 && score < 91) {
    grade = "B";
}
else if (score >= 71 && score < 81) {
    grade = "C";
}
else if (score >= 61 && score < 71) {
    grade = "D";

}
else if (score >= 51 && score < 61) {
    grade = "E";

}
else if (score >= 0 && score < 51) {
    grade = "F";
}
else {
    console.log("score must be within 0-100");
}

const result = score >= passingScore ? "Passed" : "Not Passed";

console.log(result);


switch (grade) {
  case "A":
    console.log("Excellent!");
    break;

  case "B":
    console.log("Very good!");
    break;

  case "C":
    console.log("Good!");
    break;

  case "D":
    console.log("Needs improvement!");
    break;

  case "E":
    console.log("Keep trying!");
    break;

  default:
    console.log("Try again!");
}