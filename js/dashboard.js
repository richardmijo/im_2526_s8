/**
 * Módulo 2: Dashboards y Visualización
 */

window.onload = function () {
    initCustomChart();
    initProChart();
};

function initCustomChart() {
    const canvas = document.getElementById('customChart');
    const ctx = canvas.getContext('2d');

    // Datos simulados
    const data = [
        { label: 'Ene', value: 45 },
        { label: 'Feb', value: 70 },
        { label: 'Mar', value: 30 }, // Menor a 50
        { label: 'Abr', value: 90 },
        { label: 'May', value: 55 }
    ];

    const padding = 40;
    const barWidth = 60;
    const gap = 20;
    const maxHeight = canvas.height - padding * 2;

    // Ejes
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    // Dibujar barras
    data.forEach((item, index) => {
        const x = padding + gap + (index * (barWidth + gap));
        // Escalar valor al alto del canvas (simple regla de 3)
        // Asumiendo valor maximo 100 para simplificar
        const barHeight = (item.value / 100) * maxHeight;
        const y = canvas.height - padding - barHeight;

        // LÓGICA DE NEGOCIO (El desafío)
        if (item.value < 50) {
            ctx.fillStyle = '#EF4444'; // Rojo warning
        } else {
            ctx.fillStyle = '#10B981'; // Verde success
        }

        ctx.fillRect(x, y, barWidth, barHeight);

        // Texto
        ctx.fillStyle = '#374151';
        ctx.font = '14px Inter';
        ctx.fillText(item.label, x + 10, canvas.height - padding + 20);
        ctx.fillStyle = '#fff';
        ctx.fillText(item.value, x + 15, y + 20);
    });
}

function initProChart() {
    const ctx = document.getElementById('proChart').getContext('2d');

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
            datasets: [{
                label: 'Ventas 2024',
                data: [12, 19, 3, 5, 2, 3],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.2)',
                    'rgba(54, 162, 235, 0.2)',
                    'rgba(255, 206, 86, 0.2)',
                    'rgba(75, 192, 192, 0.2)',
                    'rgba(153, 102, 255, 0.2)',
                    'rgba(255, 159, 64, 0.2)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                    'rgba(255, 159, 64, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            },
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Ingresos Mensuales (Chart.js Demo)'
                }
            }
        }
    });
}
