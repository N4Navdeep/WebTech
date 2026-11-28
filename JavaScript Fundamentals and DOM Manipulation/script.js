// 1. Basic arithmetic operations
document.getElementById("calculateBtn").addEventListener("click", function () {
    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;
    const operator = document.getElementById("operator").value;
    const answer = document.getElementById("answer");

    if (first.trim() === "" || second.trim() === "") {
        answer.textContent = "Please enter both numbers.";
        return;
    }
    const a = Number(first);
    const b = Number(second);
    let result;

    switch (operator) {
        case "+": result = a + b; break;
        case "-": result = a - b; break;
        case "*": result = a * b; break;
        case "/":
            if (b === 0) {
                answer.textContent = "Cannot divide by zero!";
                return;
            }
            result = a / b;
            break;
    }
    answer.textContent = "Result: " + result;
});

// 2. Form validation
document.getElementById("myForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (name === "") {
        message.style.color = "red";
        message.textContent = "Please enter your name.";
        return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.textContent = "Please enter a valid email.";
        return;
    }
    if (password.length < 6) {
        message.style.color = "red";
        message.textContent = "Password must contain at least 6 characters.";
        return;
    }
    message.style.color = "green";
    message.textContent = "Form submitted successfully!";
});

// 3. Add, edit and remove DOM elements
document.getElementById("addBtn").addEventListener("click", function () {
    const input = document.getElementById("itemInput");
    const itemName = input.value.trim();
    if (itemName === "") {
        alert("Please enter an item.");
        return;
    }

    const li = document.createElement("li");
    const text = document.createElement("span");
    text.textContent = itemName + " ";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", function () {
        const newName = prompt("Enter the new item name:", text.textContent.trim());
        if (newName !== null && newName.trim() !== "") {
            text.textContent = newName.trim() + " ";
        }
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";
    deleteButton.addEventListener("click", function () {
        li.remove();
    });

    li.append(text, editButton, deleteButton);
    document.getElementById("itemList").appendChild(li);
    input.value = "";
    input.focus();
});