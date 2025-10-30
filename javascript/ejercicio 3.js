var numeroSecreto;

function crearElemento(tag) {
    return document.createElement(tag);
}

function adicionarTagABody(tag) {
    document.body.appendChild(tag);
}

function crear_a(href, texto) {
    var a = crearElemento('a');
    a.href = href;
    a.innerHTML = texto;
    return a;
}

function crearInput(type, id, placeholder) {
    var input = crearElemento('input');
    input.type = type;
    input.id = id;
    input.placeholder = placeholder;
    return input;
}

function crearBoton(texto, onClick) {
    var boton = crearElemento('button');
    boton.innerHTML = texto;
    boton.onclick = onClick;
    boton.style.margin = '5px';
    boton.style.padding = '8px 15px';
    boton.style.fontSize = '16px';
    boton.style.cursor = 'pointer';
    return boton;
}

function generarNumeroSecreto() {
    return Math.floor(Math.random() * 100) + 1;
}

function verificarNumero() {
    var intento = parseInt(document.getElementById('intento').value);
    var mensaje = document.getElementById('mensaje');

    if (isNaN(intento) || intento < 1 || intento > 100) {
        mensaje.innerHTML = 'Por favor, ingresa un número válido entre 1 y 100';
        mensaje.style.color = 'red';
        return;
    }

    if (intento == numeroSecreto) {
        mensaje.innerHTML = '¡Felicitaciones! ¡Has adivinado el número!';
        mensaje.style.color = 'green';
    } else if (intento < numeroSecreto) {
        mensaje.innerHTML = 'El número es más alto. ¡Sigue intentando!';
        mensaje.style.color = 'blue';
    } else {
        mensaje.innerHTML = 'El número es más bajo. ¡Sigue intentando!';
        mensaje.style.color = 'blue';
    }
}

function reiniciarJuego() {
    numeroSecreto = generarNumeroSecreto();
    document.getElementById('intento').value = '';
    document.getElementById('mensaje').innerHTML = '';
}

function crearContenido() {
    // Estilos al body
    document.body.style.fontFamily = 'Arial, sans-serif';
    document.body.style.maxWidth = '600px';
    document.body.style.margin = '20px auto';
    document.body.style.padding = '20px';
    document.body.style.textAlign = 'center';

    // Crear título
    var h1 = crearElemento('h1');
    h1.innerHTML = 'Adivina el Número';
    adicionarTagABody(h1);

    // Crear instrucciones
    var p = crearElemento('p');
    p.innerHTML = 'He pensado en un número entre 1 y 100. ¿Puedes adivinarlo?';
    adicionarTagABody(p);

    // Crear contenedor para el input y botones
    var container = crearElemento('div');
    container.style.margin = '20px 0';

    // Crear input
    var input = crearInput('number', 'intento', 'Tu número');
    input.min = '1';
    input.max = '100';
    input.style.padding = '5px';
    input.style.fontSize = '16px';
    input.style.width = '100px';
    input.style.margin = '10px';
    container.appendChild(input);

    // Crear botones
    var botonComprobar = crearBoton('Comprobar', verificarNumero);
    container.appendChild(botonComprobar);

    var botonReiniciar = crearBoton('Nuevo Juego', reiniciarJuego);
    container.appendChild(botonReiniciar);

    adicionarTagABody(container);

    // Crear div para mensajes
    var mensajeDiv = crearElemento('div');
    mensajeDiv.id = 'mensaje';
    mensajeDiv.style.margin = '20px 0';
    mensajeDiv.style.padding = '10px';
    adicionarTagABody(mensajeDiv);

    // Crear enlace de volver
    var enlaceVolver = crear_a('../index.html', 'Volver al inicio');
    adicionarTagABody(enlaceVolver);

    // Inicializar el juego
    numeroSecreto = generarNumeroSecreto();
}
