// Aditya Attendance Calculator - Main JavaScript File
// This file contains all the interactive functionality for the attendance tracker

class AttendanceCalculator {
    constructor() {
        this.currentData = {
            totalDays: 0,
            attendedDays: 0,
            requiredPercentage: 75,
            calendarData: {},
            achievements: []
        };
        
        this.currentMonth = new Date();
        this.motivationalQuotes = [
            "Success is the sum of small efforts repeated day in and day out.",
            "The future belongs to those who believe in the beauty of their dreams.",
            "Don't watch the clock; do what it does. Keep going.",
            "The only way to do great work is to love what you do.",
            "Believe you can and you're halfway there.",
            "Your limitation—it's only your imagination.",
            "Great things never come from comfort zones.",
            "Dream it. Wish it. Do it.",
            "Success doesn't just find you. You have to go out and get it.",
            "The harder you work for something, the greater you'll feel when you achieve it."
        ];
        
        this.achievementDefinitions = [
            { id: 'perfect_week', name: 'Perfect Week', description: 'Attend all classes for a week', icon: 'fas fa-star', threshold: 5 },
            { id: 'perfect_month', name: 'Perfect Month', description: 'Attend all classes for a month', icon: 'fas fa-trophy', threshold: 20 },
            { id: 'early_bird', name: 'Early Bird', description: 'Maintain 90%+ attendance', icon: 'fas fa-sun', threshold: 90 },
            { id: 'consistent', name: 'Consistent', description: 'Maintain 80%+ attendance', icon: 'fas fa-chart-line', threshold: 80 },
            { id: 'improver', name: 'Improver', description: 'Improve attendance by 10%', icon: 'fas fa-arrow-up', threshold: 10 }
        ];
        
        this.init();
    }
    
    init() {
        this.loadData();
        this.setupEventListeners();
        this.setupTheme();
        this.updateOverviewCards();
        this.setupChart();
        this.setupERPModal();
        this.setupQuickActions();
    }
    
    // Data Management
    loadData() {
        const savedData = localStorage.getItem('attendanceData');
        if (savedData) {
            this.currentData = { ...this.currentData, ...JSON.parse(savedData) };
        }
        
        // Populate form if data exists
        if (this.currentData.totalDays > 0) {
            document.getElementById('total-days').value = this.currentData.totalDays;
            document.getElementById('attended-days').value = this.currentData.attendedDays;
            document.getElementById('required-percentage').value = this.currentData.requiredPercentage;
            this.calculateAttendance();
        }
    }
    
    saveData() {
        localStorage.setItem('attendanceData', JSON.stringify(this.currentData));
    }
    
