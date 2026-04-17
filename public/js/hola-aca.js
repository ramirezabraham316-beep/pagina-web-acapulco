let currentStep = 1;
const totalSteps = 4;
let dataReporte = {
    cp: '',
    colonia: '',
    problema: '',
    whatsapp: '',
    seccion: '',
    nombre: '',
    rubro: 'Radar-Ciudadano' // Rubro solicitado
};

document.addEventListener('DOMContentLoaded', () => {
    console.log("Radar Ciudadano cargado correctamente");
    lucide.createIcons();
    initRadar();
});

function initRadar() {
    const inputCp = document.getElementById('input-cp');
    const btnStep1 = document.getElementById('btn-step-1');
    const radarForm = document.getElementById('radarForm');

    if (!inputCp || !btnStep1) return;

    // --- VALIDACIÓN DE CP ---
    const validarCP = () => {
        // Quitamos espacios y caracteres no numéricos
        let value = inputCp.value.replace(/\D/g, '').trim();
        inputCp.value = value; // Forzamos que solo haya números

        if (value.length === 5) {
            console.log("CP válido detectado:", value);
            btnStep1.disabled = false;
            // Cambiamos colores a activo (Cyan/Navy)
            btnStep1.classList.remove('bg-gray-200', 'text-gray-400');
            btnStep1.classList.add('bg-aca-navy', 'text-white', 'hover:bg-slate-800', 'cursor-pointer');
        } else {
            btnStep1.disabled = true;
            btnStep1.classList.add('bg-gray-200', 'text-gray-400');
            btnStep1.classList.remove('bg-aca-navy', 'text-white', 'hover:bg-slate-800', 'cursor-pointer');
        }
    };

    // Escuchamos varios eventos para asegurar que funcione siempre
    inputCp.addEventListener('input', validarCP);
    inputCp.addEventListener('keyup', validarCP);
    inputCp.addEventListener('paste', () => setTimeout(validarCP, 100));

    // --- IR AL PASO 2 ---
    btnStep1.addEventListener('click', (e) => {
        e.preventDefault();
        dataReporte.cp = inputCp.value;
        cargarColonias();
        nextStep(2);
    });

    // --- PASO 3: Selección de Categoría ---
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            dataReporte.problema = this.getAttribute('data-val');
            nextStep(4);
        });
    });
    // --- PASO 4: Envío Final (Versión corregida para recarga limpia) ---
    if (radarForm) {
        radarForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const getVal = (name) => {
                const el = radarForm.querySelector(`[name="${name}"]`);
                return el ? el.value : '';
            };

            dataReporte.whatsapp = getVal("whatsapp");
            dataReporte.seccion = getVal("seccion");
            dataReporte.nombre = getVal("nombre");

            try {
                const response = await fetch('/enviar-reporte-radar', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(dataReporte)
                });

                const result = await response.json();
                
                if (result.success) {
                    Swal.fire({
                        title: '¡Reporte Recibido!',
                        text: 'Tu información se ha guardado correctamente.',
                        icon: 'success',
                        confirmButtonColor: '#00B8D4'
                    }).then(() => {
                        // 1. Mandar scroll hasta arriba de inmediato
                        window.scrollTo({ top: 0, behavior: 'smooth' });

                        // 2. Limpiar el formulario visualmente antes de recargar
                        radarForm.reset();

                        // 3. RECARGA LIMPIA: En lugar de reload(), usamos la URL directa
                        // Esto evita que el navegador intente restaurar datos viejos
                        setTimeout(() => {
                            window.location.href = window.location.pathname; 
                        }, 800);
                    });
                } else {
                    Swal.fire('Error', 'Hubo un problema al guardar.', 'error');
                }
            } catch (error) {
                Swal.fire('Error', 'No se pudo conectar con el servidor.', 'error');
            }
        });
    }
 
    // Dentro de tu función initRadar o al inicio del archivo
const whatsappInput = document.querySelector('input[name="whatsapp"]');

if (whatsappInput) {
    whatsappInput.addEventListener('input', (e) => {
        // Solo permite números y máximo 10 caracteres
        let val = e.target.value.replace(/\D/g, '');
        if (val.length > 10) val = val.slice(0, 10);
        e.target.value = val;
    });
}
}

function nextStep(step) {
    document.querySelectorAll('.step-content').forEach(s => s.classList.add('step-hidden'));
    const target = document.getElementById(`step-${step}`);
    if (target) target.classList.remove('step-hidden');
    
    document.getElementById('step-number').innerText = step;
    document.getElementById('progress-bar').style.width = `${(step / totalSteps) * 100}%`;
    currentStep = step;

    // Solo hacemos scroll si no estamos volviendo al paso 1 (para que no choque con el éxito)
    if (step > 1) {
        const formularioSection = document.getElementById('radar-ciudadano');
        if (formularioSection) {
            formularioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}
function cargarColonias() {
    const list = document.getElementById('colonia-list');
    list.innerHTML = "";
    
    // Lista de ejemplo (puedes traerla de tu base de datos después)
    const colonias = ["Centro", "Progreso", "Renacimiento", "Zapata", "La Mira", "Garita", "Costa Azul"];
    
    colonias.forEach(col => {
        const btn = document.createElement('button');
        btn.type = "button";
        btn.className = "w-full text-left p-4 border-2 border-gray-100 rounded-xl hover:border-aca-cyan hover:bg-cyan-50 transition-all font-medium text-aca-navy flex justify-between items-center group";
        btn.innerHTML = `<span>${col}</span> <i data-lucide="chevron-right" class="w-4 h-4 text-gray-300 group-hover:text-aca-cyan"></i>`;
        btn.onclick = () => {
            dataReporte.colonia = col;
            nextStep(3);
        };
        list.appendChild(btn);
    });
    lucide.createIcons();
}

function prevStep(step) { nextStep(step); }