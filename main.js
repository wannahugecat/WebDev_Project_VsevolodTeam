//Contact form validation

function checkForm() {
    
    let valid = true;

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const reason = document.getElementById("reason").value;
    const message = document.getElementById("message").value;

    //Clear old messages

    document.getElementById("firstNameError").textContent = "";
    document.getElementById("lastNameError").textContent = "";
    document.getElementById("reasonError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("success").textContent = "";

    //Names can't have numbers

    if (/\d/.test(firstName)) {
        document.getElementById("firstNameError").textContent = "First name can't contain numbers.";
        valid = false;
    }

    if (/\d/.test(lastName)) {
        document.getElementById("lastNameError").textContent = "Last name can't contain numbers.";
        valid = false;
    }

    //Reason must be chosen

    if (reason === "") {
        document.getElementById("reasonError").textContent = "Please choose a reason.";
        valid = false;
    }

    //Message at least 10 characters
    
    const re = /^.{10,}$/;
    if (!re.test(message)) {
        document.getElementById("messageError").textContent = "Message must be at least 10 characters.";
        valid = false;
    }

    //If everything is fine
    
    if (valid) {
        document.getElementById("success").textContent = `Thanks ${firstName}, your message has been sent.`;
    }

    return false;
}