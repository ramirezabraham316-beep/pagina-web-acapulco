document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const form = document.getElementById('formReporte');
    const btn = document.getElementById('btnSubmit');
    const inputWa = document.getElementById('whatsapp');
    const inputCp = document.getElementById('cp');
    const inputSec = document.getElementById('seccion');

    // Función para limpiar caracteres no numéricos
    const limpiarNumeros = (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
    };

    // Aplicar limpieza a los 3 campos numéricos
    [inputWa, inputCp, inputSec].forEach(input => {
        if (input) {
            input.addEventListener('input', limpiarNumeros);
        }
    });

    // Validación unificada para activar botón
    const validarFormulario = () => {
        const isValid = form.checkValidity();
        const waOk = inputWa.value.length === 10;
        const cpOk = inputCp.value.length === 5;
        const secOk = inputSec.value.length === 4;

        if (isValid && waOk && cpOk && secOk) {
            btn.disabled = false;
            btn.classList.add('btn-submit-active');
        } else {
            btn.disabled = true;
            btn.classList.remove('btn-submit-active');
        }
    };

    // Escuchar cambios en todo el formulario
    form.addEventListener('input', validarFormulario);

    // Alertas de estatus (SweetAlert)
    const status = new URLSearchParams(window.location.search).get('status');
    if (status === 'success') {
        Swal.fire({
            title: '¡Reporte Recibido!',
            text: 'Benito y su equipo revisarán la información de tu colonia pronto.',
            icon: 'success',
            confirmButtonColor: '#3a815a'
        }).then(() => window.history.replaceState({}, '', '/'));
    }
});