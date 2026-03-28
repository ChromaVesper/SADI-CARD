document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const fadeObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Stop observing once visible
            }
        });
    }, observerOptions);
    
    fadeElements.forEach(el => {
        fadeObserver.observe(el);
    });

    // 2. Floating Petals Animation
    const petalsContainer = document.getElementById('petals-container');
    const colors = ['#f48fb1', '#ffab91', '#ce93d8', '#ffcc80']; // Pink, peach, purple, orange
    const maxPetals = 20;
    
    function createPetal() {
        if (document.querySelectorAll('.petal').length >= maxPetals) return;
        
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Randomize properties
        const size = Math.random() * 15 + 10; // 10px to 25px
        const leftPos = Math.random() * 100; // 0% to 100vw
        const duration = Math.random() * 10 + 10; // 10s to 20s
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${leftPos}vw`;
        petal.style.background = color;
        petal.style.animationDuration = `${duration}s`;
        petal.style.boxShadow = `inset 2px 2px 5px rgba(0,0,0,0.1)`;
        
        petalsContainer.appendChild(petal);
        
        // Remove petal after animation completes
        setTimeout(() => {
            petal.remove();
        }, duration * 1000);
    }
    
    // Create initial batch
    for (let i = 0; i < 5; i++) {
        setTimeout(createPetal, i * 1500);
    }
    
    // Continue generating
    setInterval(createPetal, 2000);

    // 3. Audio Player Logic
    const musicBtn = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');
    let isPlaying = false;
    let interactionProcessed = false;

    // Play music automatically on user's first interaction
    const playMusicOnInteraction = () => {
        if (!interactionProcessed && !isPlaying) {
            bgMusic.play().then(() => {
                isPlaying = true;
                interactionProcessed = true;
                musicBtn.classList.remove('paused');
                musicBtn.classList.add('playing');
            }).catch(e => {
                console.log("Auto-play prevented. User must click the button to play.");
                interactionProcessed = true; // Prevent spamming play function
            });
            // Remove listeners once we tried playing
            document.removeEventListener('click', playMusicOnInteraction);
            document.removeEventListener('scroll', playMusicOnInteraction);
            document.removeEventListener('touchstart', playMusicOnInteraction);
        }
    };

    document.addEventListener('click', playMusicOnInteraction);
    document.addEventListener('scroll', playMusicOnInteraction);
    document.addEventListener('touchstart', playMusicOnInteraction);

    // Manual toggle on button click
    musicBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Don't trigger the document 'click' listener again
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.classList.remove('playing');
            musicBtn.classList.add('paused');
        } else {
            bgMusic.play();
            musicBtn.classList.remove('paused');
            musicBtn.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });
});
