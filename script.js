document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------------------------------------
    // 1. MAIN TITLE REVEAL EFFECT
    // ------------------------------------------------------------------
    const mainTitle = document.querySelector('.main-title');
    
    // Remove the 'hidden' class after a short delay to trigger the CSS transition
    setTimeout(() => {
        mainTitle.classList.remove('hidden');
    }, 500); // 0.5 second delay

    // ------------------------------------------------------------------
    // 2. FALLING HEARTS ANIMATION
    // ------------------------------------------------------------------
    const heartContainer = document.getElementById('heart-container');
    const heartSymbols = ['♥', '❤️', '❀', '✨']; // Different symbols for variety

    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart-particle');
        
        // Randomly select a symbol
        heart.innerHTML = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        // Randomize starting position (left/right)
        heart.style.left = Math.random() * 100 + 'vw';
        
        // Randomize animation duration (slower = more graceful)
        heart.style.animationDuration = Math.random() * 5 + 7 + 's';
        
        // Randomize size
        heart.style.fontSize = Math.random() * 0.8 + 0.6 + 'rem';
        
        // Randomize delay so they don't all start at once
        heart.style.animationDelay = Math.random() * 5 + 's';

        heartContainer.appendChild(heart);
        
        // Remove the heart after it falls off the screen
        setTimeout(() => {
            heart.remove();
        }, parseFloat(heart.style.animationDuration) * 1000);
    }

    // Create a new heart particle every 500 milliseconds (0.5 seconds)
    setInterval(createHeart, 500); 

    // Create a batch of hearts immediately for a full start
    for (let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 100); 
    }

    // ------------------------------------------------------------------
    // 3. AUTOPLAY MUSIC (Requires user interaction to work on most browsers)
    // ------------------------------------------------------------------
    const bgMusic = document.getElementById('bgMusic');
    
    // Since browsers block autoplay, we try to play it after the user scrolls or clicks once
    document.body.addEventListener('click', attemptPlayMusic);
    document.body.addEventListener('scroll', attemptPlayMusic);

    function attemptPlayMusic() {
        if (bgMusic) {
            bgMusic.play().catch(error => {
                // If the promise rejects, it means autoplay was denied. 
                console.log("Music autoplay blocked, user needs to manually enable.");
            });
            // Remove the listeners once we try to play to avoid repetitive attempts
            document.body.removeEventListener('click', attemptPlayMusic);
            document.body.removeEventListener('scroll', attemptPlayMusic);
        }
    }
});