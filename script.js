const weight = document.querySelector("#weight");
const height = document.querySelector("#height");
const calculated = document.querySelector(".calculate");
const fitness = document.querySelector(".fitness");

function calc_bmi() {

    if((height.value === "" && weight.value === "") ||(height.value != "" && weight.value === "") || (height.value === "" && weight.value != "")){
        alert("Please enter valid height and weight!!")
    }

    
    else{
        const bmiValue = weight.value / (height.value * height.value);

    calculated.innerHTML = `BMI: ${bmiValue.toFixed(2)}`;

    fitness.innerHTML = `Fitness: ${checkFitness(bmiValue)}`;
    }
    

    height.value = ""
    weight.value = ""
}

function checkFitness(bmiValue) {
    if (bmiValue < 18.5) {
        return "Underweight";
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
        return "Fit";
    } else {
        return "Overweight";
    }
}