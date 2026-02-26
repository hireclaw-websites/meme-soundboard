// Meme Soundboard - Web Audio API Sound Generator

// Sound definitions with their frequency patterns
const sounds = [
    { id: 'airhorn', name: 'Air Horn', icon: '📢', freq: 340, type: 'sawtooth', duration: 0.8 },
    { id: 'sadviolin', name: 'Sad Violin', icon: '🎻', freq: 440, type: 'sawtooth', duration: 1.2, slide: true },
    { id: 'bruh', name: 'BRUH', icon: '😒', freq: 150, type: 'square', duration: 0.4 },
    { id: 'oof', name: 'OOF!', icon: '💀', freq: 200, type: 'sine', duration: 0.3, drop: true },
    { id: 'wow', name: 'WOW', icon: '😮', freq: 600, type: 'sine', duration: 0.5, wobble: true },
    { id: 'yeet', name: 'YEET', icon: '🚀', freq: 400, type: 'sawtooth', duration: 0.3, slideUp: true },
    { id: 'bonk', name: 'BONK!', icon: '🔨', freq: 800, type: 'square', duration: 0.1 },
    { id: 'nani', name: 'NANI?!', icon: '😱', freq: 500, type: 'sawtooth', duration: 0.4, vibrato: true },
    { id: 'oof2', name: 'Roblox Oof', icon: '🤖', freq: 180, type: 'sine', duration: 0.35, drop: true },
    { id: 'error', name: 'ERROR', icon: '❌', freq: 100, type: 'sawtooth', duration: 0.6, glitch: true },
    { id: 'success', name: 'Success!', icon: '✅', freq: 880, type: 'sine', duration: 0.4, arpeggio: true },
    { id: 'suspense', name: 'Dun Dun DUN', icon: '🎭', freq: 200, type: 'sine', duration: 1.5, dramatic: true },
    { id: 'fbi', name: 'FBI OPEN UP', icon: '🚔', freq: 300, type: 'square', duration: 0.5, stutter: true },
    { id: 'illuminati', name: 'Illuminati', icon: '🔺', freq: 440, type: 'triangle', duration: 2, mystery: true },
    { id: 'crickets', name: 'Crickets', icon: '🦗', freq: 4500, type: 'sine', duration: 0.8, chirp: true },
    { id: 'tada', name: 'TA-DA!', icon: '🎉', freq: 523, type: 'sine', duration: 0.6, fanfare: true },
    { id: 'wasted', name: 'WASTED', icon: '💀', freq: 100, type: 'sawtooth', duration: 1, slowDrop: true },
    { id: 'toasty', name: 'TOASTY!', icon: '🍞', freq: 700, type: 'square', duration: 0.3 },
    { id: 'oof3', name: 'Minecraft Oof', icon: '⛏️', freq: 160, type: 'sine', duration: 0.25, drop: true },
    { id: 'alert', name: 'ALERT', icon: '🚨', freq: 800, type: 'square', duration: 0.4, alarm: true },
    { id: 'coin', name: 'Coin', icon: '🪙', freq: 987, type: 'sine', duration: 0.3, ping: true },
    { id: 'powerup', name: 'Power Up!', icon: '⚡', freq: 440, type: 'sawtooth', duration: 0.5, powerup: true },
    { id: 'boo', name: 'BOO!', icon: '👻', freq: 250, type: 'sine', duration: 0.6, ghost: true },
    { id: 'applause', name: 'Applause', icon: '👏', freq: 200, type: 'noise', duration: 1, clap: true }
];

// State
let audioContext = null;
let activeOscillators = [];
let favorites = JSON.parse(localStorage.getItem('memeFavorites') || '[]');
let showFavoritesOnly = false;

// Initialize audio context on first interaction
function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }
}

