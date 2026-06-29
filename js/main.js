document.addEventListener('DOMContentLoaded', function() {
    
    const btnSolicitud = document.getElementById('btnSolicitud');
    const modal = document.getElementById('modalFormulario');
    const cerrarModal = document.querySelector('.cerrar-modal');
    const form = document.getElementById('formEmpleo');
    
    btnSolicitud.addEventListener('click', function() {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Evitar scroll
    });
    
    cerrarModal.addEventListener('click', function() {
        cerrarModalFunc();
    });
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            cerrarModalFunc();
        }
    });
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'block') {
            cerrarModalFunc();
        }
    });
    
    function cerrarModalFunc() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        form.reset(); // Limpiar formulario
        // Ocultar mensaje de confirmación si existe
        const mensaje = document.querySelector('.mensaje-confirmacion');
        if (mensaje) mensaje.style.display = 'none';
    }
    
    const edadInput = document.getElementById('edad');
    edadInput.addEventListener('input', function() {
        const edad = parseInt(this.value);
        if (edad < 18 && edad > 0) {
            this.setCustomValidity('Debes ser mayor de 18 años');
        } else {
            this.setCustomValidity('');
        }
    });
    
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const edad = parseInt(document.getElementById('edad').value);
        if (edad < 18) {
            alert('❌ Debes ser mayor de 18 años para postular.');
            return;
        }
        
        const datos = {
            nombre: document.getElementById('nombre').value.trim(),
            carnet: document.getElementById('carnet').value.trim(),
            celular: document.getElementById('celular').value.trim(),
            edad: edad,
            puesto: document.getElementById('puesto').value,
            experiencia: document.getElementById('experiencia').value.trim(),
            fecha: new Date().toLocaleString('es-BO')
        };
        
        if (!datos.nombre || !datos.carnet || !datos.celular || !datos.puesto || !datos.experiencia) {
            alert('⚠️ Por favor, completa todos los campos.');
            return;
        }
        
        guardarSolicitud(datos);
        
        mostrarExito();
    });
    
    function guardarSolicitud(datos) {
       
        let solicitudes = [];
        const stored = localStorage.getItem('solicitudes_empleo');
        
        if (stored) {
            try {
                solicitudes = JSON.parse(stored);
            } catch (e) {
                solicitudes = [];
            }
        }
        solicitudes.push(datos);
        
        localStorage.setItem('solicitudes_empleo', JSON.stringify(solicitudes));
        
        guardarComoTXT(datos);
    }
    
    function guardarComoTXT(datos) {
        const contenido = `
========================================
    SOLICITUD DE EMPLEO
    COOP. MINERA ROSARIO
========================================

Fecha: ${datos.fecha}
--------------------------------------------------
NOMBRE COMPLETO: ${datos.nombre}
CARNET: ${datos.carnet}
CELULAR: ${datos.celular}
EDAD: ${datos.edad} años
PUESTO: ${datos.puesto}
--------------------------------------------------
EXPERIENCIA:
${datos.experiencia}
--------------------------------------------------
        
        `;
        
        const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `solicitud_${datos.nombre.replace(/\s/g, '_')}_${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    function mostrarExito() {
      
        let mensaje = document.querySelector('.mensaje-confirmacion');
        if (!mensaje) {
            mensaje = document.createElement('div');
            mensaje.className = 'mensaje-confirmacion';
            mensaje.innerHTML = `
                ✅ ¡Solicitud enviada con éxito!<br>
                <small>Se ha descargado un archivo con tus datos.</small>
            `;
            form.appendChild(mensaje);
        }
        
        mensaje.style.display = 'block';
        
        setTimeout(() => {
            mensaje.style.display = 'none';
            cerrarModalFunc();
        }, 5000);
    }
});

function exportarTodasLasSolicitudes() {
    const stored = localStorage.getItem('solicitudes_empleo');
    if (!stored) {
        alert('No hay solicitudes guardadas.');
        return;
    }
    
    try {
        const solicitudes = JSON.parse(stored);
        let contenido = `
========================================
    REGISTRO DE SOLICITUDES DE EMPLEO
    COOP. MINERA ROSARIO
========================================
Total: ${solicitudes.length} solicitudes
========================================

`;
        
        solicitudes.forEach((datos, index) => {
            contenido += `
[${index + 1}] SOLICITUD
--------------------------------------------------
Fecha: ${datos.fecha}
Nombre: ${datos.nombre}
Carnet: ${datos.carnet}
Celular: ${datos.celular}
Edad: ${datos.edad} años
Puesto: ${datos.puesto}
Experiencia:
${datos.experiencia}
--------------------------------------------------
\n`;
        });
        
        const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `todas_solicitudes_${Date.now()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
    } catch (e) {
        alert('Error al exportar las solicitudes.');
    }
}
console.log('📋 Para exportar todas las solicitudes usa: exportarTodasLasSolicitudes()');