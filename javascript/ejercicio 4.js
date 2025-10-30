
var estudiantes = [];

    // Objeto de estudiante

    var estudiante = {
        identificacion: identificacion,
        nombre: nombre,
        edad: parseInt(edad)
    };


    function mostrarMensaje(texto, tipo) {
    var mensaje = document.getElementById("mensaje");
    mensaje.innerHTML = texto;
    mensaje.style.color = tipo == 'error' ? 'red' : 'green';
    mensaje.style.display = 'block';
    
   
}

function guardarEstudiante() {
    var identificacion = document.getElementById("identificacion").value;
    var nombre = document.getElementById("nombre").value;
    var edad = document.getElementById("edad").value;

    // Confirmar si todos los espacios estan llenos

    if (!identificacion || !nombre || !edad) {
        mostrarMensaje('Por favor, complete todos los campos', 'error');
        return;
    }

    // Crear objeto estudiante
  
    // Verificar si el estudiante ya existe para no tener repetidos

    if (estudiantes.some(e => e.identificacion == identificacion)) {
        mostrarMensaje('Ya existe un estudiante con esa identificación', 'error');
        return;
    }

    // Agregar estudiante al array

    estudiantes.push(estudiante);
    
   
    limpiarFormulario();
    
    // Mostrar mensaje de éxito 
    mostrarMensaje('Estudiante agregado con éxito', 'exito');
    
 
}

// ------------------------------------------------------------------------------

// Busca un estudiante por su número de identificación 

function buscarEstudiante() {

    var identificacionBuscar = document.getElementById("identificacionBuscar").value;
    var resultadoDiv = document.getElementById("resultado");



    // Buscar el estudiante
    var estudiante = estudiantes.find(e => e.identificacion == identificacionBuscar);

    if (estudiante) {

        resultadoDiv.innerHTML = `Nombre: ${estudiante.nombre}, Edad: ${estudiante.edad}, Número de Identificación: ${estudiante.identificacion}`;
        resultadoDiv.style.color = 'green';

    } else {

        resultadoDiv.innerHTML = 'Estudiante no encontrado';
        resultadoDiv.style.color = 'red';

    }
}


function limpiarFormulario() {

    document.getElementById("identificacion").value = '';
    document.getElementById("nombre").value = '';
    document.getElementById("edad").value = '';

}




// Funciones para crear los html en javascript

function crearElemento(tag) {
    return document.createElement(tag);
}

function adicionarTagABody(tag) {
    document.body.appendChild(tag);
}

function crearInput(type, id, placeholder) {
    var input = crearElemento('input');
    input.type = type;
    input.id = id;
    input.placeholder = placeholder;
    return input;
}

function crearLabel(texto, forId) {
    var label = crearElemento('label');
    label.innerHTML = texto;
    label.htmlFor = forId;
    return label;
}

function crearBoton(texto, onClick) {
    var boton = crearElemento('button');
    boton.innerHTML = texto;
    boton.onclick = onClick;
    boton.style.margin = '5px';
    boton.style.padding = '8px 15px';
    return boton;
}

function crear_a(href, texto) {
    var a = crearElemento('a');
    a.href = href;
    a.innerHTML = texto;
    return a;
}

// --------------------------------------------------------------------------------


// funcion principal para mostrarlo en la pagina 

function crearContenido() {
    // Estilos (me encanto descubrir esto)

    document.body.style.maxWidth = '600px';
    document.body.style.margin = '20px auto';
    document.body.style.padding = '20px';


    var titulo = crearElemento('h1');
    titulo.innerHTML = 'Registro de Estudiantes';
    adicionarTagABody(titulo);

    // El formulario

    var formRegistro = crearElemento('div');
    formRegistro.style.marginBottom = '30px';
    
    // los espacios del formulario

    formRegistro.appendChild(crearLabel('Número de Identificación: ', 'identificacion'));
    formRegistro.appendChild(crearInput('text', 'identificacion', 'Ingrese identificación'));
    formRegistro.appendChild(crearElemento('br'));
    
    formRegistro.appendChild(crearLabel('Nombre: ', 'nombre'));
    formRegistro.appendChild(crearInput('text', 'nombre', 'Ingrese nombre'));
    formRegistro.appendChild(crearElemento('br'));
    
    formRegistro.appendChild(crearLabel('Edad: ', 'edad'));
    formRegistro.appendChild(crearInput('number', 'edad', 'Ingrese edad'));
    formRegistro.appendChild(crearElemento('br'));
    
    // Botón de guardar
    var botonGuardar = crearBoton('Guardar Estudiante', () => guardarEstudiante());
    formRegistro.appendChild(botonGuardar);
    
    adicionarTagABody(formRegistro);

    // ----------------------------------------------------------------

    // Crear sección de búsqueda
    var SecBusqueda = crearElemento('div');
    SecBusqueda.style.marginTop = '20px';
    
    var tituloBusqueda = crearElemento('h2');
    tituloBusqueda.innerHTML = 'Buscar Estudiante';
    SecBusqueda.appendChild(tituloBusqueda);
    
    SecBusqueda.appendChild(crearLabel('Identificación a buscar: ', 'identificacionBuscar'));
    SecBusqueda.appendChild(crearInput('text', 'identificacionBuscar', 'Ingrese identificación'));
    
    var botonBuscar = crearBoton('Buscar', () => buscarEstudiante());
    SecBusqueda.appendChild(botonBuscar);
    
    // Div para mostrar resultados
    var divResultado = crearElemento('div');
    divResultado.id = 'resultado';
    divResultado.style.margin = '20px 0';
    SecBusqueda.appendChild(divResultado);
    
    adicionarTagABody(SecBusqueda);

    // Div para mensajes
    var divMensaje = crearElemento('div');
    divMensaje.id = 'mensaje';
    divMensaje.style.display = 'none';
    divMensaje.style.margin = '20px 0';
    divMensaje.style.padding = '10px';
    adicionarTagABody(divMensaje);

    // Enlace para volver
    var enlaceVolver = crear_a('../index.html', 'Volver al inicio');
    adicionarTagABody(enlaceVolver);
}
