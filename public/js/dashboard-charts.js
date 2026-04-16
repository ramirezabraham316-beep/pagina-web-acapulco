document.addEventListener('DOMContentLoaded', () => {
    const draw = (id, type, label) => {
        const el = document.getElementById(id);
        const stats = JSON.parse(el.dataset.stats);
        new Chart(el, {
            type: type,
            data: {
                labels: Object.keys(stats),
                datasets: [{
                    label: label,
                    data: Object.values(stats),
                    backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#3a815a']
                }]
            }
        });
    };
    draw('chartRubros', 'doughnut', 'Rubros');
    draw('chartColonias', 'bar', 'Reportes');
});