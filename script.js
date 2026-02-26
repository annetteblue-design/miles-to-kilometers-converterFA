// 1. Get the elements
const milesInput = document.getElementById('milesInput');
const result = document.getElementById('result');

// 2. Add event listener
milesInput.addEventListener('input', function() {

// 3. Get the value and calculate
const miles = milesInput.value;
const kilometers = miles * 1.60934;

// 4. Display the result
result.textContent = miles + ' miles = ' + kilometers + ' kilometers';

});