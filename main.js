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
    let inputActive = false;
    bar.addEventListener('mouseover',()=>{
            bar.style.backgroundColor = "rgba(243, 243, 243, 1) "

    })
    bar.addEventListener('mouseout',()=>{
            bar.style.backgroundColor = "rgb(248, 248, 248)"

    })
    bar.addEventListener('input',()=>{
        bar.style.outlineColor = 'rgb(255, 255, 255)' ;       
    })
    bar.addEventListener('keydown',()=>{
        console.log(bar.patternMismatch.checkValidity());
    })
})