// Generate sound using Web Audio API
function playSound(sound) {
    initAudio();
    
    const osc = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    const now = audioContext.currentTime;
    
    // Base setup
    osc.type = sound.type || 'sine';
    osc.frequency.setValueAtTime(sound.freq, now);
    
    // Apply sound effects based on type
    if (sound.drop) {
        // Quick frequency drop (oof sound)
        osc.frequency.setValueAtTime(sound.freq, now);
        osc.frequency.exponentialRampToValueAtTime(sound.freq * 0.3, now + sound.duration);
    } else if (sound.slideUp) {
        // Slide up (yeet)
        osc.frequency.setValueAtTime(sound.freq * 0.5, now);
        osc.frequency.exponentialRampToValueAtTime(sound.freq * 2, now + sound.duration);
    } else if (sound.wobble) {
        // Wobble effect (wow)
        osc.frequency.setValueAtTime(sound.freq, now);
        for (let i = 0; i < 5; i++) {
            osc.frequency.linearRampToValueAtTime(sound.freq + (i % 2 === 0 ? 100 : -50), now + (i * 0.1));
        }
    } else if (sound.vibrato) {
        // Vibrato (nani)
        for (let i = 0; i < 10; i++) {
            osc.frequency.setValueAtTime(sound.freq + Math.sin(i) * 50, now + (i * 0.04));
        }
    } else if (sound.glitch) {
        // Glitch effect (error)
        for (let i = 0; i < 8; i++) {
            osc.frequency.setValueAtTime(sound.freq + Math.random() * 200, now + (i * 0.05));
        }
    } else if (sound.arpeggio) {
        // Success arpeggio
        osc.frequency.setValueAtTime(sound.freq, now);
        osc.frequency.setValueAtTime(sound.freq * 1.25, now + 0.1);
        osc.frequency.setValueAtTime(sound.freq * 1.5, now + 0.2);
    } else if (sound.dramatic) {
        // Dun dun DUN
        osc.frequency.setValueAtTime(sound.freq, now);
        osc.frequency.setValueAtTime(sound.freq * 0.8, now + 0.5);
        osc.frequency.setValueAtTime(sound.freq * 0.6, now + 1);
        osc.frequency.exponentialRampToValueAtTime(sound.freq * 2, now + 1.3);
    } else if (sound.stutter) {
        // Stutter effect
        gainNode.gain.setValueAtTime(0.3, now);
        for (let i = 0; i < 6; i++) {
            gainNode.gain.setValueAtTime(i % 2 === 0 ? 0.3 : 0, now + (i * 0.04));
        }
    } else if (sound.mystery) {
        // Mystery drone
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(sound.freq, now);
        osc.frequency.linearRampToValueAtTime(sound.freq * 0.5, now + sound.duration);
    } else if (sound.chirp) {
        // Cricket chirp
        for (let i = 0; i < 3; i++) {
            osc.frequency.setValueAtTime(sound.freq, now + (i * 0.2));
            osc.frequency.exponentialRampToValueAtTime(sound.freq * 0.5, now + (i * 0.2) + 0.05);
        }
    } else if (sound.fanfare) {
        // TA-DA fanfare
        osc.frequency.setValueAtTime(sound.freq, now);
        osc.frequency.setValueAtTime(sound.freq * 1.25, now + 0.15);
        osc.frequency.setValueAtTime(sound.freq * 1.5, now + 0.3);
        osc.frequency.setValueAtTime(sound.freq * 2, now + 0.45);
    } else if (sound.slowDrop) {
        // Slow drop (wasted)
        osc.frequency.setValueAtTime(sound.freq, now);
        osc.frequency.exponentialRampToValueAtTime(sound.freq * 0.1, now + sound.duration);
    } else if (sound.alarm) {
        // Alarm sound
        for (let i = 0; i < 8; i++) {
            osc.frequency.setValueAtTime(sound.freq, now + (i * 0.05));
            osc.frequency.setValueAtTime(sound.freq * 0.7, now + (i * 0.05) + 0.025);
        }
    } else if (sound.ping) {
        // Coin ping
        osc.frequency.setValueAtTime(sound.freq, now);
        osc.frequency.exponentialRampToValueAtTime(sound.freq * 2, now + 0.1);
    } else if (sound.powerup) {
        // Power up slide
        osc.frequency.setValueAtTime(sound.freq, now);
        osc.frequency.exponentialRampToValueAtTime(sound.freq * 3, now + sound.duration);
    } else if (sound.ghost) {
        // Ghostly wail
        osc.type = 'sine';
        osc.frequency.setValueAtTime(sound.freq, now);
        for (let i = 0; i < 20; i++) {
            osc.frequency.setValueAtTime(sound.freq + Math.sin(i * 0.5) * 30, now + (i * 0.03));
        }
    }
    
    // Noise for clap/applause
    if (sound.type === 'noise') {
        const bufferSize = audioContext.sampleRate * sound.duration;
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const noise = audioContext.createBufferSource();
        noise.buffer = buffer;
        noise.connect(gainNode);
        noise.start(now);
        noise.stop(now + sound.duration);
        
        // Envelope for noise
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.3, now + 0.05);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + sound.duration);
        
        activeOscillators.push({ stop: () => {}, gainNode });
        return;
    }
    
    // Standard envelope for oscillators
    if (!sound.stutter) {
        gainNode.gain.setValueAtTime(0, now);
        gainNode.gain.linearRampToValueAtTime(0.3, now + 0.02);
        gainNode.gain.exponentialRampToValueAtTime(0.01, now + sound.duration);
    }
    
    osc.start(now);
    osc.stop(now + sound.duration);
    
    activeOscillators.push({ stop: () => osc.stop(), gainNode });
    
    // Clean up after sound ends
    setTimeout(() => {
        const idx = activeOscillators.indexOf(osc);
        if (idx > -1) activeOscillators.splice(idx, 1);
    }, sound.duration * 1000 + 100);
}

