const myText = document.getElementById("ageInput");
const mySubmit = document.getElementById("submitBtn");
const myResult = document.getElementById("resultText");

let age;

mySubmit.onclick = function() {
    
    age = myText.value;
    if (age === ""){
         age = undefined
    }

    age = Number(age);

    if (age < 5 && age > 0) { 
        myResult.textContent = "Wittle Bebe!";
    } 
    else if (age < 13 && age >0) { 
        myResult.textContent = "Do you like school?";
    } 
    else if (age == 18 && age >0) {
        myResult.textContent = "Happy 18th! You are officially an adult.";
    } 
    else if (age >= 21 && age >0 && age <100) {
        myResult.textContent = "You can go to bars!";
    } 
    else if (age >= 100 ) {
        myResult.textContent = "You're so old! How did you do it?";
    }
    else if (age < 21 && age > 18)
        myResult.textContent = "This will be the best age of your life.  "
    
    else {
        myResult.textContent = "Please enter a valid age. ";
    }
};