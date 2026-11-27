
// Nola Academy · JavaScript (DOM)



// 1. Buscar los elementos del HTML
var formulario = document.getElementById('formulario');
var exito = document.getElementById('exito');

// 2. Función para mostrar u ocultar el error de un campo
function mostrarError(id, texto) {
  var caja = document.getElementById('error-' + id);
  var campo = caja.closest('.campo');
  caja.textContent = texto;
  if (texto) {
    campo.classList.add('con-error');
  } else {
    campo.classList.remove('con-error');
  }
}

// 3. Reaccionar cuando se envía el formulario
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault(); // evita que la página se recargue
  exito.textContent = '';

  // Leer lo que ha escrito la persona
  var nombre = document.getElementById('nombre').value;
  var email = document.getElementById('email').value;
  var mensaje = document.getElementById('mensaje').value;
  var correcto = true;

  // Comprobar el nombre
  if (nombre.length < 2) {
    mostrarError('nombre', 'Escribe tu nombre (mínimo 2 letras).');
    correcto = false;
  } else {
    mostrarError('nombre', '');
  }

  // Comprobar el email (algo@algo.algo)
  var patronEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!patronEmail.test(email)) {
    mostrarError('email', 'Escribe un correo válido, por ejemplo nombre@correo.com.');
    correcto = false;
  } else {
    mostrarError('email', '');
  }

  // Comprobar el mensaje
  if (mensaje.length < 10) {
    mostrarError('mensaje', 'El mensaje debe tener al menos 10 caracteres.');
    correcto = false;
  } else {
    mostrarError('mensaje', '');
  }

  // Envío simulado: no se manda nada a ningún servidor
  if (correcto) {
    document.getElementById('modalMensaje').textContent = 'Gracias, ' + nombre + '. Hemos recibido tu mensaje.';
    document.getElementById('modal').style.display = 'flex';
    formulario.reset();
  }
  });

//  EVENTOS: onchange + onfocus + onblur
const campo = document.getElementById('nombre');
const estado = document.getElementById('estado');

campo.onchange = () => estado.textContent = "Se cambió el contenido";
campo.onfocus = () => campo.style.backgroundColor = "#e6f7ff";
campo.onblur = () => campo.style.backgroundColor = "";

// EVENTOS: onmouseover + onmouseout + click con forEach 
const cajas = document.querySelectorAll('#modulos .grid div');
const infoModulo = document.getElementById('infoModulo');

cajas.forEach((caja, indice) => {
  caja.onmouseover = () => caja.style.background = "#e6f7ff";
  caja.onmouseout = () => caja.style.background = "";
  caja.addEventListener('click', () => {
    infoModulo.textContent = "Has seleccionado el módulo " + (indice + 1) + ": " + caja.textContent;
  });
});

// EVENTOS: preventDefault + confirm() en las descargas
const botonesDescarga = document.querySelectorAll('#documentacion .boton');

botonesDescarga.forEach((boton) => {
  boton.addEventListener('click', (event) => {
    const acepta = confirm("¿Quieres descargar este documento?");
    if (!acepta) {
      event.preventDefault(); // cancela la descarga
    }
  });
});

// EVENTOS: cerrar el modal con onclick
document.getElementById('modalAceptar').onclick = () => {
  document.getElementById('modal').style.display = 'none';
};

// EVENTOS: manejador semántico (onclick en el HTML) + print()
function imprimir() {
  print();
}

// EVENTOS: onload + setTimeout para la ventana de bienvenida
window.onload = () => {
  const bienvenida = document.getElementById('bienvenida');

// A los 2 segundos se abre
setTimeout(() => {
  bienvenida.style.display = 'flex';

  // Y a los 4 segundos de estar abierta se cierra
  setTimeout(() => {
    bienvenida.style.display = 'none';
  }, 4000);
}, 2000);
};