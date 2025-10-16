const mainBody = document.body
const form = document.getElementById('signup-form');
const container = document.getElementById('container');
//form input elements
const email = document.getElementById('email-contact');
const country = document.getElementById('country-name');
const zip = document.getElementById('postal-code');
const pass = document.getElementById('password');
const confirmPass = document.getElementById('password-confirm');

//form label elements
const emailLable = document.querySelector('.Email');
const countryLable = document.querySelector('.country');
const zipLable = document.querySelector('.postal');
const passLable = document.querySelector('.first-Password');
const confirmPassLable = document.querySelector('.second-Password');

const btn =document.getElementById('submit-info');

const inputBars = Array.from(document.querySelectorAll('.input-bar'));
inputBars.forEach((bar)=>{


    bar.addEventListener('mouseover',()=>{ 
        if(bar.value === ''){
            bar.style.backgroundColor = "rgba(243, 243, 243, 1) "            
        }

    })
    bar.addEventListener('mouseout',()=>{
        if(bar.value ===''){
            bar.style.backgroundColor = "rgb(248, 248, 248)";            
        }
    })
    bar.addEventListener('input',()=>{
        bar.style.outlineColor = 'rgb(255, 255, 255)' ;       
    })
    bar.addEventListener('blur',()=>{
       console.log(bar.id)
       if(bar.id === 'email-contact'){
            emailValidate(bar);
       }
       if(bar.id === 'country-name'){
            countryValidation(bar);
       }
       if(bar.id === "postal-code"){
            postalValidation(bar);
       }
       if(bar.id === "password"){
            passValidation(bar);
       }
       if(bar.id ==="password-confirm"){
            passConfirm(bar);
       }
    })

})
const emailValidate =function (element){
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if(regex.test(element.value)){
        valid(element);

        element.setCustomValidity('');
    }else{
        invalid(element);
        element.setCustomValidity('please enter a proper mail format!');
    }
}
const countryValidation = function(element){
    if(element.value.length < 4){
        invalid(element);
        element.setCustomValidity('please enter a proper country name');
    }else{
        valid(element);
        element.setCustomValidity('');
    }
}
const postalValidation =function(element){
  if (element.validity.rangeUnderflow) {
    element.setCustomValidity('Postal code is too small.');
    invalid(element);
  } else if (element.validity.rangeOverflow) {
    element.setCustomValidity('Postal code is too large.');
    invalid(element);
  } else if (element.validity.valueMissing) {
    element.setCustomValidity('Postal code is required.');
    invalid(element);
  } else {
    element.setCustomValidity('');
    valid(element);
  }
}
const passValidation = function(element){
    if(element.validity.patternMismatch){
        element.setCustomValidity('password must be atleast \n8 or more characters\nInclude a lowercase letter\nInclude an uppercase letter\nInclude a number\nInclude a special character (symbol)');
        invalid(element);
    }else if(element.validity.valueMissing){
        element.setCustomValidity('field is required ');
        invalid(element);
    }else{
        element.setCustomValidity('');
        valid(element);
    }
}
const passConfirm= function(element){
    const pass = document.getElementById('password');
    if(element.value === pass.value){
        valid(element);
        element.setCustomValidity('');
    }else{
        invalid(element);
        element.setCustomValidity("password does not match above field")
    }
}

const valid= function (element){
    element.style.backgroundColor = "rgba(188, 255, 179, 1)"

}
const invalid= function (element){
    element.style.backgroundColor = "rgba(255, 179, 179, 1)"

}

//AaSs123@