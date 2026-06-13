// Select Elements

const formSteps = document.querySelectorAll(".form-step");
const circles = document.querySelectorAll(".circle");
const progress = document.getElementById("progress");

let currentStep = 0;

// Buttons

const next1 = document.getElementById("next1");
const next2 = document.getElementById("next2");
const back1 = document.getElementById("back1");
const back2 = document.getElementById("back2");

const form = document.getElementById("registrationForm");

// Inputs

const name = document.getElementById("name");
const age = document.getElementById("age");
const phone = document.getElementById("phone");

const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Errors

const nameError = document.getElementById("nameError");
const ageError = document.getElementById("ageError");
const phoneError = document.getElementById("phoneError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

// Password Strength

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

// Summary

const showName = document.getElementById("showName");
const showAge = document.getElementById("showAge");
const showPhone = document.getElementById("showPhone");
const showEmail = document.getElementById("showEmail");

// Table

const tableData = document.getElementById("tableData");

// Popup

const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");

// Show Step

function updateForm() {

    formSteps.forEach(step => {
        step.classList.remove("active");
    });

    circles.forEach(circle => {
        circle.classList.remove("active");
    });

    formSteps[currentStep].classList.add("active");

    for (let i = 0; i <= currentStep; i++) {
        circles[i].classList.add("active");
    }

    progress.style.width =
        (currentStep / (circles.length - 1)) * 100 + "%";
}

// Clear Errors

function clearErrors() {

    nameError.innerText = "";
    ageError.innerText = "";
    phoneError.innerText = "";
    emailError.innerText = "";
    passwordError.innerText = "";

}

// Step 1 Validation

function validateStep1() {

    clearErrors();

    let valid = true;

    if (name.value.trim() == "") {
        nameError.innerText = "Name is required";
        valid = false;
    }

    if (age.value == "" || age.value < 1) {
        ageError.innerText = "Enter valid age";
        valid = false;
    }

    let phonePattern = /^03[0-9]{9}$/;

    if (!phonePattern.test(phone.value)) {
        phoneError.innerText = "Format : 03XXXXXXXXX";
        valid = false;
    }

    return valid;

}

// Step 2 Validation

function validateStep2() {

    clearErrors();

    let valid = true;

    let emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value)) {
        emailError.innerText = "Enter valid email";
        valid = false;
    }

    if (password.value.length < 6) {
        passwordError.innerText =
            "Password must be at least 6 characters";
        valid = false;
    }

    if (password.value != confirmPassword.value) {
        passwordError.innerText =
            "Passwords do not match";
        valid = false;
    }

    return valid;

}

// Next Buttons

next1.addEventListener("click", () => {

    if (validateStep1()) {

        currentStep++;

        updateForm();

    }

});

next2.addEventListener("click", () => {

    if (validateStep2()) {

        showName.innerText = name.value;
        showAge.innerText = age.value;
        showPhone.innerText = phone.value;
        showEmail.innerText = email.value;

        currentStep++;

        updateForm();

    }

});

// Back Buttons

back1.addEventListener("click", () => {

    currentStep--;

    updateForm();

});

back2.addEventListener("click", () => {

    currentStep--;

    updateForm();

});

// Password Strength

password.addEventListener("keyup", () => {

    let pass = password.value;

    let strength = 0;

    if (pass.length >= 6)
        strength++;

    if (/[A-Z]/.test(pass))
        strength++;

    if (/[0-9]/.test(pass))
        strength++;

    if (/[^A-Za-z0-9]/.test(pass))
        strength++;

    if (strength == 1) {

        strengthBar.style.width = "25%";
        strengthBar.style.background = "red";
        strengthText.innerText = "Weak";

    }

    else if (strength == 2) {

        strengthBar.style.width = "50%";
        strengthBar.style.background = "orange";
        strengthText.innerText = "Medium";

    }

    else if (strength == 3) {

        strengthBar.style.width = "75%";
        strengthBar.style.background = "blue";
        strengthText.innerText = "Good";

    }

    else if (strength == 4) {

        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
        strengthText.innerText = "Strong";

    }

});

// Submit

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    let user = {

        name: name.value,
        age: age.value,
        phone: phone.value,
        email: email.value

    };

    users.push(user);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    loadUsers();

    popup.style.display = "flex";

    form.reset();

    strengthBar.style.width = "0%";
    strengthText.innerText = "Password Strength";

    currentStep = 0;

    updateForm();

});

// Close Popup

closePopup.addEventListener("click", () => {

    popup.style.display = "none";

});

// Load Users

function loadUsers() {

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    tableData.innerHTML = "";

    users.forEach((user, index) => {

        tableData.innerHTML += `

        <tr>

        <td>${user.name}</td>
        <td>${user.age}</td>
        <td>${user.phone}</td>
        <td>${user.email}</td>

        <td>

        <button
        class="delete-btn"
        onclick="deleteUser(${index})">

        Delete

        </button>

        </td>

        </tr>

        `;

    });

}

// Delete User

function deleteUser(index) {

    let users =
        JSON.parse(localStorage.getItem("users")) || [];

    users.splice(index, 1);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    loadUsers();

}

// First Load

loadUsers();

updateForm();