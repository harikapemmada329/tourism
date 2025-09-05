document.addEventListener('DOMContentLoaded', () => {
    // Get the elements for user info and the rewards list
    const userPointsEl = document.getElementById('user-points');
    const userNameEl = document.getElementById('user-name');
    const rewardsList = document.getElementById('rewards-list');

    // Get current user and points from localStorage
    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || { name: 'Harika' };
    const userPoints = parseInt(localStorage.getItem('points') || 0);

    // Update the header with the current user's info
    userNameEl.textContent = currentUser.name;
    userPointsEl.textContent = `Points: ${userPoints}`;

    // --- Reward Definitions ---
    // Define a list of rewards with a point threshold
    const rewards = [
        { points: 200, name: "Free City Tour", description: "Get a free city tour in your next destination.", icon: "🚶‍♀️" },
        { points: 500, name: "10% Hotel Discount", description: "Receive a 10% discount on any hotel booking.", icon: "🏨" },
        { points: 800, name: "Free Flight Upgrade", description: "Enjoy a free upgrade to economy plus on your next flight.", icon: "✈️" },
        { points: 1200, name: "VIP Lounge Access", description: "Access airport VIP lounges for free.", icon: "🥂" }
    ];

    // --- Function to Render Rewards ---
    function renderRewards() {
        rewardsList.innerHTML = '';
        
        rewards.forEach(reward => {
            const rewardCard = document.createElement('div');
            rewardCard.classList.add('reward-card');

            if (userPoints >= reward.points) {
                // User has earned this reward
                rewardCard.classList.add('unlocked');
                rewardCard.innerHTML = `
                    <div class="reward-icon">${reward.icon}</div>
                    <div class="reward-details">
                        <h3 class="reward-name">${reward.name}</h3>
                        <p class="reward-desc">${reward.description}</p>
                    </div>
                `;
            } else {
                // Reward is locked
                rewardCard.classList.add('locked');
                rewardCard.innerHTML = `
                    <div class="reward-icon">🔒</div>
                    <div class="reward-details">
                        <h3 class="reward-name">Locked: ${reward.name}</h3>
                        <p class="reward-desc">Earn ${reward.points - userPoints} more points to unlock this reward.</p>
                    </div>
                `;
            }
            rewardsList.appendChild(rewardCard);
        });
    }

    // Call the function to display the rewards on page load
    renderRewards();
});
    