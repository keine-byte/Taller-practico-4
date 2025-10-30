function crearElemento(tag) {
    return document.createElement(tag)
}

function adicionarTagABody(tag) {
    document.body.appendChild(tag)
}

//--------------------------------------------------------------------------------------------------
function crearTagConTexto(tag,texto) {
   var tag = crearElemento(tag)
   adicionarTextoATag(texto,tag)
   return tag
}
function crearTagConTextoAdicionarBody(tag,texto) {
    var tag = crearTagConTexto(tag,texto)
    adicionarTagABody(tag)
}

function crear_a(href,texto) {
    var a = crearElemento('a');
    a.href = href;
    a.innerHTML = texto;
    return a; 
}

function crearContenido() {
   
    var titulo = crearElemento('h1');
    titulo.innerHTML = 'Guia Definitiva:HTML';
    adicionarTagABody(titulo);

   
    var p1 = crearElemento('p');
    p1.innerHTML = 'Seleccione un ejercicio para practicar las etiquetas solicitadas en clase';
    adicionarTagABody(p1);

   
    var h2 = crearElemento('h2');
    h2.innerHTML = 'Ejercicios';
    adicionarTagABody(h2);


    // Lista para el ejercicio 1
    var lista1 = crearElemento('ul');
    var li1 = crearElemento('li');
    var ejercicio1 = crear_a('html/ejercicio 1.html', 'Ejercicio 1');
    li1.appendChild(ejercicio1);
    lista1.appendChild(li1);
    adicionarTagABody(lista1);

    // Párrafo del ejercicio 1
    var p2 = crearElemento('p');
    p2.innerHTML = 'H1-H6, varios <code>&lt;p&gt;</code>, <strong><code>&lt;strong&gt;</code></strong>, <em><code>&lt;em&gt;</code></em>. Tema: HTML como lenguaje de marcado (no programacion).';
    adicionarTagABody(p2);

    // Lista para el ejercicio 2
    var lista2 = crearElemento('ul');
    var li2 = crearElemento('li');
    var ejercicio2 = crear_a('html/ejercicio 3.html', 'Ejercicio 2');
    li2.appendChild(ejercicio2);
    lista2.appendChild(li2);
    adicionarTagABody(lista2);

    // Párrafo del ejercicio 2
    var p3 = crearElemento('p');
    p3.innerHTML = 'Generar un número aleatorio entre 1 y 100 y se pide al usuario que adivine el número leyéndolo desde una página Web.';
    adicionarTagABody(p3);

    // Lista para el ejercicio 3
    var lista3 = crearElemento('ul');
    var li3 = crearElemento('li');
    var ejercicio3 = crear_a('html/ejercicio 4.html', 'Ejercicio 3');
    li3.appendChild(ejercicio3);
    lista3.appendChild(li3);
    adicionarTagABody(lista3);

    // Párrafo del ejercicio 3
    var p4 = crearElemento('p');
    p4.innerHTML = 'Sistema de registro de estudiantes que permita agregar estudiantes con información como nombre, edad y número de identificación. Luego, permite buscar y mostrar la información de un estudiante dado su número de identificación.';
    adicionarTagABody(p4);
}