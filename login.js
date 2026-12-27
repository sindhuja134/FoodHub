
async function login(){

    let email = document.getElementById("emailid").value.trim();
    let password = document.getElementById("Password").value;

    try{

        let res = await fetch("http://localhost:3000/users");

        if(!res.ok){
            throw new Error("Unable to connect to server");
        }

        let data = await res.json();

        let founduser = false;

        data.forEach(element => {

            if(element.email.toLowerCase() === email.toLowerCase()
                && element.password === password){

                founduser = true;

            }

        });

        if(founduser){

            localStorage.setItem("currentUser", email);

            alert("Welcome to FOODIEz! Login Successful.");

            window.location.href = "dashboard.html";

        }else{

            alert("Invalid email or password. Please try again.");

        }

    }catch(error){

        console.log("Login Error:", error);

        alert("Unable to connect. Please start JSON Server and try again.");

    }

}


function togglePassword(){

    let password = document.getElementById("Password");
    let icon = document.getElementById("toggleIcon");

    if(password.type === "password"){

        password.type = "text";

        icon.classList.remove("bi-eye-slash");
        icon.classList.add("bi-eye");

    }else{

        password.type = "password";

        icon.classList.remove("bi-eye");
        icon.classList.add("bi-eye-slash");

    }

}
