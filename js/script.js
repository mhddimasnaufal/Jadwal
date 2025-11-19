// Live Clock
function updateClock() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    };
    
    const dateString = now.toLocaleDateString('id-ID', options);
    const timeString = now.toLocaleTimeString('id-ID', { hour12: false });
    
    document.getElementById('live-clock').textContent = `${dateString} - ${timeString}`;
    
    // Update current activity indicator
    updateCurrentActivity(now);
}

function updateCurrentActivity(now) {
    const currentTime = now.getHours() * 60 + now.getMinutes();
    const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    
    document.querySelectorAll('.current-time-indicator').forEach(indicator => {
        indicator.style.display = 'none';
    });
    
    document.querySelectorAll('.schedule-item').forEach(item => {
        const day = item.closest('.day-card').dataset.day;
        const timeRange = item.querySelector('.time').textContent;
        
        if (day === currentDay && isCurrentTime(timeRange, currentTime)) {
            item.classList.add('pulse-glow');
            const indicator = item.querySelector('.current-time-indicator');
            if (indicator) {
                indicator.style.display = 'block';
            }
        } else {
            item.classList.remove('pulse-glow');
        }
    });
}

function isCurrentTime(timeRange, currentTime) {
    const [start, end] = timeRange.split(' - ');
    const startTime = convertToMinutes(start);
    const endTime = convertToMinutes(end);
    
    return currentTime >= startTime && currentTime <= endTime;
}

function convertToMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes;
}

// Initialize clock
setInterval(updateClock, 1000);
updateClock();

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.day-card');
    
    elements.forEach((element, index) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.animationDelay = `${index * 0.1}s`;
            element.classList.add('slide-in-left');
        }
    });
}

window.addEventListener('scroll', animateOnScroll);
animateOnScroll();

// Theme toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Initialize theme
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
}