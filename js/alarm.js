class AlarmManager {
    constructor() {
        this.alarms = new Map();
        this.isPlaying = false;
        this.audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAA==');
        this.loadAlarmSettings();
        this.startAlarmChecker();
    }

    loadAlarmSettings() {
        const saved = localStorage.getItem('alarmSettings');
        if (saved) {
            this.alarms = new Map(JSON.parse(saved));
            this.updateAlarmButtons();
        }
    }

    saveAlarmSettings() {
        localStorage.setItem('alarmSettings', JSON.stringify([...this.alarms]));
    }

    toggleAlarm(scheduleId, element) {
        const isActive = this.alarms.get(scheduleId) || false;
        this.alarms.set(scheduleId, !isActive);
        
        element.classList.toggle('active', !isActive);
        element.innerHTML = !isActive ? '🔔' : '🔕';
        this.saveAlarmSettings();
        
        this.showNotification(`Alarm ${!isActive ? 'diaktifkan' : 'dimatikan'} untuk ${this.getActivityName(scheduleId)}`);
    }

    updateAlarmButtons() {
        document.querySelectorAll('.alarm-toggle').forEach(button => {
            const scheduleId = button.dataset.scheduleId;
            const isActive = this.alarms.get(scheduleId) || false;
            button.classList.toggle('active', isActive);
            button.innerHTML = isActive ? '🔔' : '🔕';
        });
    }

    startAlarmChecker() {
        setInterval(() => {
            this.checkAlarms();
        }, 60000); // Check every minute
    }

    checkAlarms() {
        if (this.isPlaying) return;

        const now = new Date();
        const currentTime = now.getHours() * 60 + now.getMinutes();
        const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();

        this.alarms.forEach((isActive, scheduleId) => {
            if (isActive) {
                const [day, timeRange] = scheduleId.split('|');
                if (day === currentDay && this.isTimeForAlarm(timeRange, currentTime)) {
                    this.triggerAlarm(scheduleId);
                }
            }
        });
    }

    isTimeForAlarm(timeRange, currentTime) {
        const [start] = timeRange.split(' - ');
        const alarmTime = this.convertToMinutes(start) - 5; // 5 minutes before
        return currentTime === alarmTime;
    }

    convertToMinutes(timeStr) {
        const [hours, minutes] = timeStr.split(':').map(Number);
        return hours * 60 + minutes;
    }

    async triggerAlarm(scheduleId) {
        if (this.isPlaying) return;
        
        this.isPlaying = true;
        this.showAlarmNotification(scheduleId);
        await this.playAlarmSound();
        this.isPlaying = false;
    }

    showAlarmNotification(scheduleId) {
        const activityName = this.getActivityName(scheduleId);
        
        // Browser notification
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('⏰ Alarm Jadwal Kuliah', {
                body: `Waktunya untuk: ${activityName}`,
                icon: '/favicon.ico',
                requireInteraction: true
            });
        }

        // Visual alert
        this.createVisualAlert(activityName);
    }

    createVisualAlert(activityName) {
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alarm-alert';
        alertDiv.innerHTML = `
            <div class="alarm-content">
                <div class="alarm-icon">⏰</div>
                <div class="alarm-text">
                    <strong>Alarm Jadwal Kuliah</strong>
                    <p>Waktunya untuk: ${activityName}</p>
                </div>
                <button class="alarm-dismiss" onclick="this.parentElement.parentElement.remove()">×</button>
            </div>
        `;
        
        document.body.appendChild(alertDiv);
        
        // Auto remove after 10 seconds
        setTimeout(() => {
            if (alertDiv.parentElement) {
                alertDiv.remove();
            }
        }, 10000);
    }

    async playAlarmSound() {
        try {
            this.audio.volume = 0.5;
            await this.audio.play();
            
            // Stop after 3 seconds
            setTimeout(() => {
                this.audio.pause();
                this.audio.currentTime = 0;
            }, 3000);
            
        } catch (error) {
            console.log('Audio play failed:', error);
            // Fallback: use browser beep
            this.fallbackBeep();
        }
    }

    fallbackBeep() {
        const context = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = context.createOscillator();
        const gainNode = context.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(context.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, context.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.3, context.currentTime + 0.1);
        gainNode.gain.linearRampToValueAtTime(0, context.currentTime + 0.5);
        
        oscillator.start(context.currentTime);
        oscillator.stop(context.currentTime + 0.5);
    }

    getActivityName(scheduleId) {
        const [day, timeRange] = scheduleId.split('|');
        const activityElement = document.querySelector(`[data-schedule-id="${scheduleId}"] .activity`);
        return activityElement ? activityElement.textContent : timeRange;
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--success);
            color: white;
            padding: 1rem;
            border-radius: 10px;
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    // Request notification permission
    requestNotificationPermission() {
        if ('Notification' in window) {
            Notification.requestPermission();
        }
    }
}

// Initialize alarm manager
const alarmManager = new AlarmManager();

// Add CSS for alarm alert
const alarmStyles = `
.alarm-alert {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: linear-gradient(135deg, #ff6b6b, #ee5a52);
    color: white;
    padding: 1rem;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(255, 107, 107, 0.4);
    z-index: 10000;
    animation: alarmPulse 0.5s ease-in-out;
    min-width: 300px;
}

.alarm-content {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.alarm-icon {
    font-size: 2rem;
    animation: bounce 1s infinite;
}

.alarm-text {
    flex: 1;
}

.alarm-text strong {
    display: block;
    margin-bottom: 0.25rem;
}

.alarm-dismiss {
    background: none;
    border: none;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.alarm-dismiss:hover {
    background: rgba(255, 255, 255, 0.2);
}

@keyframes alarmPulse {
    0%, 100% { transform: translateX(-50%) scale(1); }
    50% { transform: translateX(-50%) scale(1.05); }
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-5px); }
}
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = alarmStyles;
document.head.appendChild(styleSheet);