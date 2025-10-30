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

// -------------------------------------------------------------------------------------------------

function crearContenido() {

    var titulo = crearElemento('h1');
    titulo.innerHTML = 'HTML: Lenguaje de Contenido';
    adicionarTagABody(titulo);

    
    var definicion = crearElemento('p');
    definicion.innerHTML = 'El <strong>HTML</strong> (<em>HyperText Markup Language</em>) es el lenguaje estándar para la creación de páginas web. Su función principal es <em>estructurar y dar formato al contenido</em>, permitiendo que los navegadores lo interpreten correctamente.';
    definicion.className = 'definicion';
    adicionarTagABody(definicion);

    
    var h2= crearElemento('h2');
    h2.innerHTML = 'No es un lenguaje de programación';
    adicionarTagABody(h2);

    var p1 = crearElemento('p');
    p1.innerHTML = 'A menudo existe un concepto erróneo acerca de HTML en que muchos lo consideran un lenguaje de programación. Sin embargo, <strong>HTML</strong> no permite ejecutar lógica, ni tiene operaciones matemáticas. Su objetivo es <em>describir el contenido</em> y darle una organización en una página web.';
    adicionarTagABody(p1);

   
    var h3 = crearElemento('h3');
    h3.innerHTML = 'El concepto de marcado';
    adicionarTagABody(h3);

    var p2 = crearElemento('p');
    p2.innerHTML = 'HTML funciona mediante <strong>etiquetas</strong> o <em>tags</em> que ordenan el contenido y le otorgan significado. Por ejemplo, la etiqueta <code>&lt;p&gt;</code> indica que el texto es un párrafo, mientras que <code>&lt;h1&gt;</code> indica un encabezado principal.';
    adicionarTagABody(p2);

   
    var h4 = crearElemento('h4');
    h4.innerHTML = 'Estructura básica';
    adicionarTagABody(h4);

    var p3 = crearElemento('p');
    p3.innerHTML = 'Una página HTML comienza con la declaración <code>&lt;!DOCTYPE html&gt;</code>, seguida por las secciones <code>&lt;head&gt;</code> y <code>&lt;body&gt;</code>. En el <em>head</em> se definen los metadatos, mientras que en el <em>body</em> se coloca el contenido visible.';
    adicionarTagABody(p3);

   
    var h5 = crearElemento('h5');
    h5.innerHTML = 'Qué es HTML en la web';
    adicionarTagABody(h5);

    var p4 = crearElemento('p');
    p4.innerHTML = 'En el ecosistema web, HTML es el esqueleto. Luego se complementa con <strong>CSS</strong> para estilos y <strong>JavaScript</strong> para la lógica y la interactividad.';
    adicionarTagABody(p4);

 
    var h6 = crearElemento('h6');
    h6.innerHTML = 'Conclusión';
    adicionarTagABody(h6);

    var p5 = crearElemento('p');
    p5.innerHTML = 'Aprender HTML es fundamental para cualquier estudiante de desarrollo web. Recuerda: <strong>HTML no es programación</strong>, sino un <em>lenguaje de marcado</em> que define la estructura del contenido en la web.';
    adicionarTagABody(p5);

  
    var enlace = crear_a('../index.html','Volver a la página principal');
    adicionarTagABody(enlace);

}