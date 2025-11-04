function calculateBMI() {
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;
  const result = document.getElementById("result");

  if (height === "" || weight === "" || height <= 0 || weight <= 0) {
    result.textContent = "Please enter valid height and weight!";
    result.style.color = "red";
    return;
  }

  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters ** 2)).toFixed(2);

  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi >= 18.5 && bmi < 24.9) category = "Normal weight";
  else if (bmi >= 25 && bmi < 29.9) category = "Overweight";
  else category = "Obese";

  result.innerHTML = `Your BMI is: <b>${bmi}</b> (${category})`;
  result.style.color = "#222";
}

