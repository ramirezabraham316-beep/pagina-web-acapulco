document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Iconos Lucide
    lucide.createIcons();

    const form = document.getElementById('formReporte');
    const btn = document.getElementById('btnSubmit');

    // Validación en tiempo real para activar el botón
    form.addEventListener('input', () => {
        const isValid = form.checkValidity();
        const wa = document.getElementById('whatsapp').value;
        const cp = document.getElementById('cp').value;

        if (isValid && wa.length === 10 && cp.length === 5) {
            btn.disabled = false;
            btn.classList.add('btn-submit-active');
        } else {
            btn.disabled = true;
            btn.classList.remove('btn-submit-active');
        }
    });

    // Detectar alertas desde la URL (Supabase status)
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