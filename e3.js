function getLetterGrade(score) {
    if (score>=90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60 ) {
        return "D";
    }else if(score<60){
        return"F"
    }
}

console.log("Score 95: " + getLetterGrade(95));
console.log("Score 85: " + getLetterGrade(85));
console.log("Score 75: " + getLetterGrade(75));
console.log("Score 65: " + getLetterGrade(65));
console.log("Score 55: " + getLetterGrade(55));

function calculateTax(income,taxStatus){
    if(taxStatus==="single"){
        if(income<=30000){
            return income*0.15
        }else{
          return income*0.2
        }
    }else if(taxStatus==="married"){
        if(income<=50000){
            return income*0.1
        }else{
            return income*0.15
        }
}
}

console.log("Tax for single person earning 25000: " + calculateTax(25000, "single"));
console.log("Tax for single person earning 50000: " + calculateTax(50000, "single"));
console.log("Tax for married person earning 40000: " + calculateTax(40000, "married"));
console.log("Tax for married person earning 60000: " + calculateTax(60000, "married"));
