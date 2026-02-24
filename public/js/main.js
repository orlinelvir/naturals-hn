// Esperamos a que todo el HTML (DOM) esté completamente cargado antes de ejecutar el código
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Seleccionamos el formulario usando su ID
    const formulario = document.getElementById('citaForm');

    // 2. Escuchamos el evento 'submit' (cuando el usuario hace clic en el botón de enviar)
    formulario.addEventListener('submit', (evento) => {
        
        // Evitamos que la página se recargue automáticamente (comportamiento por defecto)
        evento.preventDefault();

        // 3. Capturamos los valores que el usuario escribió o seleccionó
        const nombre = document.getElementById('nombre').value;
        const modalidad = document.getElementById('modalidad').value;
        const servicio = document.getElementById('servicio').value;

        // --- MANIPULACIÓN DEL DOM (Requisito del sílabo) ---

        // 4. Verificamos si ya existe un mensaje anterior y lo borramos (para no amontonar mensajes)
        const mensajeAnterior = document.getElementById('mensaje-exito');
        if (mensajeAnterior) {
            mensajeAnterior.remove();
        }

        // 5. Creamos un nuevo elemento <div> para mostrar el mensaje de éxito
        const mensajeDiv = document.createElement('div');
        mensajeDiv.id = 'mensaje-exito'; // Le asignamos un ID
        
        // Le damos un poco de estilo directamente desde JS
        mensajeDiv.style.backgroundColor = '#e8f5e9'; // Verde claro de Naturals HN
        mensajeDiv.style.color = '#006828'; // Verde oscuro
        mensajeDiv.style.padding = '15px';
        mensajeDiv.style.marginTop = '15px';
        mensajeDiv.style.borderRadius = '5px';
        mensajeDiv.style.textAlign = 'center';
        mensajeDiv.style.fontWeight = 'bold';
        
        // 6. Insertamos el texto dinámico usando los datos capturados
        // Cambiamos el texto de los 'values' a algo más legible para el usuario
        let textoModalidad = modalidad === 'clinica' ? 'en la tienda' : 'a domicilio';
        
        mensajeDiv.textContent = `¡Gracias, ${nombre}! Hemos recibido tu solicitud para tu sesión ${textoModalidad}. Nos contactaremos pronto para confirmar la fecha y hora.`;

        // 7. Agregamos el nuevo <div> al final del formulario
        formulario.appendChild(mensajeDiv);

        // 8. Limpiamos los campos del formulario para que quede vacío
        formulario.reset();

        // 9. (Opcional) Hacemos que el mensaje desaparezca solo después de 5 segundos
        setTimeout(() => {
            mensajeDiv.remove();
        }, 5000);
    });
});