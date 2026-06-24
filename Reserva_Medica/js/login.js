// Implementar login
let form = document.getElementById("formLogin");

form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    let usuarioCorrecto = "robinson.barriga";
    let claveCorrecta = "JS2026RB01";

    let usuario = document.getElementById("usuario").value;
    let clave = document.getElementById("password").value; 
    let mensaje = document.getElementById("errores");

    if (usuario === "" || clave === "") {
        mensaje.textContent = "Debe completar los campos";
        mensaje.style.color = "gray";

    } else if (usuario === usuarioCorrecto && clave === claveCorrecta) {
        mensaje.textContent = "Acceso permitido";
        mensaje.style.color = "green";

        setTimeout(() => {
            window.location.href = "formulario.html";
        }, 2000);

    } else {
        mensaje.textContent = "Usuario o contraseña incorrecta";
        mensaje.style.color = "red";
    }
});
