// TODO: Define constants for the form and the result display area
const form = document.getElementById("FizzForm");
const input = document.getElementById("numberInput");
const result = document.getElementById("result");
// TODO: Add the first line of the event listener to handle form submission
form.addEventListener("submit", function(event){
    event.preventDefault();

    let number =  Number(input.value);
    let output;

    if (input.value.trim() === "" || isNaN(number)) {
        output = "Please enter a valid number.";
    }
    else if(number % 3 === 0 && number % 5 === 0){
        output = "FizzBuzz";
    }
    else if(number % 3 === 0) {
        output = "Fizz";
    }
    else if(number % 5 === 0){
        output ="Buzz";
    }
    else {
        output = number;
    }
    result.textContent = output;
});
    

// TODO: Get the number from the form input

// TODO: Write FizzBuzz logic here
// If divisible by both 3 and 5, set the output to "FizzBuzz"
// If divisible by 3, set the output to "Fizz"
// If divisible by 5, set the output to "Buzz"
// Otherwise, set the output to the number itself

// Display the result on the page
result.textContent = output;
