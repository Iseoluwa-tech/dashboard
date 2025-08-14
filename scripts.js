// Chart.js configuration for cash flow chart
document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('cashFlowChart');
    if (ctx) {
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'],
                datasets: [{
                    data: [25000, -15000, 35000, 28000, -12000, 42000, 38000, 45000],
                    backgroundColor: function(context) {
                        const value = context.parsed.y;
                        return value >= 0 ? '#22c55e' : '#ef4444';
                    },
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: '#f3f4f6'
                        },
                        ticks: {
                            callback: function(value) {
                                return '€' + (value/1000) + 'k';
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    // Button click handlers
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.trim();
            console.log(`${action} button clicked`);
            // Add your action handlers here
        });
    });

    // Add card button handler
    const addCardBtn = document.querySelector('.add-card-btn');
    if (addCardBtn) {
        addCardBtn.addEventListener('click', function() {
            console.log('Add card clicked');
            // Add your add card logic here
        });
    }

    // Continue button handler (on transfer page)
    const continueBtn = document.querySelector('.continue-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', function() {
            console.log('Continue transfer clicked');
            // Add your transfer logic here
        });
    }
});