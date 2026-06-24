// Implementar página de éxito
const reserva = JSON.parse(localStorage.getItem("reservaMedica"));


document.getElementById("dato1").textContent = reserva.nombre;
document.getElementById("dato2").textContent = reserva.edad;
document.getElementById("dato3").textContent = reserva.especialidad;
document.getElementById("dato4").textContent = reserva.fecha;
document.getElementById("dato5").textContent = reserva.hora;


document.getElementById("btnCerrar").addEventListener("click", () => {
    localStorage.removeItem("reservaMedica");
    window.location.href = "formulario.html";
});