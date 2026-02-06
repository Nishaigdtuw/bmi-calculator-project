const form = document.querySelector('form');
form.addEventListener('submit',function(e){
    e.preventDefault();
    const height=parseInt(document.querySelector("#height").value);
    const weight=parseInt(document.querySelector("#weight").value);
    const result=document.querySelector("#results");
    if (height=="" || height<0 || isNaN(height)){
        result.innerHTML=`please enter valid height ${height}`;
    } else if(weight=="" || weight<0 || isNaN(height)){
        result.innerHTML=`please enter valid weight ${weight}`;
    }else{
        const bmi = (weight / ((height * height) / 10000)).toFixed(2);
        let category = "";

        if (bmi < 18.6) {
            category = "Underweight";
        } else if (bmi >= 18.6 && bmi <= 24.9) {
            category = "Normal weight";
        } else {
            category = "Overweight";
        }
        result.innerHTML=`
        <p>BMI is <span>${bmi}</span></p>
        <p>Category is <span>${category}</span></p>`
        

        

    }
})