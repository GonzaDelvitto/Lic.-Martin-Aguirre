/**
 * Formularios de contacto — sin agenda de calendario.
 *
 * - "Solicitar turno": el visitante completa nombre, modalidad preferida,
 *   día/horario preferido y motivo. Al enviar, se arma un mensaje y se abre
 *   WhatsApp para que el psicólogo confirme la disponibilidad real.
 * - "Cancelar / reprogramar": mismo mecanismo, con los datos del turno a cambiar.
 */

let CONTACTO = null;

document.addEventListener("DOMContentLoaded", () => {
  fetch("data/content.json")
    .then((r) => r.json())
    .then((data) => {
      CONTACTO = data.contacto;
      iniciarFormularios();
    })
    .catch((err) => console.error("No se pudo cargar content.json para los formularios:", err));
});

function abrirWhatsapp(texto) {
  const url = `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener");
}

/* -------------------------------------------------------------
   Formulario: solicitar turno
------------------------------------------------------------- */
function enviarSolicitudTurno(e) {
  e.preventDefault();
  const nombre = document.getElementById("turno-nombre").value.trim();
  const modalidad = document.getElementById("turno-modalidad").value;
  const preferencia = document.getElementById("turno-preferencia").value.trim();
  const motivo = document.getElementById("turno-motivo").value.trim();
  if (!nombre || !preferencia) return;

  let texto = `Hola, quiero coordinar un turno. Mi nombre es ${nombre}. Modalidad preferida: ${modalidad}. Día/horario que me quedaría cómodo: ${preferencia}.`;
  if (motivo) texto += ` Motivo de consulta: ${motivo}.`;

  abrirWhatsapp(texto);
  mostrarConfirmacion("turno-confirmacion");
  document.getElementById("form-turno").reset();
}

/* -------------------------------------------------------------
   Formulario: cancelar / reprogramar
------------------------------------------------------------- */
function enviarCancelacion(e) {
  e.preventDefault();
  const nombre = document.getElementById("cancelar-nombre").value.trim();
  const fecha = document.getElementById("cancelar-fecha").value.trim();
  const hora = document.getElementById("cancelar-hora").value.trim();
  if (!nombre || !fecha || !hora) return;

  const texto = `Hola, necesito cancelar o reprogramar mi turno del ${fecha} a las ${hora} hs. Mi nombre es ${nombre}.`;
  abrirWhatsapp(texto);
  mostrarConfirmacion("cancelar-confirmacion");
  document.getElementById("form-cancelar").reset();
}

/* -------------------------------------------------------------
   Pequeño feedback visual tras enviar
------------------------------------------------------------- */
function mostrarConfirmacion(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("visible");
  setTimeout(() => el.classList.remove("visible"), 5000);
}

function iniciarFormularios() {
  const formTurno = document.getElementById("form-turno");
  if (formTurno) formTurno.addEventListener("submit", enviarSolicitudTurno);

  const formCancelar = document.getElementById("form-cancelar");
  if (formCancelar) formCancelar.addEventListener("submit", enviarCancelacion);
}
