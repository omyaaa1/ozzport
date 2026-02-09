// Clock functionality
function updateClock() {
    const now = new Date();
    const options = { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit' };
    const timeString = now.toLocaleTimeString('en-GB', options);
    const clockElement = document.getElementById('clock-time');
    const footerClock = document.getElementById('footer-time');

    if (clockElement) clockElement.textContent = timeString;
    if (footerClock) footerClock.textContent = timeString;
}

setInterval(updateClock, 1000);
updateClock();

// Copy Email Functionality (Robust for file:// and https://)
function copyEmail() {
    const email = 'buteom3@gmail.com';

    // Try modern API first
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email)
            .then(() => alert('Email copied: ' + email))
            .catch(err => {
                console.error('Clipboard API failed', err);
                fallbackCopy(email);
            });
    } else {
        // Fallback for file:// or non-secure contexts
        fallbackCopy(email);
    }
}

function fallbackCopy(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    textArea.style.top = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        const successful = document.execCommand('copy');
        const msg = successful ? 'successful' : 'unsuccessful';
        if (successful) {
            alert('Email copied: ' + text);
        } else {
            prompt("Unable to auto-copy. Please copy manually:", text);
        }
    } catch (err) {
        console.error('Fallback copy failed', err);
        prompt("Unable to auto-copy. Please copy manually:", text);
    }

    document.body.removeChild(textArea);
}
// Cosmos Canvas Effect
const canvas = document.getElementById('cosmos-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];

function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initStars();
}

function initStars() {
    stars = [];
    const starCount = Math.floor((width * height) / 4000); // Density
    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 1.5,
            vx: (Math.random() - 0.5) * 0.2, // Slow movement
            vy: (Math.random() - 0.5) * 0.2,
            alpha: Math.random()
        });
    }
}

function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw stars
    ctx.fillStyle = '#ffffff';

    stars.forEach(star => {
        ctx.globalAlpha = star.alpha;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();

        // Update position
        star.x += star.vx;
        star.y += star.vy;

        // Loop around edges
        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        // Twinkle effect
        if (Math.random() > 0.99) {
            star.alpha = Math.random();
        }
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
}

// Navigation Active State
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

window.addEventListener('resize', resize);
resize();
draw();
// Contribution Graph
const graphContainer = document.getElementById('contribution-graph');
if (graphContainer) {
    const weeks = 52;
    for (let i = 0; i < weeks; i++) {
        const col = document.createElement('div');
        col.style.display = 'grid';
        col.style.gridTemplateRows = 'repeat(7, 1fr)';
        col.style.gap = '3px';

        for (let j = 0; j < 7; j++) {
            const cell = document.createElement('div');
            cell.classList.add('graph-cell');

            // Random contribution level
            const rand = Math.random();
            if (rand > 0.8) cell.classList.add('l4');
            else if (rand > 0.6) cell.classList.add('l3');
            else if (rand > 0.4) cell.classList.add('l2');
            else if (rand > 0.2) cell.classList.add('l1');
            else cell.classList.add('l0');

            col.appendChild(cell);
        }
        graphContainer.appendChild(col);
    }
}

// Card Spotlight Effect
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Fetch Real GitHub Projects
async function fetchGitHubProjects() {
    const grid = document.querySelector('.grid');
    if (!grid) return;

    // Only fetch if we haven't already populated (simple check)
    // For now, let's append real repos or replace placeholders if found
    try {
        const response = await fetch('https://api.github.com/users/omyaaa1/repos?sort=updated&per_page=6');
        if (!response.ok) return; // Silent fail if rate limited

        const repos = await response.json();

        // If we got repos, clear the grid's placeholders (optional, or just append)
        // Let's clear for a "real" feel
        grid.innerHTML = '';

        repos.forEach(repo => {
            const card = document.createElement('article');
            card.className = 'card';

            const date = new Date(repo.updated_at).getFullYear();
            const lang = repo.language || 'Code';

            card.innerHTML = `
                <div class="card-header">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                        <div class="card-title">${repo.name}</div>
                        <div class="text-xs font-mono" style="color: var(--muted);">${date}</div>
                    </div>
                    <div class="card-desc">
                        ${repo.description || 'No description available.'}
                    </div>
                </div>
                <div class="card-footer">
                    <div style="display: flex; gap: 8px;">
                        <span class="tag font-mono text-xs">● ${lang}</span>
                    </div>
                    <div class="text-xs font-mono" style="display: flex; gap: 12px; color: var(--muted);">
                        <span>★ ${repo.stargazers_count}</span>
                        <span>⑂ ${repo.forks_count}</span>
                    </div>
                </div>
                <div style="margin-top: 16px;">
                    <a href="${repo.html_url}" target="_blank" class="btn" style="width: 100%; font-size: 11px;">View Repo</a>
                </div>
            `;

            // Re-apply spotlight effect to new card
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });

            grid.appendChild(card);
        });

    } catch (e) {
        console.log("GitHub fetch failed, keeping static placeholders.");
    }
}

// Call fetch but allow static content to show first
fetchGitHubProjects();

// Typing animation for role
const roles = ["Frontend Developer", "Open Source Enthusiast", "UI/UX Experimenter", "Video Editor"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeSpeed = 100;
const deleteSpeed = 50;
const pauseTime = 2000;
const roleElement = document.querySelector('.profile-role');

function typeRole() {
    if (!roleElement) return;

    const currentRole = roles[roleIndex];
    if (isDeleting) {
        roleElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        roleElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    roleElement.classList.add('typing-cursor');

    let nextSpeed = typeSpeed;

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        nextSpeed = pauseTime;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        nextSpeed = 500;
    } else if (isDeleting) {
        nextSpeed = deleteSpeed;
    }

    setTimeout(typeRole, nextSpeed);
}

// Start typing animation slightly delayed
setTimeout(typeRole, 1000);
// Boot Sequence Animation
async function bootSequence() {
    const bootScreen = document.getElementById('boot-screen');
    const log = document.getElementById('boot-log');
    if (!bootScreen || !log) return;

    const messages = [
        "> CONNECTING TO NEURAL NET...",
        "> LOADING STYLE ENGINES...",
        "> RENDERING STARFIELD...",
        "> INITIALIZING PROFILE DATA...",
        "> ACCESS GRANTED."
    ];

    for (let msg of messages) {
        const div = document.createElement('div');
        div.textContent = msg;
        log.appendChild(div);
        await new Promise(r => setTimeout(r, 200)); // Quick typing delay
    }

    setTimeout(() => {
        bootScreen.style.opacity = '0';
        setTimeout(() => {
            bootScreen.remove();
        }, 500);
    }, 400);
}

// Start Boot Sequence
bootSequence();
