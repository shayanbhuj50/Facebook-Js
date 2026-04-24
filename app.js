function userLogin(){
  let email = document.querySelector(".email").value.trim();
    let pass = document.querySelector(".pass").value.trim();

    let correctEmail ="ShayanBhuj@gmail.com"
    let corrrectPassowrd ="12345678"
 if(email == "" || pass ==""){
alert("Enter your email & password")
 }
     else if(email === correctEmail && pass ===corrrectPassowrd){
        alert("Login Successfully")
         window.location.href = "./f-dashboad/dashboad.html";
    }
    else{
        alert("Incorect")
    }
}
// signup form code
function signupUser(){
let name = document.getElementById("name").value.trim();
let fname = document.getElementById("fname").value.trim();
let email = document.getElementById("email-box").value.trim();
let pass = document.getElementById("pass-box").value.trim();

let day = document.getElementById("day").value;
let month = document.getElementById("month").value;
let year = document.getElementById("year").value;
let gender =document.querySelector('input[name="gender"]:checked');


if (name === ""){
    alert("Enter Your Name")
    return;
}
if (fname === ""){
    alert("Enter Your Father Name")
    return;
}
if (day === "" || month === "" || year ===""){
    alert("Enter Complete Details")
    return;
}

if(!gender){
    alert("Select Gender")
    return;
}
if (email === ""){
    alert("Enter Your Email")
    return;
}
if(!email.includes("@")){
    alert("Enter Valid Email")
    return;
}
if (pass === ""){
    alert("Enter Your Password")
    return;
}
if(pass.length < 8){
alert("Enter 8 Digit Password")
return;
}

let user ={
name :name,
fathername:fname,
email: email,
password :pass,
  dob: day + "-" + month + "-" + year,
gender:gender.value,
};
localStorage.setItem("userData", JSON.stringify(user));
window.location.href = "f-dashboad/dashboad.html";




}
console.log(signupUser)