// Stop all sounds
function stopAllSounds() {
    activeOscillators.forEach(osc => {
        try {
            osc.stop();
            osc.gainNode?.gain.setValueAtTime(0, audioContext?.currentTime || 0);
        } catch (e) {}
    });
    activeOscillators = [];
}

// Create particle effect
function createParticles(x, y) {
    const particles = ['🎵', '🎶', '✨', '💫', '🌟', '🔥', '💀', '😂', '👏'];
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.style.left = x + (Math.random() - 0.5) * 50 + 'px';
        particle.style.top = y + (Math.random() - 0.5) * 50 + 'px';
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}

// Toggle favorite
function toggleFavorite(soundId) {
    const idx = favorites.indexOf(soundId);
    if (idx > -1) {
        favorites.splice(idx, 1);
    } else {
        favorites.push(soundId);
    }
    localStorage.setItem('memeFavorites', JSON.stringify(favorites));
    renderButtons();
}

// Create button element
function createButton(sound) {
    const btn = document.createElement('button');
    btn.className = `sound-btn color-${Math.floor(Math.random() * 8)}`;
    btn.dataset.id = sound.id;
    
    if (favorites.includes(sound.id)) {
        btn.classList.add('is-favorite');
    }
    
    if (showFavoritesOnly && !favorites.includes(sound.id)) {
        btn.classList.add('hidden');
    }
    
    btn.innerHTML = `
        <span class="fav-star">⭐</span>
        <span class="icon">${sound.icon}</span>
        <span class="name">${sound.name}</span>
    `;
    
    // Click to play
    btn.addEventListener('click', (e) => {
        if (e.shiftKey) {
            // Shift+click to toggle favorite
            toggleFavorite(sound.id);
            return;
        }
        
        playSound(sound);
        btn.classList.add('playing');
        createParticles(e.clientX, e.clientY);
        
        setTimeout(() => {
            btn.classList.remove('playing');
        }, sound.duration * 1000);
    });
    
    // Right-click to toggle favorite
    btn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        toggleFavorite(sound.id);
    });
    
    return btn;
}

// Render all buttons
function renderButtons() {
    const grid = document.getElementById('soundGrid');
    grid.innerHTML = '';
    sounds.forEach(sound => {
        grid.appendChild(createButton(sound));
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderButtons();
    
    // Stop all button
    document.getElementById('stopAll').addEventListener('click', () => {
        stopAllSounds();
        // Visual feedback
        document.body.style.filter = 'invert(1)';
        setTimeout(() => document.body.style.filter = '', 100);
    });
    
    // Toggle favorites view
    document.getElementById('toggleFavorites').addEventListener('click', (e) => {
        showFavoritesOnly = !showFavoritesOnly;
        e.target.classList.toggle('active');
        e.target.textContent = showFavoritesOnly ? '⭐ Show All' : '⭐ Show Favorites';
        renderButtons();
    });
});

// Keyboard shortcuts
const keyMap = {
    '1': 'airhorn', '2': 'sadviolin', '3': 'bruh', '4': 'oof',
    '5': 'wow', '6': 'yeet', '7': 'bonk', '8': 'nani',
    'q': 'oof2', 'w': 'error', 'e': 'success', 'r': 'suspense',
    't': 'fbi', 'y': 'illuminati', 'u': 'crickets', 'i': 'tada',
    'a': 'wasted', 's': 'toasty', 'd': 'oof3', 'f': 'alert',
    'g': 'coin', 'h': 'powerup', 'j': 'boo', 'k': 'applause'
};

document.addEventListener('keydown', (e) => {
    if (keyMap[e.key]) {
        const sound = sounds.find(s => s.id === keyMap[e.key]);
        if (sound) {
            const btn = document.querySelector(`[data-id="${sound.id}"]`);
            if (btn) {
                btn.click();
                btn.classList.add('playing');
                setTimeout(() => btn.classList.remove('playing'), 300);
            }
        }
    }
    if (e.key === ' ') {
        e.preventDefault();
        stopAllSounds();
    }
});
