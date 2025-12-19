const password = document.getElementById("password")
const strengthBar = document.getElementById('strengthBar')
const strenthText = document.getElementById("strengthText")
const toggleBtn = document.getElementById("toggleBtn")

toggleBtn.addEventListener("click", () => {
    if(password.type === 'password'){
        password.type = "text";
        toggleBtn.textContent = 'Hide';
    }
    else{
        password.type = 'password'
        toggleBtn.textContent = 'Show'
    }
});

function checkStrength(password){
    let strength = 0;
    if(password.length >= 0) strength++;
    if(/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if(/[0-9]/.test(password)) strength++;
    if(/[^a-zA-Z0-9]/.test(password)) strength++;

    if(strength<=1) return 1;
    if(strength<=2) return 2;
    return 3;
}

password.addEventListener("input", (e)=>{
    const value = e.target.value;
    const strength = checkStrength(value);

    strengthBar.className = "strength-fill";
    strenthText.className = "strength-text";

    if(!value){
        strenthText.textContent = "Enter a Password";
    }else if(strength === 1){
        strengthBar.classList.add('weak')
        strenthText.classList.add('weak')
        strenthText.textContent ='Weak'
    }
    else if(strength === 2){
        strengthBar.classList.add('medium')
        strenthText.classList.add('medium')
        strenthText.textContent ='Medium'
    }
    else{
        strengthBar.classList.add('strong')
        strenthText.classList.add('strong')
        strenthText.textContent ='Strong'
    }
})