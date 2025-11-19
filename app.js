// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed'));
    });
}

// PWA Install Prompt
let deferredPrompt;
const installPrompt = document.getElementById('install-prompt');
const installYesBtn = document.getElementById('install-yes');
const installNoBtn = document.getElementById('install-no');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // Show install prompt after 5 seconds
    setTimeout(() => {
        if (!localStorage.getItem('installPromptDismissed')) {
            installPrompt.classList.remove('hidden');
        }
    }, 5000);
});

installYesBtn?.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response: ${outcome}`);
        deferredPrompt = null;
    }
    installPrompt.classList.add('hidden');
});

installNoBtn?.addEventListener('click', () => {
    installPrompt.classList.add('hidden');
    localStorage.setItem('installPromptDismissed', 'true');
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Load saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
setTheme(savedTheme);

themeToggle?.addEventListener('click', toggleTheme);

// Navigation
const navLinks = document.querySelectorAll('.nav-link');
const quickLinkCards = document.querySelectorAll('.quick-link-card');
const pages = document.querySelectorAll('.page');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

function showPage(pageId) {
    // Hide all pages
    pages.forEach(page => page.classList.remove('active'));
    
    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }
    
    // Update navigation active state
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });
    
    // Close mobile menu
    navMenu.classList.remove('active');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Update URL hash
    window.location.hash = pageId;
}

// Navigation click handlers
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.dataset.page;
        showPage(pageId);
    });
});

// Quick link click handlers
quickLinkCards.forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = card.dataset.page;
        showPage(pageId);
    });
});

// Mobile menu toggle
navToggle?.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Handle browser back/forward
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        showPage(hash);
    }
});

// Load page from URL hash on initial load
window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        showPage(hash);
    } else {
        showPage('home');
    }
    
    // Load saved data
    loadGoals();
    loadProgress();
    updateTodayFocus();
});

// Gym Program Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;
        
        // Update button states
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Update content states
        tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === tabId) {
                content.classList.add('active');
            }
        });
    });
});

// Update Today's Focus based on day of week
function updateTodayFocus() {
    const todayFocus = document.getElementById('today-focus');
    if (!todayFocus) return;
    
    const days = {
        0: { // Sunday
            title: '🧘 Recovery Day',
            content: `
                <h3 style="color: var(--accent-primary); margin-bottom: 1rem;">Take it easy today!</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0;">✓ Light walking or stretching</li>
                    <li style="padding: 0.5rem 0;">✓ Foam rolling session</li>
                    <li style="padding: 0.5rem 0;">✓ Stay hydrated</li>
                    <li style="padding: 0.5rem 0;">✓ Get 8+ hours sleep tonight</li>
                </ul>
                <p style="margin-top: 1rem; color: var(--text-secondary);">
                    <strong>Supplements:</strong> Ashwagandha AM & PM, Creatine anytime
                </p>
            `
        },
        1: { // Monday
            title: '💪 Upper Strength Day',
            content: `
                <h3 style="color: var(--accent-primary); margin-bottom: 1rem;">Hit those upper body lifts!</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0;">✓ Bench Press - 4x6-8</li>
                    <li style="padding: 0.5rem 0;">✓ Overhead Press - 3x8-10</li>
                    <li style="padding: 0.5rem 0;">✓ Rows - 4x8-10</li>
                    <li style="padding: 0.5rem 0;">✓ Pull-ups - 3x max</li>
                </ul>
                <p style="margin-top: 1rem; color: var(--text-secondary);">
                    <strong>Supplements:</strong> Pre-workout 30min before, Creatine post-workout
                </p>
            `
        },
        2: { // Tuesday
            title: '⚾ Baseball Practice',
            content: `
                <h3 style="color: var(--accent-primary); margin-bottom: 1rem;">Game-specific skills today!</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0;">✓ Throwing drills</li>
                    <li style="padding: 0.5rem 0;">✓ Reaction time training</li>
                    <li style="padding: 0.5rem 0;">✓ Batting practice</li>
                    <li style="padding: 0.5rem 0;">✓ Baserunning work</li>
                </ul>
                <p style="margin-top: 1rem; color: var(--danger); font-weight: 600;">
                    ⚠️ NO pre-workout! Skip ashwagandha before practice!
                </p>
            `
        },
        3: { // Wednesday
            title: '🏃 Lower Body & Explosive',
            content: `
                <h3 style="color: var(--accent-primary); margin-bottom: 1rem;">Power and explosiveness!</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0;">✓ Squats - 4x6-8</li>
                    <li style="padding: 0.5rem 0;">✓ RDL - 3x8-10</li>
                    <li style="padding: 0.5rem 0;">✓ Hip Thrusts - 4x10-12</li>
                    <li style="padding: 0.5rem 0;">✓ Box Jumps - 3x5</li>
                </ul>
                <p style="margin-top: 1rem; color: var(--text-secondary);">
                    <strong>Supplements:</strong> Pre-workout 30min before, Creatine post-workout
                </p>
            `
        },
        4: { // Thursday
            title: '⚾ Light Baseball Day',
            content: `
                <h3 style="color: var(--accent-primary); margin-bottom: 1rem;">Active recovery with baseball!</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0;">✓ Mobility work</li>
                    <li style="padding: 0.5rem 0;">✓ Light throwing</li>
                    <li style="padding: 0.5rem 0;">✓ Easy jogging</li>
                    <li style="padding: 0.5rem 0;">✓ Technique drills</li>
                </ul>
                <p style="margin-top: 1rem; color: var(--text-secondary);">
                    <strong>Supplements:</strong> Regular schedule - Ashwagandha AM & PM, Creatine
                </p>
            `
        },
        5: { // Friday
            title: '🔥 Full Body Strength',
            content: `
                <h3 style="color: var(--accent-primary); margin-bottom: 1rem;">Total body power!</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0;">✓ Deadlifts - 4x5 (heavy!)</li>
                    <li style="padding: 0.5rem 0;">✓ Bench - 3x8</li>
                    <li style="padding: 0.5rem 0;">✓ Rows - 3x8-10</li>
                    <li style="padding: 0.5rem 0;">✓ Med Ball Throws - 3x8/side</li>
                </ul>
                <p style="margin-top: 1rem; color: var(--text-secondary);">
                    <strong>Supplements:</strong> Pre-workout 30min before, Creatine post-workout
                </p>
            `
        },
        6: { // Saturday
            title: '⚾ Game Day!',
            content: `
                <h3 style="color: var(--accent-primary); margin-bottom: 1rem;">Bring your A-game!</h3>
                <ul style="list-style: none; padding: 0;">
                    <li style="padding: 0.5rem 0;">✓ Light dynamic warmup</li>
                    <li style="padding: 0.5rem 0;">✓ Mobility drills</li>
                    <li style="padding: 0.5rem 0;">✓ Stay loose, stay focused</li>
                    <li style="padding: 0.5rem 0;">✓ Hydrate well</li>
                </ul>
                <p style="margin-top: 1rem; color: var(--danger); font-weight: 600;">
                    ⚠️ NO pre-workout! Light meals, high carbs, stay energized!
                </p>
            `
        }
    };
    
    const today = new Date().getDay();
    const dayInfo = days[today];
    
    todayFocus.innerHTML = `
        <h2 style="font-size: 1.5rem; margin-bottom: 1rem;">${dayInfo.title}</h2>
        ${dayInfo.content}
    `;
}

// Progress Tracking - Monthly
function saveProgress() {
    const weekData = {
        currentWeek: document.getElementById('current-week')?.value,
        weightIncrease: document.getElementById('weight-increase')?.value,
        notes: document.getElementById('week-notes')?.value,
        date: new Date().toISOString()
    };
    
    localStorage.setItem('monthlyProgress', JSON.stringify(weekData));
    
    // Show success message
    showNotification('Progress saved successfully!');
}

function loadProgress() {
    const saved = localStorage.getItem('monthlyProgress');
    if (saved) {
        const data = JSON.parse(saved);
        const weekSelect = document.getElementById('current-week');
        const weightInput = document.getElementById('weight-increase');
        const notesInput = document.getElementById('week-notes');
        
        if (weekSelect) weekSelect.value = data.currentWeek || '1';
        if (weightInput) weightInput.value = data.weightIncrease || '';
        if (notesInput) notesInput.value = data.notes || '';
    }
}

// Goals Tracking
function saveGoals() {
    const goalsData = {
        // Strength goals
        benchCurrent: document.getElementById('bench-current')?.value,
        benchTarget: document.getElementById('bench-target')?.value,
        squatCurrent: document.getElementById('squat-current')?.value,
        squatTarget: document.getElementById('squat-target')?.value,
        deadliftCurrent: document.getElementById('deadlift-current')?.value,
        deadliftTarget: document.getElementById('deadlift-target')?.value,
        
        // Baseball goals
        throwCurrent: document.getElementById('throw-current')?.value,
        throwTarget: document.getElementById('throw-target')?.value,
        battingCurrent: document.getElementById('batting-current')?.value,
        battingTarget: document.getElementById('batting-target')?.value,
        sprintCurrent: document.getElementById('sprint-current')?.value,
        sprintTarget: document.getElementById('sprint-target')?.value,
        
        // General goals
        goalShort: document.getElementById('goal-short')?.value,
        goalLong: document.getElementById('goal-long')?.value,
        goalNotes: document.getElementById('goal-notes')?.value,
        
        lastUpdated: new Date().toISOString()
    };
    
    localStorage.setItem('performanceGoals', JSON.stringify(goalsData));
    
    // Update progress bars
    updateProgressBars(goalsData);
    
    // Show success message
    showNotification('Goals saved successfully!');
}

function loadGoals() {
    const saved = localStorage.getItem('performanceGoals');
    if (!saved) return;
    
    const data = JSON.parse(saved);
    
    // Strength goals
    setInputValue('bench-current', data.benchCurrent);
    setInputValue('bench-target', data.benchTarget);
    setInputValue('squat-current', data.squatCurrent);
    setInputValue('squat-target', data.squatTarget);
    setInputValue('deadlift-current', data.deadliftCurrent);
    setInputValue('deadlift-target', data.deadliftTarget);
    
    // Baseball goals
    setInputValue('throw-current', data.throwCurrent);
    setInputValue('throw-target', data.throwTarget);
    setInputValue('batting-current', data.battingCurrent);
    setInputValue('batting-target', data.battingTarget);
    setInputValue('sprint-current', data.sprintCurrent);
    setInputValue('sprint-target', data.sprintTarget);
    
    // General goals
    setInputValue('goal-short', data.goalShort);
    setInputValue('goal-long', data.goalLong);
    setInputValue('goal-notes', data.goalNotes);
    
    // Update progress bars
    updateProgressBars(data);
}

function setInputValue(id, value) {
    const element = document.getElementById(id);
    if (element && value) {
        element.value = value;
    }
}

function updateProgressBars(data) {
    updateProgressBar('bench', data.benchCurrent, data.benchTarget);
    updateProgressBar('squat', data.squatCurrent, data.squatTarget);
    updateProgressBar('deadlift', data.deadliftCurrent, data.deadliftTarget);
    updateProgressBar('throw', data.throwCurrent, data.throwTarget);
    updateProgressBar('batting', data.battingCurrent, data.battingTarget);
    
    // Sprint is reverse (lower is better)
    updateProgressBar('sprint', data.sprintTarget, data.sprintCurrent);
}

function updateProgressBar(id, current, target) {
    const progressBar = document.getElementById(`${id}-progress`);
    if (!progressBar || !current || !target) return;
    
    const currentNum = parseFloat(current);
    const targetNum = parseFloat(target);
    
    if (currentNum && targetNum) {
        const percentage = Math.min((currentNum / targetNum) * 100, 100);
        progressBar.style.width = `${percentage}%`;
    }
}

// Auto-save goals on input
const goalInputs = document.querySelectorAll('.goal-input, .goal-textarea');
goalInputs.forEach(input => {
    input.addEventListener('change', () => {
        // Auto-save after 1 second of no changes
        clearTimeout(input.saveTimeout);
        input.saveTimeout = setTimeout(saveGoals, 1000);
    });
});

// Recovery checklist persistence
const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');
checkboxes.forEach(checkbox => {
    // Load saved state
    const saved = localStorage.getItem(checkbox.id);
    if (saved === 'true') {
        checkbox.checked = true;
    }
    
    // Save on change
    checkbox.addEventListener('change', () => {
        localStorage.setItem(checkbox.id, checkbox.checked);
    });
});

// Reset checklist daily
function resetDailyChecklist() {
    const lastReset = localStorage.getItem('lastChecklistReset');
    const today = new Date().toDateString();
    
    if (lastReset !== today) {
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
            localStorage.setItem(checkbox.id, 'false');
        });
        localStorage.setItem('lastChecklistReset', today);
    }
}

resetDailyChecklist();

// Notification system
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'success' ? 'var(--accent-primary)' : 'var(--danger)'};
        color: var(--bg-primary);
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        box-shadow: 0 4px 12px var(--shadow);
        z-index: 1003;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize app
console.log('Performance Tracker initialized');
console.log('Theme:', htmlElement.getAttribute('data-theme'));
