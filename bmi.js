// Calculate BMI. Showing output the person is Underwate, Feet of Overwate.

const weight = process.argv[2];
const height = process.argv[3];

function calculateBmi (weight, height) {
    const bmi = weight / (height * height);
    if(bmi < 18.5) {
        console.log("Underweight");
    }
    else if(bmi >= 18.5 && bmi <= 24.9) {
        console.log("Feet");
    }else{
        console.log("Overweight");
    }


    return bmi.toFixed(2);

}

console.log(calculateBmi(weight, height));