    // Event Listeners
    setupEventListeners() {
        // Hero buttons
        document.getElementById('calculate-now-btn').addEventListener('click', () => {
            this.showCalculatorModal();
        });
        
        document.getElementById('view-statistics-btn').addEventListener('click', () => {
            this.showStatistics();
        });
        
        // View controls
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.updateOverviewCards(e.target.dataset.view);
            });
        });
        
        // Feature buttons
        document.getElementById('smart-calculator-btn').addEventListener('click', () => {
            this.showCalculatorModal();
        });
        
        document.getElementById('predictor-btn').addEventListener('click', () => {
            this.showPredictor();
        });
        
        document.getElementById('analytics-btn').addEventListener('click', () => {
            this.showAnalytics();
        });
        
        // Tool buttons
        document.getElementById('study-timer-btn').addEventListener('click', () => {
            this.startStudyTimer();
        });
        
        document.getElementById('exam-tracker-btn').addEventListener('click', () => {
            this.addExam();
        });
        
        document.getElementById('weather-btn').addEventListener('click', () => {
            this.refreshWeather();
        });
        
        document.getElementById('notes-btn').addEventListener('click', () => {
            this.addNote();
        });
        
        // Resource buttons
        document.querySelectorAll('.resource-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.openResource(e.target.textContent);
            });
        });
        
        // Calendar buttons
        document.querySelectorAll('.calendar-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleCalendarAction(e.target.textContent);
            });
        });
        
        // Form submission
        document.getElementById('attendance-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.calculateAttendance();
        });
        
        // Real-time calculation
        ['total-days', 'attended-days', 'required-percentage'].forEach(id => {
            document.getElementById(id).addEventListener('input', () => {
                this.calculateAttendance();
            });
        });
        
        // Theme toggle
        document.getElementById('theme-toggle').addEventListener('click', () => {
            this.toggleTheme();
        });
        
        // Quick ERP Button in Header
        document.getElementById('quick-erp-btn').addEventListener('click', () => {
            this.openERPInNewWindow();
        });
        
        // Profile Dropdown
        document.getElementById('profile-dropdown-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleProfileDropdown();
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.profile-dropdown')) {
                this.hideProfileDropdown();
            }
        });
        
        // Profile Dropdown Menu Items
        document.getElementById('view-full-profile').addEventListener('click', (e) => {
            e.preventDefault();
            this.showFullProfile();
        });
        
        document.getElementById('edit-profile-dropdown').addEventListener('click', (e) => {
            e.preventDefault();
            this.editProfile();
        });
        
        document.getElementById('academic-records-dropdown').addEventListener('click', (e) => {
            e.preventDefault();
            this.viewAcademicRecords();
        });
        
        document.getElementById('attendance-details-dropdown').addEventListener('click', (e) => {
            e.preventDefault();
            this.viewDetailedAttendance();
        });
        
        document.getElementById('download-id-dropdown').addEventListener('click', (e) => {
            e.preventDefault();
            this.downloadIDCard();
        });
        
        document.getElementById('timetable-dropdown').addEventListener('click', (e) => {
            e.preventDefault();
            this.viewTimetable();
        });
        
        document.getElementById('results-dropdown').addEventListener('click', (e) => {
            e.preventDefault();
            this.checkResults();
        });
        
        document.getElementById('settings-dropdown').addEventListener('click', (e) => {
            e.preventDefault();
            this.showSettings();
        });
        
        document.getElementById('logout-dropdown').addEventListener('click', (e) => {
            e.preventDefault();
            this.logout();
        });
        
        // ERP Modal
        document.getElementById('erp-redirect-btn').addEventListener('click', () => {
            this.showERPModal();
        });
        
        document.getElementById('erp-new-window-btn').addEventListener('click', () => {
            this.openERPInNewWindow();
        });
        
        document.getElementById('erp-copy-url-btn').addEventListener('click', () => {
            this.copyERPUrl();
        });
        
        document.getElementById('close-modal').addEventListener('click', () => {
            this.hideERPModal();
        });
        
        document.getElementById('cancel-redirect').addEventListener('click', () => {
            this.hideERPModal();
        });
        
        document.getElementById('confirm-redirect').addEventListener('click', () => {
            this.redirectToERP();
        });
        
        // Calculator modal
        document.getElementById('close-calculator-modal').addEventListener('click', () => {
            this.hideCalculatorModal();
        });
        
        // Profile Page Event Listeners
        document.getElementById('edit-profile-btn').addEventListener('click', () => {
            this.editProfile();
        });
        
        document.getElementById('view-academic-btn').addEventListener('click', () => {
            this.viewAcademicRecords();
        });
        
        document.getElementById('edit-personal-btn').addEventListener('click', () => {
            this.editPersonalInfo();
        });
        
        document.getElementById('edit-academic-btn').addEventListener('click', () => {
            this.editAcademicInfo();
        });
        
        document.getElementById('view-attendance-btn').addEventListener('click', () => {
            this.viewDetailedAttendance();
        });
        
        // Quick Action Cards
        document.getElementById('download-id-card').addEventListener('click', () => {
            this.downloadIDCard();
        });
        
        document.getElementById('view-timetable').addEventListener('click', () => {
            this.viewTimetable();
        });
        
        document.getElementById('check-results').addEventListener('click', () => {
            this.checkResults();
        });
        
        document.getElementById('library-access').addEventListener('click', () => {
            this.accessLibrary();
        });
        
        document.getElementById('hostel-info').addEventListener('click', () => {
            this.viewHostelInfo();
        });
        
        document.getElementById('fee-payment').addEventListener('click', () => {
            this.makeFeePayment();
        });
        
        // Close modals when clicking outside
        document.getElementById('erp-modal').addEventListener('click', (e) => {
            if (e.target.id === 'erp-modal') {
                this.hideERPModal();
            }
        });
        
        document.getElementById('calculator-modal').addEventListener('click', (e) => {
            if (e.target.id === 'calculator-modal') {
                this.hideCalculatorModal();
            }
        });
    }
    
    // Overview Cards
    updateOverviewCards(view = 'daily') {
        const averageAttendance = this.currentData.totalDays > 0 ? 
            (this.currentData.attendedDays / this.currentData.totalDays) * 100 : 0;
        
        document.getElementById('average-attendance').textContent = `${averageAttendance.toFixed(1)}%`;
        
        // Simulate daily data
        const classesToday = 6;
        const presentToday = Math.floor(classesToday * (averageAttendance / 100));
        
        document.getElementById('classes-today').textContent = classesToday;
        document.getElementById('present-today').textContent = presentToday;
        
        // Update card colors based on attendance
        const cards = document.querySelectorAll('.overview-card');
        cards.forEach(card => {
            const value = card.querySelector('.card-value');
            if (value.textContent.includes('%')) {
                const percentage = parseFloat(value.textContent);
                if (percentage >= 90) {
                    value.style.color = 'var(--success-color)';
                } else if (percentage >= 75) {
                    value.style.color = 'var(--warning-color)';
                } else {
                    value.style.color = 'var(--error-color)';
                }
            }
        });
    }
    
    // Modal Functions
    showCalculatorModal() {
        document.getElementById('calculator-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    hideCalculatorModal() {
        document.getElementById('calculator-modal').classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
    
    showERPModal() {
        document.getElementById('erp-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    hideERPModal() {
        document.getElementById('erp-modal').classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
    
    // ERP Modal Setup
    setupERPModal() {
        // ERP modal functionality is handled by existing event listeners
        // This method is called during initialization but the modal HTML is already present
    }
    
    // ERP Functions
    redirectToERP() {
        window.open('https://erp.adityauniversity.in/studentCoursesFiles.htm', '_blank');
        this.hideERPModal();
    }
    
    openERPInNewWindow() {
        window.open('https://erp.adityauniversity.in/studentCoursesFiles.htm', '_blank');
    }
    
    copyERPUrl() {
        navigator.clipboard.writeText('https://erp.adityauniversity.in/studentCoursesFiles.htm').then(() => {
            // Show success message
            const btn = document.getElementById('erp-copy-url-btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Copied!';
            btn.style.background = 'var(--success-color)';
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
            }, 2000);
        });
    }
    
    // Tool Functions
    // Study Timer Modal Logic
    startStudyTimer() {
        // Create modal if not exists
        let modal = document.getElementById('study-timer-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'study-timer-modal';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-clock"></i> Study Timer (Pomodoro)</h3>
                        <button id="close-study-timer-modal" class="close-btn">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div id="pomodoro-timer" style="font-size:2em;text-align:center;margin-bottom:10px;">25:00</div>
                        <div style="text-align:center;">
                            <button id="start-timer-btn">Start</button>
                            <button id="stop-timer-btn">Stop</button>
                            <button id="reset-timer-btn">Reset</button>
                        </div>
                        <div id="timer-status" style="text-align:center;margin-top:10px;"></div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            // Timer logic
            let timer = 1500, interval = null, running = false, isBreak = false;
            function updateDisplay() {
                const min = String(Math.floor(timer/60)).padStart(2,'0');
                const sec = String(timer%60).padStart(2,'0');
                document.getElementById('pomodoro-timer').textContent = `${min}:${sec}`;
            }
            function startTimer() {
                if (running) return;
                running = true;
                document.getElementById('timer-status').textContent = isBreak ? 'Break Time!' : 'Focus Time!';
                interval = setInterval(() => {
                    if (timer > 0) {
                        timer--;
                        updateDisplay();
                    } else {
                        clearInterval(interval);
                        running = false;
                        isBreak = !isBreak;
                        timer = isBreak ? 300 : 1500;
                        updateDisplay();
                        document.getElementById('timer-status').textContent = isBreak ? 'Break started! 5min.' : 'Work session over! 25min.';
                    }
                }, 1000);
            }
            function stopTimer() {
                clearInterval(interval);
                running = false;
                document.getElementById('timer-status').textContent = 'Paused.';
            }
            function resetTimer() {
                clearInterval(interval);
                running = false;
                isBreak = false;
                timer = 1500;
                updateDisplay();
                document.getElementById('timer-status').textContent = '';
            }
            updateDisplay();
            document.getElementById('start-timer-btn').onclick = startTimer;
            document.getElementById('stop-timer-btn').onclick = stopTimer;
            document.getElementById('reset-timer-btn').onclick = resetTimer;
            document.getElementById('close-study-timer-modal').onclick = () => {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            };
        }
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    // Exam Tracker Modal Logic
    addExam() {
        let modal = document.getElementById('exam-tracker-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'exam-tracker-modal';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-calendar-check"></i> Exam Tracker</h3>
                        <button id="close-exam-tracker-modal" class="close-btn">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="exam-form">
                            <input type="text" id="exam-name" placeholder="Exam Name" required>
                            <input type="date" id="exam-date" required>
                            <button type="submit">Add Exam</button>
                        </form>
                        <ul id="exam-list" style="margin-top:10px;"></ul>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            let exams = JSON.parse(localStorage.getItem('exams') || '[]');
            function renderExams() {
                const list = document.getElementById('exam-list');
                list.innerHTML = exams.length ? exams.map(e => `<li>${e.name} - ${e.date}</li>`).join('') : '<li>No exams added.</li>';
            }
            document.getElementById('exam-form').onsubmit = function(e) {
                e.preventDefault();
                const name = document.getElementById('exam-name').value;
                const date = document.getElementById('exam-date').value;
                if (name && date) {
                    exams.push({name, date});
                    localStorage.setItem('exams', JSON.stringify(exams));
                    renderExams();
                    this.reset();
                }
            };
            renderExams();
            document.getElementById('close-exam-tracker-modal').onclick = () => {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            };
        }
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    refreshWeather() {
        const weatherInfo = document.querySelector('.weather-info');
        weatherInfo.innerHTML = `
            <div class="weather-main">Sunny 28°C</div>
            <div class="weather-desc">Clear skies expected</div>
            <div class="weather-chance">Sunny chance 90%</div>
        `;
        
        // Simulate weather update
        setTimeout(() => {
            weatherInfo.innerHTML = `
                <div class="weather-main">Partly Cloudy 26°C</div>
                <div class="weather-desc">Light clouds moving in</div>
                <div class="weather-chance">Sunny chance 70%</div>
            `;
        }, 1000);
    }
    
    // Quick Notes Modal Logic
    addNote() {
        let modal = document.getElementById('quick-notes-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'quick-notes-modal';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-sticky-note"></i> Quick Notes</h3>
                        <button id="close-quick-notes-modal" class="close-btn">&times;</button>
                    </div>
                    <div class="modal-body">
                        <form id="note-form">
                            <input type="text" id="note-input" placeholder="Type your note..." required>
                            <button type="submit">Add Note</button>
                        </form>
                        <ul id="notes-list" style="margin-top:10px;"></ul>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            let notes = JSON.parse(localStorage.getItem('notes') || '[]');
            function renderNotes() {
                const list = document.getElementById('notes-list');
                list.innerHTML = notes.length ? notes.map(n => `<li>${n.text} <span style='font-size:0.8em;color:#888;'>(${n.date})</span></li>`).join('') : '<li>No notes yet.</li>';
            }
            document.getElementById('note-form').onsubmit = function(e) {
                e.preventDefault();
                const text = document.getElementById('note-input').value;
                if (text) {
                    notes.push({text, date: new Date().toLocaleString()});
                    localStorage.setItem('notes', JSON.stringify(notes));
                    renderNotes();
                    this.reset();
                }
            };
            renderNotes();
            document.getElementById('close-quick-notes-modal').onclick = () => {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            };
        }
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    openResource(resource) {
        const urls = {
            'Khan Academy': 'https://www.khanacademy.org',
            'Coursera': 'https://www.coursera.org',
            'YouTube Edu': 'https://www.youtube.com/education'
        };
        if (urls[resource]) {
            window.open(urls[resource], '_blank');
        } else {
            alert('Resource not found.');
        }
    }
    
    // Academic Calendar Modal Logic
    handleCalendarAction(action) {
        let modal = document.getElementById('calendar-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'calendar-modal';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h3><i class="fas fa-calendar-alt"></i> Academic Calendar</h3>
                        <button id="close-calendar-modal" class="close-btn">&times;</button>
                    </div>
                    <div class="modal-body" id="calendar-modal-body"></div>
                </div>
            `;
            document.body.appendChild(modal);
            document.getElementById('close-calendar-modal').onclick = () => {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            };
        }
        const body = document.getElementById('calendar-modal-body');
        if (action === 'View Calendar') {
            body.innerHTML = `<p><b>Academic Calendar 2025-26</b><br>Semester 1: Aug 2025 - Dec 2025<br>Semester 2: Jan 2026 - May 2026<br>Holidays: Oct 2, Nov 14, Dec 25, Jan 1, Mar 8, May 1<br><br>Exam Schedules and more will be updated soon.</p>`;
        } else if (action === 'Current Period') {
            body.innerHTML = `<p><b>Current Period:</b> Semester 1 (August 2025 - December 2025)<br>Note: This will be dynamically updated based on the current academic period.</p>`;
        }
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    showStatistics() {
        alert('Statistics feature coming soon! You\'ll be able to view detailed analytics and visual insights about your attendance trends.');
    }
    
    showPredictor() {
        alert('Attendance Predictor feature coming soon! You\'ll be able to get instant predictions on required classes to meet your target percentage.');
    }
    
    showAnalytics() {
        alert('Real-time Analytics feature coming soon! You\'ll be able to track your progress with detailed analytics and visual insights.');
    }
    
    // Quick Actions
    setupQuickActions() {
        // Quick Action Menu and Keyboard Shortcuts
        const floatingBtn = document.getElementById('floating-action-btn');
        const quickActionMenu = document.getElementById('quick-action-menu');

        const modals = {
            'quick-calculator': document.getElementById('quick-calculator-modal'),
            'today-schedule': document.getElementById('today-schedule-modal'),
            'subject-overview': document.getElementById('subject-overview-modal'),
            'quick-access': document.getElementById('quick-access-modal'),
            'settings': document.getElementById('settings-modal'),
        };

        function showModal(modalKey) {
            Object.values(modals).forEach(m => m.classList.add('hidden'));
            modals[modalKey].classList.remove('hidden');
        }

        function hideAllModals() {
            Object.values(modals).forEach(m => m.classList.add('hidden'));
        }

        // Toggle quick action menu
        floatingBtn.addEventListener('click', () => {
            quickActionMenu.classList.toggle('hidden');
        });

        // Button click handlers
        document.getElementById('open-quick-calculator').onclick = () => { showModal('quick-calculator'); };
        document.getElementById('open-today-schedule').onclick = () => { showModal('today-schedule'); };
        document.getElementById('open-subject-overview').onclick = () => { showModal('subject-overview'); };
        document.getElementById('open-quick-access').onclick = () => { showModal('quick-access'); };
        document.getElementById('open-settings').onclick = () => { showModal('settings'); };

        // Close modal buttons
        document.getElementById('close-quick-calculator').onclick = hideAllModals;
        document.getElementById('close-today-schedule').onclick = hideAllModals;
        document.getElementById('close-subject-overview').onclick = hideAllModals;
        document.getElementById('close-quick-access').onclick = hideAllModals;
        document.getElementById('close-settings').onclick = hideAllModals;

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
            if (e.key.toLowerCase() === 'q') showModal('quick-calculator');
            if (e.key.toLowerCase() === 's') showModal('today-schedule');
            if (e.key.toLowerCase() === 'o') showModal('subject-overview');
            if (e.key.toLowerCase() === 'a') showModal('quick-access');
            if (e.key.toLowerCase() === 't') showModal('settings');
            if (e.key === 'Escape') hideAllModals();
        });
    }
    
    // Core Calculation Logic
    calculateAttendance() {
        const totalDays = parseInt(document.getElementById('total-days').value) || 0;
        const attendedDays = parseInt(document.getElementById('attended-days').value) || 0;
        const requiredPercentage = parseInt(document.getElementById('required-percentage').value) || 75;
        
        if (totalDays === 0) {
            this.hideResults();
            return;
        }
        
        // Update current data
        this.currentData.totalDays = totalDays;
        this.currentData.attendedDays = attendedDays;
        this.currentData.requiredPercentage = requiredPercentage;
        
        // Calculate metrics
        const currentPercentage = (attendedDays / totalDays) * 100;
        const requiredDays = Math.ceil((requiredPercentage / 100) * totalDays);
        const daysNeeded = Math.max(0, requiredDays - attendedDays);
        const daysRemaining = Math.max(0, totalDays - attendedDays);
        
        // Update UI
        this.updateResults(currentPercentage, daysNeeded, daysRemaining);
        this.updateProgressCircle(currentPercentage);
        this.updateStatusMessage(currentPercentage, requiredPercentage, daysNeeded);
        this.updateAchievements(currentPercentage);
        this.updateOverviewCards();
        
        // Save data
        this.saveData();
        
        // Show results
        document.getElementById('results-section').classList.remove('hidden');
    }
    
    updateResults(currentPercentage, daysNeeded, daysRemaining) {
        document.getElementById('current-percentage').textContent = `${currentPercentage.toFixed(1)}%`;
        document.getElementById('days-needed').textContent = daysNeeded;
        document.getElementById('days-remaining').textContent = daysRemaining;
        document.getElementById('progress-percentage').textContent = `${currentPercentage.toFixed(1)}%`;
    }
    
    updateProgressCircle(percentage) {
        const circle = document.querySelector('.progress-ring-fill');
        const radius = 90;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percentage / 100) * circumference;
        
        circle.style.strokeDashoffset = offset;
        
        // Update color based on percentage
        if (percentage >= 90) {
            circle.style.stroke = '#48bb78'; // Green
        } else if (percentage >= 75) {
            circle.style.stroke = '#ff782e'; // Orange
        } else {
            circle.style.stroke = '#f56565'; // Red
        }
    }
    
    updateStatusMessage(currentPercentage, requiredPercentage, daysNeeded) {
        const statusElement = document.getElementById('status-message');
        let message = '';
        let className = '';
        
        if (currentPercentage >= requiredPercentage) {
            message = `🎉 Excellent! You're maintaining good attendance. Keep it up!`;
            className = 'success';
        } else if (daysNeeded <= 5) {
            message = `⚠️ You're close! Just ${daysNeeded} more day${daysNeeded !== 1 ? 's' : ''} needed to meet the requirement.`;
            className = 'warning';
        } else {
            message = `🚨 You need to attend ${daysNeeded} more day${daysNeeded !== 1 ? 's' : ''} to meet the ${requiredPercentage}% requirement.`;
            className = 'error';
        }
        
        statusElement.textContent = message;
        statusElement.className = `status-message ${className}`;
    }
    
    hideResults() {
        document.getElementById('results-section').classList.add('hidden');
    }
    
    // Achievement System
    updateAchievements(currentPercentage) {
        // This would be implemented when achievements are added back
    }
    
    // Theme Management
    setupTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }
    
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon(newTheme);
    }
    
    updateThemeIcon(theme) {
        const icon = document.querySelector('#theme-toggle i');
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    
    // Chart Visualization
    setupChart() {
        // Chart setup will be implemented when analytics are added
    }
    
    // Profile Dropdown Functions
    toggleProfileDropdown() {
        const dropdown = document.getElementById('profile-dropdown-menu');
        const button = document.getElementById('profile-dropdown-btn');
        
        if (dropdown.classList.contains('hidden')) {
            dropdown.classList.remove('hidden');
            button.classList.add('active');
        } else {
            dropdown.classList.add('hidden');
            button.classList.remove('active');
        }
    }
    
    hideProfileDropdown() {
        const dropdown = document.getElementById('profile-dropdown-menu');
        const button = document.getElementById('profile-dropdown-btn');
        
        dropdown.classList.add('hidden');
        button.classList.remove('active');
    }
    
    showFullProfile() {
        this.hideProfileDropdown();
        // Create a modal with full profile details
        this.createProfileModal();
    }
    
    createProfileModal() {
        let modal = document.getElementById('full-profile-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'full-profile-modal';
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content" style="max-width: 800px;">
                    <div class="modal-header">
                        <h3><i class="fas fa-user-circle"></i> Full Profile - Pavani</h3>
                        <button id="close-full-profile-modal" class="close-btn">&times;</button>
                    </div>
                    <div class="modal-body">
                        <div class="profile-modal-grid">
                            <div class="profile-modal-section">
                                <h4><i class="fas fa-user"></i> Personal Information</h4>
                                <div class="profile-info-grid">
                                    <div class="info-item">
                                        <span class="info-label">Full Name:</span>
                                        <span class="info-value">Pavani</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Student ID:</span>
                                        <span class="info-value">AUS2025001</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Email:</span>
                                        <span class="info-value">pavani@adityauniversity.in</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Phone:</span>
                                        <span class="info-value">+91 98765 43210</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Date of Birth:</span>
                                        <span class="info-value">January 15, 2005</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Address:</span>
                                        <span class="info-value">Surampalem, East Godavari, Andhra Pradesh</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="profile-modal-section">
                                <h4><i class="fas fa-graduation-cap"></i> Academic Information</h4>
                                <div class="profile-info-grid">
                                    <div class="info-item">
                                        <span class="info-label">Course:</span>
                                        <span class="info-value">Bachelor of Technology</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Branch:</span>
                                        <span class="info-value">Computer Science Engineering</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Semester:</span>
                                        <span class="info-value">3rd Semester</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Academic Year:</span>
                                        <span class="info-value">2024-25</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">CGPA:</span>
                                        <span class="info-value">8.5/10.0</span>
                                    </div>
                                    <div class="info-item">
                                        <span class="info-label">Class Advisor:</span>
                                        <span class="info-value">Dr. Rajesh Kumar</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="profile-modal-section">
                                <h4><i class="fas fa-chart-line"></i> Attendance Summary</h4>
                                <div class="attendance-modal-grid">
                                    <div class="attendance-circle-modal">
                                        <svg class="attendance-ring-modal" width="120" height="120">
                                            <circle class="attendance-ring-circle-modal" cx="60" cy="60" r="50"></circle>
                                            <circle class="attendance-ring-fill-modal" cx="60" cy="60" r="50"></circle>
                                        </svg>
                                        <div class="attendance-text-modal">
                                            <span class="attendance-percentage-modal">85%</span>
                                            <span class="attendance-label-modal">Overall</span>
                                        </div>
                                    </div>
                                    <div class="attendance-details-modal">
                                        <div class="attendance-item-modal">
                                            <span class="attendance-subject-modal">Mathematics</span>
                                            <span class="attendance-percent-modal">92%</span>
                                        </div>
                                        <div class="attendance-item-modal">
                                            <span class="attendance-subject-modal">Physics</span>
                                            <span class="attendance-percent-modal">88%</span>
                                        </div>
                                        <div class="attendance-item-modal">
                                            <span class="attendance-subject-modal">Chemistry</span>
                                            <span class="attendance-percent-modal">85%</span>
                                        </div>
                                        <div class="attendance-item-modal">
                                            <span class="attendance-subject-modal">Computer Science</span>
                                            <span class="attendance-percent-modal">90%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            
            // Close modal functionality
            document.getElementById('close-full-profile-modal').onclick = () => {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            };
            
            modal.onclick = (e) => {
                if (e.target.id === 'full-profile-modal') {
                    modal.classList.add('hidden');
                    document.body.style.overflow = 'auto';
                }
            };
        }
        
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    showSettings() {
        this.hideProfileDropdown();
        alert('Settings feature coming soon! You\'ll be able to customize your preferences, notifications, and account settings.');
    }
    
    logout() {
        this.hideProfileDropdown();
        if (confirm('Are you sure you want to logout?')) {
            alert('Logout feature coming soon! You\'ll be able to securely logout and clear your session.');
        }
    }
    
    // Profile Page Functions
    editProfile() {
        this.hideProfileDropdown();
        alert('Profile editing feature coming soon! You\'ll be able to update your personal information, profile picture, and preferences.');
    }
    
    viewAcademicRecords() {
        alert('Academic Records feature coming soon! You\'ll be able to view your grades, transcripts, and academic history.');
    }
    
    editPersonalInfo() {
        alert('Personal Information editing feature coming soon! You\'ll be able to update your contact details and personal information.');
    }
    
    editAcademicInfo() {
        alert('Academic Information editing feature coming soon! You\'ll be able to update your course details and academic preferences.');
    }
    
    viewDetailedAttendance() {
        // Navigate to attendance page
        document.querySelector('[data-page="attendance"]').click();
    }
    
    downloadIDCard() {
        alert('ID Card download feature coming soon! You\'ll be able to download your digital student ID card.');
    }
    
    viewTimetable() {
        alert('Timetable feature coming soon! You\'ll be able to view your class schedule and important dates.');
    }
    
    checkResults() {
        alert('Results checking feature coming soon! You\'ll be able to view your exam results and grade reports.');
    }
    
    accessLibrary() {
        alert('Library access feature coming soon! You\'ll be able to access digital resources and library services.');
    }
    
    viewHostelInfo() {
        alert('Hostel information feature coming soon! You\'ll be able to view hostel details, room assignments, and facilities.');
    }
    
    makeFeePayment() {
        alert('Fee payment feature coming soon! You\'ll be able to make online fee payments and view payment history.');
    }
    
    // PDF Export
    exportToPDF() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Add title
        doc.setFontSize(20);
        doc.text('AUS Attendance Report', 20, 30);
        
        // Add current date
        doc.setFontSize(12);
        doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 45);
        
        // Add attendance data
        const totalDays = this.currentData.totalDays;
        const attendedDays = this.currentData.attendedDays;
        const currentPercentage = totalDays > 0 ? (attendedDays / totalDays) * 100 : 0;
        
        doc.setFontSize(14);
        doc.text('Attendance Summary:', 20, 65);
        
        doc.setFontSize(12);
        doc.text(`Total Working Days: ${totalDays}`, 20, 80);
        doc.text(`Days Attended: ${attendedDays}`, 20, 90);
        doc.text(`Current Attendance: ${currentPercentage.toFixed(1)}%`, 20, 100);
        doc.text(`Required Attendance: ${this.currentData.requiredPercentage}%`, 20, 110);
        
        // Add status
        let status = '';
        if (currentPercentage >= this.currentData.requiredPercentage) {
            status = '✅ Meeting Requirements';
        } else {
            const daysNeeded = Math.ceil((this.currentData.requiredPercentage / 100) * totalDays) - attendedDays;
            status = `⚠️ Need ${daysNeeded} more days`;
        }
        
        doc.text(`Status: ${status}`, 20, 125);
        
        // Add motivational quote
        doc.setFontSize(10);
        doc.text('Motivational Quote:', 20, 145);
        const randomQuote = this.motivationalQuotes[Math.floor(Math.random() * this.motivationalQuotes.length)];
        doc.text(randomQuote, 20, 155);
        
        // Save the PDF
        doc.save('aus-attendance-report.pdf');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AttendanceCalculator();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + D for dark mode toggle
    if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault();
        document.getElementById('theme-toggle').click();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (!modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        });
    }
});

// Add service worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

