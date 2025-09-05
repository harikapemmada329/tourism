document.addEventListener('DOMContentLoaded', () => {
    // Sample data for local offers
    const offers = [
        { id: 1, name: "15% off at The Local Cafe", description: "Enjoy a discount on your next coffee and pastry.", pointsRequired: 100, partner: "The Local Cafe", imageUrl: "https://images.unsplash.com/photo-1497935586351-b9492a7e78d1", emoji: "☕" },
        { id: 2, name: "Free Guided Walking Tour", description: "A two-hour historical walking tour for one.", pointsRequired: 250, partner: "City Tours Co.", imageUrl: "https://images.unsplash.com/photo-1549488344-933390f7a049", emoji: "🚶" },
        { id: 3, name: "20% off at The Artisan Shop", description: "Discount on all handmade souvenirs and crafts.", pointsRequired: 150, partner: "The Artisan Shop", imageUrl: "https://images.unsplash.com/photo-1579783902672-1c641846ac1d", emoji: "🛍️" },
        { id: 4, name: "Buy One, Get One Pizza", description: "Get a second pizza free with any large pizza order.", pointsRequired: 200, partner: "Pizza Palace", imageUrl: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38", emoji: "🍕" }
    ];

    const offersList = document.getElementById('offers-list');
    const userPointsEl = document.getElementById('user-points');
    
    // Modal elements
    const modal = document.getElementById('offer-modal');
    const modalOfferName = document.getElementById('modal-offer-name');
    const modalOfferMessage = document.getElementById('modal-offer-message');
    const modalOfferCost = document.getElementById('modal-offer-cost');
    const confirmClaimBtn = document.getElementById('confirm-claim-btn');
    const cancelClaimBtn = document.getElementById('cancel-claim-btn');
    const closeModalBtn = document.querySelector('.modal .close-btn');

    let currentUserPoints = parseInt(localStorage.getItem('points') || '0');

    // Function to render all offers
    function renderOffers() {
        offersList.innerHTML = '';
        offers.forEach(offer => {
            const offerCard = document.createElement('div');
            offerCard.classList.add('offer-card');
            
            const canClaim = currentUserPoints >= offer.pointsRequired;
            offerCard.classList.add(canClaim ? 'unlocked' : 'locked');
            
            offerCard.innerHTML = `
                <img src="${offer.imageUrl}" alt="${offer.name}" />
                <div class="offer-details">
                    <h3>${offer.name}</h3>
                    <p>${offer.description}</p>
                    <div class="offer-footer">
                        <span class="offer-emoji">${offer.emoji}</span>
                        <span class="points-cost">${offer.pointsRequired} points</span>
                        <button class="claim-btn" data-id="${offer.id}" ${canClaim ? '' : 'disabled'}>
                            ${canClaim ? 'Claim Offer' : 'Not enough points'}
                        </button>
                    </div>
                </div>
            `;
            offersList.appendChild(offerCard);
        });

        // Add event listeners to the new buttons
        attachEventListeners();
    }

    // Function to handle claiming an offer
    function claimOffer(offerId) {
        const offer = offers.find(o => o.id === offerId);
        if (!offer) return;

        // Update points
        currentUserPoints -= offer.pointsRequired;
        localStorage.setItem('points', currentUserPoints.toString());
        userPointsEl.textContent = `Points: ${currentUserPoints}`;

        // Close modal and re-render offers
        modal.style.display = 'none';
        alert(`You successfully claimed the "${offer.name}" offer! Your points have been updated.`);
        renderOffers();
    }

    // Function to attach click listeners
    function attachEventListeners() {
        document.querySelectorAll('.claim-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const offerId = parseInt(e.target.dataset.id);
                const offer = offers.find(o => o.id === offerId);
                
                if (offer && currentUserPoints >= offer.pointsRequired) {
                    modal.style.display = 'block';
                    modalOfferName.textContent = offer.name;
                    modalOfferMessage.textContent = `Are you sure you want to claim this offer from ${offer.partner}?`;
                    modalOfferCost.textContent = `This will cost you ${offer.pointsRequired} points.`;
                    
                    confirmClaimBtn.onclick = () => claimOffer(offerId);
                    cancelClaimBtn.onclick = () => modal.style.display = 'none';
                }
            });
        });
        
        closeModalBtn.onclick = () => modal.style.display = 'none';
        window.onclick = (event) => {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        };
    }

    // Initial render
    renderOffers();
});