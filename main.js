const check = ()=>{
    window.location = "contact.html"
}
  function calculateBMI() {
            let height = document.getElementById("height").value;
            let weight = document.getElementById("weight").value;
            let resultBox = document.getElementById("result");

            // Gender selection
            let gender = document.querySelector('input[name="gender"]:checked');
            if (!gender) {
                resultBox.innerHTML = "Please Enter the Details!";
                return;
            }

            if (height > 0 && weight > 0) {
                // BMI formula
                let bmi = (weight / ((height / 100) * (height / 100))).toFixed(2);

                // Category
                let category = "";
                if (bmi < 18.5) {
                    category = "Underweight";
                } else if (bmi >= 18.5 && bmi <= 24.9) {
                    category = "Normal weight";
                } else if (bmi >= 25 && bmi <= 29.9) {
                    category = "Overweight";
                } else {
                    category = "Obese";
                }

                // Display result
                resultBox.innerHTML = `BMI: ${bmi} <br> (${category})`;
            } else {
                resultBox.innerHTML = "Enter valid height and weight!";
            }
        }