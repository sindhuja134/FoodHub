
async function savedata(event) {

    event.preventDefault();

    let name = document.getElementById("fullname").value.trim();
    let email = document.getElementById("Emailid").value.trim();
    let password = document.getElementById("Password").value.trim();

    
    if (name === "" || email === "" || password === "") {
        alert("Please fill in all the fields.");
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    
    if (password.length < 6) {
        alert("Password must contain at least 6 characters.");
        return;
    }

    let userDetails = {
        name: name,
        email: email,
        password: password
    };

    try {

        let response = await fetch("http://127.0.0.1:3000/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userDetails)
        });

        if (response.ok) {
            alert("Account created successfully!");
            window.location.href = "login.html";
        } else {
            alert("Unable to create account. Please try again.");
        }

    } catch (error) {
        alert("Network error. Please check your connection.");
        console.log(error);
    }
}



function togglePassword() {

    let password = document.getElementById("Password");
    let icon = document.getElementById("toggleIcon");

    if (password.type === "password") {

        password.type = "text";
        icon.classList.remove("bi-eye-slash");
        icon.classList.add("bi-eye");

    } else {

        password.type = "password";
        icon.classList.remove("bi-eye");
        icon.classList.add("bi-eye-slash");

    }
}
