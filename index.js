const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const calculateBtn = document.getElementById('calculate-btn');
const bmiValue = document.getElementById('bmi-value');
const categoryTitle = document.getElementById('category-title');
const categoryDesc = document.getElementById('category-desc');


calculateBtn.addEventListener('click',function(){
    let weight = parseFloat(weightInput.value);
    let height = parseFloat(heightInput.value);


if (isNaN(weight) || isNaN(height)) {
        bmiValue.textContent = "--";
        categoryTitle.textContent = "Error";
        categoryDesc.textContent = "Please enter valid numbers";
        return;
    }

    if(weight<=0 || height<=0){
        bmiValue.textContent = "--";
        categoryTitle.textContent = "Error";
        categoryDesc.textContent = "Please enter valid numbers";
        return;
    }

const heightInMeters = height/100;

const bmi = weight/(heightInMeters*heightInMeters);

bmiValue.textContent = bmi.toFixed(1);

let category = "";
let description = "";

if(bmi<18.5){
    category = "Underweight";
    description = "You need to gain weight";
}else if(bmi>=18.5 && bmi<25){
    category = "Normal";
    description = "You are normal and you have a healthy weight";
}else if(bmi>=25 && bmi<30){
    category = 'Overweight';
    description = "You are overweight and you need to lose you weight";
}else{
    category = "Obese";
    description = "Please consult a doctor";
}

 categoryTitle.textContent = category;
 categoryDesc.textContent = description;

 updateScaleHighlight(category);

});

function updateScaleHighlight(category) {
    // Sabhi scale items ko reset karte hain
    const scaleItems = document.querySelectorAll('.scale-item');
    scaleItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Jo category active hai usko highlight karte hain
    if (category === "Underweight") {
        document.querySelector('.underweight').classList.add('active');
    } else if (category === "Normal Weight") {
        document.querySelector('.normal').classList.add('active');
    } else if (category === "Overweight") {
        document.querySelector('.overweight').classList.add('active');
    } else if (category === "Obese") {
        document.querySelector('.obese').classList.add('active');
    }
}

// Enter key ka support
weightInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculateBtn.click();
    }
});

heightInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        calculateBtn.click();
     }
});
    


