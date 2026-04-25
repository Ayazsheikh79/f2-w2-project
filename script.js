const emailInput = document.getElementById('email');
const passInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passError = document.getElementById('passError');
const successMsg = document.getElementById('successMsg');
const form = document.getElementById('signupForm');

function validate() {
    const emailVal = emailInput.value;
    const passVal = passInput.value;

    const isEmailValid = emailVal.length > 3 && emailVal.includes('@') && emailVal.includes('.');
    const isPassValid = passVal.length > 8;

    emailError.style.display = isEmailValid ? 'none' : 'block';
    passError.style.display = isPassValid ? 'none' : 'block';

    if (isEmailValid && isPassValid) {
        successMsg.style.display = 'block';
    } else {
        successMsg.style.display = 'none';
    }

    return isEmailValid && isPassValid;
}

emailInput.addEventListener('input', validate);
passInput.addEventListener('input', validate);

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validate()) {
        const confirmAction = confirm("Are you sure you want to sign up?");
        if (confirmAction) {
            alert("successful signup!");
        } else {
            emailInput.value = '';
            passInput.value = '';
            validate();
        }
    }
});