document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Mobile Navbar Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // --- 2. Create Floating Particles in Hero ---
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 20; i++) {
        let particle = document.createElement('div');
        particle.classList.add('particle');
        // Randomize position, size, and animation delay
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        particlesContainer.appendChild(particle);
    }

    // --- 3. Copy IP Functionality ---
    const copyBtn = document.getElementById('copy-ip-btn');
    const tooltip = document.getElementById('copy-tooltip');
    const serverIP = "play.ventozsmp.online";

    copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(serverIP).then(() => {
            // Optional: Play a click sound here
            // let audio = new Audio('click.mp3'); audio.play();
            
            tooltip.style.visibility = 'visible';
            tooltip.style.opacity = '1';
            
            setTimeout(() => {
                tooltip.style.opacity = '0';
                setTimeout(() => tooltip.style.visibility = 'hidden', 300);
            }, 2000);
        }).catch(err => {
            console.error("Failed to copy IP: ", err);
        });
    });

    // --- 4. Minecraft Server API (Live Status & Player Count) ---
    // PLACEHOLDER API CALL TO mcsrvstat.us
    // Ensure you replace or configure based on your actual server response if different
    const statusDot = document.getElementById('status-dot');
    const statusText = document.getElementById('status-text');
    const playerFill = document.getElementById('player-fill');
    const playerNumbers = document.getElementById('player-numbers');

    fetch(`https://api.mcsrvstat.us/3/${serverIP}`)
        .then(response => response.json())
        .then(data => {
            if (data.online) {
                // Server is Online
                statusDot.style.backgroundColor = '#52893C'; // MC Green
                statusText.innerText = "Server is Online!";
                
                const playersOnline = data.players.online;
                const playersMax = data.players.max;
                
                playerNumbers.innerText = `${playersOnline} / ${playersMax} Online`;
                
                // Calculate percentage for progress bar
                let percent = (playersOnline / playersMax) * 100;
                if(percent > 100) percent = 100; // Cap at 100% visually
                playerFill.style.width = percent + '%';
            } else {
                // Server is Offline
                statusDot.style.backgroundColor = '#FF0000'; // Red
                statusText.innerText = "Server is Offline";
                playerNumbers.innerText = "0 / 0 Online";
                playerFill.style.width = '0%';
            }
        })
        .catch(error => {
            console.error("Error fetching server status:", error);
            statusText.innerText = "Error loading status";
        });

    // --- 5. Accordion Logic for Rules ---
    const accordions = document.querySelectorAll('.accordion-header');

    accordions.forEach(acc => {
        acc.addEventListener('click', function() {
            // Close all others (Optional - remove if you want multiple open)
            accordions.forEach(item => {
                if (item !== this) {
                    item.nextElementSibling.style.maxHeight = null;
                }
            });

            // Toggle current
            let content = this.nextElementSibling;
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // --- 6. Lightbox Gallery ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const galleryImages = document.querySelectorAll('.gallery-img');
    const closeLightbox = document.querySelector('.close-lightbox');

    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            lightbox.style.display = "flex";
            lightboxImg.src = img.src;
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.style.display = "none";
        }
    });

    // --- 7. Scroll Reveal Animations (Intersection Observer) ---
    const reveals = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });
});
