let password = document.getElementById("password");
let eyeBtn = document.getElementById("eyeBtn");

eyeBtn.onclick = function () {
    if (password.type == 'password') {
        password.type = 'text';
        eyeBtn.src = "Assets/eye-open.png";
    }
    else {
        password.type = 'password'
        eyeBtn.src = "Assets/eye-close.png";
    }
}