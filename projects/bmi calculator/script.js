document.addEventListener('DOMContentLoaded', function() {
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const calculateBtn = document.getElementById('calculate');
    const resultDiv = document.getElementById('result');

    calculateBtn.addEventListener('click', calculateBMI);

    function calculateBMI() {
        const height = parseFloat(heightInput.value);
        const weight = parseFloat(weightInput.value);

        // Validate inputs
        if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
            resultDiv.textContent = 'Please enter valid height and weight values';
            resultDiv.style.color = '#e74c3c';
            return;
        }

        // Calculate BMI (weight in kg / (height in m)^2)
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        const roundedBMI = bmi.toFixed(1);

        // Determine BMI category
        let category, color;
        if (bmi < 18.5) {
            category = 'Underweight';
            color = '#3498db'; // Blue
        } else if (bmi >= 18.5 && bmi < 25) {
            category = 'Normal weight';
            color = '#2ecc71'; // Green
        } else if (bmi >= 25 && bmi < 30) {
            category = 'Overweight';
            color = '#f39c12'; // Orange
        } else {
            category = 'Obesity';
            color = '#e74c3c'; // Red
        }

        // Display result
        resultDiv.innerHTML = `
            <div style="font-size: 1.5rem; margin-bottom: 0.5rem; color: ${color}">
                Your BMI: <strong>${roundedBMI}</strong>
            </div>
            <div>Category: <strong style="color: ${color}">${category}</strong></div>
        `;
    }

    // Allow pressing Enter key to calculate
    heightInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateBMI();
        }
    });

    weightInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateBMI();
        }
    });
});