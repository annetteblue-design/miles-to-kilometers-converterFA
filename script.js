const milesInput = document.getElementById("milesInput");
const result = document.getElementById("result");

milesInput.addEventListener("input", function () {
  const miles = Number(milesInput.value);
  const kilometers = miles * 1.60934;

  if (milesInput.value === "") {
    result.textContent = "";
} else {
    result.textContent = kilometers.toFixed(2) + " kilometers";
}
});