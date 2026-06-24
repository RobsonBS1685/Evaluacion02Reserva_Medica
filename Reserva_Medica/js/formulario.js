const formulario = document.getElementById("formulario");
const contenedorErrores = document.getElementById("errores");

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    contenedorErrores.innerHTML = "";

    const nombre = document.getElementById("nombre").value.trim();
    const edad = document.getElementById("edad").value;
    const especialidad = document.getElementById("especialidad").value;
    const fecha = document.getElementById("fecha").value;
    const hora = document.getElementById("hora").value;

    let errores = [];

    
    if (nombre === "") {
        errores.push("Debe ingresar el nombre");
    } else if (nombre.length < 3 || nombre.length > 100) {
        errores.push("El nombre debe tener entre 3 y 100 caracteres");
    }

  
    if (edad==="") {
        errores.push("Debe ingresar la edad");
    } else if (edad < 18 || edad > 90) {
        errores.push("La edad debe estar entre 18 y 90 años");
    }

    if (especialidad==="") {
        errores.push("Debe ingresar la especialidad");
    }
   

 if (fecha==="") {
        errores.push("Debe ingresar la fecha");
    }
   
 if (hora==="") {
        errores.push("Debe ingresar la hora");
    }
   

    if (errores.length > 0) {
        contenedorErrores.innerHTML = `
            <ul>
                ${errores.map(error => `<li>${error}</li>`).join("")}
            </ul>
        `;
        return;
    }

 
    const reserva = {nombre,edad,especialidad,fecha,hora};

    localStorage.setItem("reservaMedica", JSON.stringify(reserva));
     window.location.href="exito.html"
});