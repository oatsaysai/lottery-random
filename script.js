// Configuration
let config = {
    animation: true,
    sound: true,
    theme: 'default'
};

// History storage
let history = [];

// Generate random number
function generateNumber(length) {
    const container = document.getElementById('numbersContainer');
    
    // Generate random number
    const min = Math.pow(10, length - 1);
    const max = Math.pow(10, length) - 1;
    const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
    const numString = randomNum.toString().padStart(length, '0');
    
    // Play sound effect
    if (config.sound) {
        playSound();
    }
    
    // Clear previous numbers
    container.innerHTML = '';
    
    // Create drums with animation
    numString.split('').forEach((digit, index) => {
        setTimeout(() => {
            const drum = createDrum(digit);
            container.appendChild(drum);
        }, config.animation ? index * 100 : 0);
    });
    
    // Add to history
    addToHistory(numString, length);
    
    // Show notification
    showNotification(`สุ่มได้เลข ${numString}!`);
}

// Create drum element
function createDrum(digit) {
    const drum = document.createElement('div');
    drum.className = 'lottery-drum';
    
    const card = document.createElement('div');
    card.className = 'number-card';
    
    if (config.animation) {
        // Animate number spinning
        let counter = 0;
        const interval = setInterval(() => {
            card.textContent = Math.floor(Math.random() * 10);
            counter++;
            if (counter > 10) {
                clearInterval(interval);
                card.textContent = digit;
            }
        }, 50);
    } else {
        card.textContent = digit;
    }
    
    drum.appendChild(card);
    return drum;
}

// Clear all numbers
function clearNumbers() {
    const container = document.getElementById('numbersContainer');
    const drums = container.querySelectorAll('.lottery-drum');
    
    drums.forEach((drum, index) => {
        setTimeout(() => {
            drum.style.animation = 'drumAppear 0.3s reverse';
            setTimeout(() => {
                drum.remove();
            }, 300);
        }, index * 50);
    });
    
    showNotification('ล้างตัวเลขแล้ว');
}

// Toggle configuration panel
function toggleConfig() {
    const panel = document.getElementById('configPanel');
    panel.classList.toggle('active');
}

// Change theme
function changeTheme(theme) {
    config.theme = theme;
    document.body.className = theme === 'default' ? '' : `${theme}-theme`;
    showNotification(`เปลี่ยนธีมเป็น ${theme}`);
}

// Add to history
function addToHistory(number, length) {
    const now = new Date();
    const timeString = now.toLocaleTimeString('th-TH', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    history.unshift({
        number: number,
        length: length,
        time: timeString
    });
    
    // Keep only last 10 records
    if (history.length > 10) {
        history.pop();
    }
    
    updateHistoryDisplay();
}

// Update history display
function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    
    if (history.length === 0) {
        historyList.innerHTML = '<p class="empty-message">ยังไม่มีการสุ่ม</p>';
        return;
    }
    
    historyList.innerHTML = history.map(item => `
        <div class="history-item">
            <span class="history-number">${item.number}</span>
            <span class="history-time">${item.time} (${item.length} หลัก)</span>
        </div>
    `).join('');
}

// Play sound effect
function playSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

// Show notification
function showNotification(message) {
    // Check if notification already exists
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Event listeners for config panel
document.getElementById('animationToggle').addEventListener('change', (e) => {
    config.animation = e.target.checked;
    showNotification(`แอนิเมชัน: ${config.animation ? 'เปิด' : 'ปิด'}`);
});

document.getElementById('soundToggle').addEventListener('change', (e) => {
    config.sound = e.target.checked;
    showNotification(`เสียง: ${config.sound ? 'เปิด' : 'ปิด'}`);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === '2') generateNumber(2);
    if (e.key === '3') generateNumber(3);
    if (e.key === '6') generateNumber(6);
    if (e.key === 'c' || e.key === 'C') clearNumbers();
    if (e.key === 's' || e.key === 'S') toggleConfig();
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showNotification('🎉 ยินดีต้อนรับสู่เว็บสุ่มหวย!');
});
