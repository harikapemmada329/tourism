document.addEventListener('DOMContentLoaded', () => {
    // --- Sample Data ---
    const challenges = [
        { id: 1, name: "Historic Explorer", description: "Visit 3 historical monuments.", points: 50, completed: false },
        { id: 2, name: "Foodie Quest", description: "Try 2 local specialty dishes.", points: 30, completed: false },
        { id: 3, name: "Urban Adventurer", description: "Walk through 5 different city neighborhoods.", points: 40, completed: false },
        { id: 4, name: "Hotel Bill Challenge", description: "Share your hotel bill details and a review.", points: 75, completed: false },
    ];

    const challengesContainer = document.querySelector('.challenges-container');
    const userPointsEl = document.getElementById('user-points');
    const userNameEl = document.getElementById('user-name');
    const modal = document.getElementById('proof-modal');
    const closeModalBtn = document.querySelector('.close-btn');
    const challengeNameEl = document.getElementById('challenge-name');
    const shareLocationBtn = document.getElementById('share-location-btn');
    const proofLocationInput = document.getElementById('proof-location');
    const proofForm = document.getElementById('proof-form');
    
    // NEW: Get the new input fields
    const hotelNameGroup = document.getElementById('hotel-name-group');
    const hotelLocationGroup = document.getElementById('hotel-location-group');
    const userReviewGroup = document.getElementById('user-review-group');

    let currentChallengeId = null;

    // --- User Session & Points Logic ---
    let currentUser = JSON.parse(localStorage.getItem('currentUser'));
    let userPoints = parseInt(localStorage.getItem('points') || 0);

    if (currentUser) {
        userNameEl.textContent = currentUser.name;
    } else {
        userNameEl.textContent = "Guest";
    }
    
    userPointsEl.textContent = `Points: ${userPoints}`;

    // --- Function to Render Challenges ---
    function renderChallenges() {
        challengesContainer.innerHTML = '';
        challenges.forEach(challenge => {
            const challengeCard = document.createElement('div');
            challengeCard.classList.add('challenge-card');
            if (challenge.completed) {
                challengeCard.classList.add('completed');
            }

            challengeCard.innerHTML = `
                <h3>${challenge.name}</h3>
                <p>${challenge.description}</p>
                <div class="points-badge">
                    <span>+${challenge.points} Points</span>
                </div>
                <button class="complete-btn" data-id="${challenge.id}" ${challenge.completed ? 'disabled' : ''}>
                    ${challenge.completed ? 'Completed' : 'Complete'}
                </button>
            `;
            challengesContainer.appendChild(challengeCard);
        });
        attachEventListeners();
    }

    // --- Modal Logic ---
    function openModal(challengeId, challengeName) {
        currentChallengeId = challengeId;
        challengeNameEl.textContent = challengeName;

        // NEW: Show or hide fields based on the challenge name
        if (challengeName === "Hotel Bill Challenge") {
            hotelNameGroup.style.display = "block";
            hotelLocationGroup.style.display = "block";
            userReviewGroup.style.display = "block";
        } else {
            hotelNameGroup.style.display = "none";
            hotelLocationGroup.style.display = "none";
            userReviewGroup.style.display = "none";
        }

        modal.style.display = "block";
    }

    closeModalBtn.onclick = function() {
        modal.style.display = "none";
        proofForm.reset();
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
            proofForm.reset();
        }
    }

    // --- Proof Submission Logic ---
    shareLocationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                proofLocationInput.value = `${lat.toFixed(4)}, ${lon.toFixed(4)}`;
            }, () => {
                alert("Location permission denied. Please enable it in your browser settings.");
            });
        } else {
            alert("Geolocation is not supported by your browser.");
        }
    });

    proofForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const file = document.getElementById('proof-file').files[0];
        const location = document.getElementById('proof-location').value;
        const challenge = challenges.find(c => c.id === currentChallengeId);
        
        // NEW: Get hotel challenge data
        const hotelName = document.getElementById('hotel-name').value;
        const hotelLocation = document.getElementById('hotel-location').value;
        const userReview = document.getElementById('user-review').value;

        if (!file && !location) {
            alert("Please submit a photo or your location.");
            return;
        }

        const proofRecord = {
            user: {
                name: currentUser.name,
                email: currentUser.email
            },
            challenge: {
                id: challenge.id,
                name: challenge.name,
                points: challenge.points
            },
            proof: {
                type: file ? 'photo' : 'location',
                data: file ? file.name : location
            },
            // NEW: Add hotel challenge data if applicable
            hotelData: challenge.name === "Hotel Bill Challenge" ? {
                name: hotelName,
                location: hotelLocation,
                review: userReview
            } : null,
            timestamp: new Date().toISOString()
        };

        console.log("Proof submitted:", proofRecord);
        
        if (challenge && !challenge.completed) {
            challenge.completed = true;
            userPoints += challenge.points;
            localStorage.setItem('points', userPoints);
            userPointsEl.textContent = `Points: ${userPoints}`;
            alert(`Congratulations! You earned ${challenge.points} points for completing "${challenge.name}".`);
            modal.style.display = "none";
            proofForm.reset();
            renderChallenges();
        }
    });

    // --- Attach Event Listeners to Buttons ---
    function attachEventListeners() {
        document.querySelectorAll('.complete-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const challengeId = parseInt(e.target.dataset.id);
                const challenge = challenges.find(c => c.id === challengeId);
                if (challenge && !challenge.completed) {
                    openModal(challenge.id, challenge.name);
                }
            });
        });
    }

    // Initial render of challenges when the page loads
    renderChallenges();
});