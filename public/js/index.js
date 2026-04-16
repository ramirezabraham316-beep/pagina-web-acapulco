document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    const form = document.getElementById('formReporte');
    const btn = document.getElementById('btnSubmit');

    form.addEventListener('input', () => {
        const isValid = form.checkValidity();
        const wa = document.getElementById('whatsapp').value;
        if (isValid && wa.length === 10) {
            btn.disabled = false;
            btn.classList.add('btn-submit-active');
        } else {
            btn.disabled = true;
            btn.classList.remove('btn-submit-active');
        }
    });

    const status = new URLSearchParams(window.location.search).get('status');
    if (status === 'success') {
        Swal.fire('¡Enviado!', 'Reporte guardado con éxito.', 'success')
            .then(() => window.history.replaceState({}, '', '/'));
    }
});