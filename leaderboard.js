document.addEventListener('DOMContentLoaded', () => {
    // Get the elements for user info and the leaderboard list
    const userPointsEl = document.getElementById('user-points');
    const userNameEl = document.getElementById('user-name');
    const leaderboardList = document.getElementById('leaderboard-list');

    // Get current user and points from localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || { name: 'Harika' };
    const userPoints = parseInt(localStorage.getItem('points') || 0);

    // Update the header with the current user's info
    userNameEl.textContent = currentUser.name;
    userPointsEl.textContent = `Points: ${userPoints}`;

    // --- Demo Leaderboard Data ---
    const demoUsers = [
        { name: "Harika", points: userPoints },
        { name: "John", points: 450 },
        { name: "Emily", points: 800 },
        { name: "Michael", points: 620 },
        { name: "Sophia", points: 950 },
        { name: "Daniel", points: 710 },
    ];
    
    // Sort the users by points in descending order
    demoUsers.sort((a, b) => b.points - a.points);

    // --- Helper function to get achievement emoji ---
    function getAchievementEmoji(rank) {
        if (rank === 1) return '🥇';
        if (rank === 2) return '🥈';
        if (rank === 3) return '🥉';
        return '🏅';
    }

    // --- Function to Render the Leaderboard ---
    function renderLeaderboard() {
        leaderboardList.innerHTML = ''; // Clear the list before rendering
        demoUsers.forEach((user, index) => {
            const rank = index + 1;
            const emoji = getAchievementEmoji(rank);
            
            const listItem = document.createElement('li');
            listItem.classList.add('leaderboard-item');
            
            // Highlight the current user
            if (user.name === currentUser.name) {
                listItem.classList.add('current-user');
            }
            
            listItem.innerHTML = `
                <span class="rank-emoji">${emoji}</span>
                <span class="rank-number">${rank}.</span>
                <span class="name">${user.name}</span>
                <span class="points">${user.points} points</span>
            `;
            leaderboardList.appendChild(listItem);
        });
    }
    
    // Call the function to display the leaderboard on page load
    renderLeaderboard();
});