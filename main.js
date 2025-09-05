document.addEventListener('DOMContentLoaded', () => {
    const exploreBtn = document.getElementById('exploreBtn');
    const dashboardBtn = document.getElementById('dashboardBtn');

    if (exploreBtn) {
        exploreBtn.addEventListener('click', () => {
            // Change 'destinations.html' to the actual filename for your destinations page
            window.location.href = 'destinations.html'; 
        });
    }

    if (dashboardBtn) {
        dashboardBtn.addEventListener('click', () => {
            // Change 'dashboard.html' to the actual filename for your dashboard page
            window.location.href = 'dashboard.html'; 
        });
    }
});