const checkBtn = document.getElementById("checkBtn");

checkBtn.addEventListener("click", function () {
    const nameInput = document.getElementById("studentName").value.trim();
    const password = document.getElementById("passwordInput").value;
    const resultMessage = document.getElementById("resultMessage");

    // Check if either field is empty
    if (nameInput === "" || password === "") {
        resultMessage.textContent = "Please enter both your name and a password.";
        resultMessage.style.color = "red";
    } 
    // Check if password length is less than 8 characters
    else if (password.length < 8) {
        resultMessage.textContent = "Weak Password: Use at least 8 characters.";
        resultMessage.style.color = "orange";
    } 
    // Password is 8 or more characters
    else {
        resultMessage.textContent = "Strong Password! Good job, " + nameInput + ".";
        resultMessage.style.color = "green";
    }
});