document.addEventListener('DOMContentLoaded', function() {
    const loginPage = document.getElementById('login-page');
    const studentPage = document.getElementById('student-page');
    const adminPage = document.getElementById('admin-page');
    const adminLoginBtn = document.getElementById('admin-login-btn');
    const studentLoginBtn = document.getElementById('student-login-btn');
    const backToLogin = document.getElementById('back-to-login');
    const backToLoginAdmin = document.getElementById('back-to-login-admin');
    const studentForm = document.getElementById('student-form');
    const evaluationTable = document.getElementById('evaluation-table');
    const pieChartCanvas = document.getElementById('pie-chart');

    let chart;

    function showPage(page) {
        loginPage.classList.remove('active');
        studentPage.classList.remove('active');
        adminPage.classList.remove('active');
        page.classList.add('active');
    }

    adminLoginBtn.addEventListener('click', function() {
        const defaultAverages = [4.5, 3.8, 4.2, 3.9, 4.1];
        const defaultLabels = ['Teacher 1', 'Teacher 2', 'Teacher 3', 'Teacher 4', 'Teacher 5'];
        showAdminPage(defaultLabels, defaultAverages);
    });

    studentLoginBtn.addEventListener('click', function() {
        showPage(studentPage);
    });

    backToLogin.addEventListener('click', function() {
        showPage(loginPage);
    });

    backToLoginAdmin.addEventListener('click', function() {
        showPage(loginPage);
    });

    studentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const teacherNames = [];
        const averages = [];
        const rows = evaluationTable.querySelectorAll('tbody tr');
        rows.forEach(row => {
            const name = row.querySelector('.teacher-name').value;
            const evalInputs = row.querySelectorAll('.eval');
            let sum = 0;
            evalInputs.forEach(input => {
                sum += parseFloat(input.value) || 0;
            });
            const avg = sum / 5;
            teacherNames.push(name || 'Teacher');
            averages.push(avg);
        });
        showAdminPage(teacherNames, averages);
    });

    evaluationTable.addEventListener('input', function(e) {
        if (e.target.classList.contains('eval')) {
            const row = e.target.closest('tr');
            const evalInputs = row.querySelectorAll('.eval');
            let sum = 0;
            evalInputs.forEach(input => {
                sum += parseFloat(input.value) || 0;
            });
            const avg = sum / 5;
            row.querySelector('.average').textContent = avg.toFixed(2);
        }
    });

    function showAdminPage(labels, data) {
        showPage(adminPage);
        if (chart) {
            chart.destroy();
        }
        chart = new Chart(pieChartCanvas, {
            type: 'pie',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: [
                        '#FF6384',
                        '#36A2EB',
                        '#FFCE56',
                        '#4BC0C0',
                        '#9966FF',
                        '#FF9F40',
                        '#FF6384'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    title: {
                        display: true,
                        text: 'Teacher Evaluation Averages'
                    }
                }
            }
        });
    }
});
