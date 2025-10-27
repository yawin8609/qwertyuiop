// Main Application
const App = {
    currentView: 'dashboard', // dashboard, email, popup, message, social, quiz
    stats: Storage.get(),
    
    init() {
        this.render();
        // Load stats from localStorage
        this.stats = Storage.get();
    },
    
    updateStats(correct) {
        if (correct) {
            this.stats.correct++;
        } else {
            this.stats.incorrect++;
        }
        Storage.set(this.stats);
        // Re-render if on dashboard or in simulation with sidebar
        if (this.currentView === 'dashboard') {
            this.render();
        } else if (this.currentView !== 'quiz') {
            // Update sidebar only
            this.updateSidebar();
        }
    },
    
    completeQuiz() {
        this.stats.quizCompleted++;
        Storage.set(this.stats);
    },
    
    setView(view) {
        this.currentView = view;
        this.render();
        window.scrollTo(0, 0);
    },
    
    updateSidebar() {
        const sidebarEl = document.getElementById('sidebar');
        if (sidebarEl) {
            sidebarEl.innerHTML = this.renderSidebar();
        }
    },
    
    render() {
        const app = document.getElementById('app');
        
        if (this.currentView === 'dashboard') {
            app.innerHTML = this.renderDashboard();
        } else if (this.currentView === 'quiz') {
            app.innerHTML = this.renderQuizView();
            QuizMode.init();
        } else {
            app.innerHTML = this.renderSimulationView();
            this.initCurrentSimulation();
        }
    },
    
    initCurrentSimulation() {
        if (this.currentView === 'email') {
            EmailSimulation.init();
        } else if (this.currentView === 'popup') {
            PopupSimulation.init();
        } else if (this.currentView === 'message') {
            MessageSimulation.init();
        } else if (this.currentView === 'social') {
            SocialSimulation.init();
        }
    },
    
    renderDashboard() {
        const totalAttempts = this.stats.correct + this.stats.incorrect;
        const accuracy = totalAttempts > 0 ? Math.round((this.stats.correct / totalAttempts) * 100) : 0;
        
        return `
            ${ReportFraud.renderModal()}
            ${GetHelp.renderSheet()}
            ${this.renderToastContainer()}
            
            <!-- Floating Action Buttons -->
            <div class="fab-container animate-scale-in delay-500">
                <button class="fab fab-primary" onclick="GetHelp.open()" title="Get Help" aria-label="Get Help">
                    ${this.getIcon('help-circle')}
                </button>
                <button class="fab fab-destructive" onclick="ReportFraud.open()" title="Report Fraud" aria-label="Report Fraud">
                    ${this.getIcon('flag')}
                </button>
            </div>
            
            <!-- Header -->
            <div class="header">
                <div class="container py-6 md:p-8">
                    <div class="animate-fade-in">
                        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div class="flex items-center gap-4">
                                <div class="p-3 rounded-xl hover-scale transition cursor-pointer" style="background: linear-gradient(135deg, rgba(3,2,19,0.2), rgba(3,2,19,0.1));">
                                    ${this.getIcon('shield', 'icon-xl text-primary')}
                                </div>
                                <div>
                                    <h1 class="flex items-center gap-2">
                                        Cyber Defense Training
                                        <span class="animate-sparkle" style="display: inline-block;">${this.getIcon('sparkles', 'text-yellow-500')}</span>
                                    </h1>
                                    <p class="text-muted-foreground">
                                        Learn to recognize and avoid cyber threats in a safe environment
                                    </p>
                                </div>
                            </div>
                            <div class="flex gap-2">
                                <button class="btn btn-outline gap-2" onclick="GetHelp.open()">
                                    ${this.getIcon('help-circle', 'icon')}
                                    Get Help
                                </button>
                                <button class="btn btn-destructive gap-2" onclick="ReportFraud.open()">
                                    ${this.getIcon('flag', 'icon')}
                                    Report Fraud
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Main Content -->
            <div class="container py-6 md:p-8 space-y-8">
                <!-- Alert -->
                <div class="animate-slide-up delay-100">
                    <div class="alert" style="border-color: rgba(3,2,19,0.2); background: linear-gradient(to right, rgba(3,2,19,0.05), rgba(3,2,19,0.1));">
                        ${this.getIcon('book-open', 'icon')}
                        <div class="alert-description">
                            This is a safe training environment. All scenarios are simulated and contain no real threats. Practice identifying malicious content to protect yourself online.
                        </div>
                    </div>
                </div>
                
                <!-- Stats Overview -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4 animate-slide-up delay-200">
                    <div class="card" style="background: linear-gradient(135deg, rgba(34,197,94,0.1), rgba(34,197,94,0.05)); border-color: rgba(34,197,94,0.2);">
                        <div class="flex items-center gap-4">
                            <div class="p-3 rounded-xl" style="background: rgba(34,197,94,0.1);">
                                ${this.getIcon('target', 'icon-lg', 'stroke: #16a34a;')}
                            </div>
                            <div>
                                <p class="text-sm text-muted-foreground">Accuracy Rate</p>
                                <p class="text-2xl font-bold">${accuracy}%</p>
                            </div>
                        </div>
                    </div>
                    <div class="card" style="background: linear-gradient(135deg, rgba(59,130,246,0.1), rgba(59,130,246,0.05)); border-color: rgba(59,130,246,0.2);">
                        <div class="flex items-center gap-4">
                            <div class="p-3 rounded-xl" style="background: rgba(59,130,246,0.1);">
                                ${this.getIcon('trending-up', 'icon-lg', 'stroke: #2563eb;')}
                            </div>
                            <div>
                                <p class="text-sm text-muted-foreground">Correct Answers</p>
                                <p class="text-2xl font-bold">${this.stats.correct}</p>
                            </div>
                        </div>
                    </div>
                    <div class="card" style="background: linear-gradient(135deg, rgba(168,85,247,0.1), rgba(168,85,247,0.05)); border-color: rgba(168,85,247,0.2);">
                        <div class="flex items-center gap-4">
                            <div class="p-3 rounded-xl" style="background: rgba(168,85,247,0.1);">
                                ${this.getIcon('zap', 'icon-lg', 'stroke: #9333ea;')}
                            </div>
                            <div>
                                <p class="text-sm text-muted-foreground">Quizzes Completed</p>
                                <p class="text-2xl font-bold">${this.stats.quizCompleted}</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Achievement Badges -->
                <div class="animate-slide-up delay-300">
                    <div class="text-center mb-6">
                        <h2 class="flex items-center justify-center gap-2">
                            ${this.getIcon('award')}
                            Overall Performance
                        </h2>
                        <p class="text-muted-foreground mt-2">
                            Track your achievements and unlock badges as you improve your cybersecurity skills
                        </p>
                    </div>
                    ${AchievementBadges.render(this.stats)}
                </div>
                
                <!-- Quiz Mode Highlight -->
                <div class="animate-slide-up delay-400">
                    <div class="card card-interactive cursor-pointer" style="background: linear-gradient(to right, rgba(3,2,19,0.1), rgba(3,2,19,0.05), rgba(168,85,247,0.1)); border-color: rgba(3,2,19,0.3); box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); position: relative; overflow: hidden;" onclick="App.setView('quiz')">
                        <div style="position: absolute; top: 0; right: 0; width: 10rem; height: 10rem; background: linear-gradient(135deg, rgba(3,2,19,0.2), transparent); border-radius: 9999px; filter: blur(60px);"></div>
                        <div class="relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                            <div class="p-3 rounded-xl hover-scale transition" style="background: rgba(3,2,19,0.2);">
                                ${this.getIcon('zap', 'icon-xl')}
                            </div>
                            <div class="flex-1">
                                <h3>Advanced Quiz Challenge</h3>
                                <p class="text-muted-foreground mt-1">
                                    Test your skills with a timed quiz featuring mixed scenarios. Race against the clock to earn maximum points!
                                </p>
                            </div>
                            <button class="btn btn-primary btn-lg gap-2" onclick="App.setView('quiz'); event.stopPropagation();">
                                ${this.getIcon('zap', 'icon')}
                                Start Quiz
                            </button>
                        </div>
                    </div>
                </div>
                
                <!-- Training Modules -->
                <div class="animate-slide-up delay-500">
                    <h2 class="mb-4">Training Modules</h2>
                    <div class="grid md:grid-cols-2 gap-6">
                        ${this.renderTrainingModules()}
                    </div>
                </div>
                
                <!-- Learning Resources -->
                <div class="animate-slide-up delay-600">
                    <div class="card" style="background: linear-gradient(135deg, rgba(0,0,0,0.02), rgba(0,0,0,0.01));">
                        <h3 class="mb-4">🎯 Key Security Tips</h3>
                        <div class="grid md:grid-cols-2 gap-6">
                            <div class="space-y-3">
                                <h4>🚩 Common Red Flags:</h4>
                                <ul class="space-y-2 text-sm text-muted-foreground">
                                    <li>• Urgent or threatening language</li>
                                    <li>• Requests for personal information</li>
                                    <li>• Suspicious sender addresses or domains</li>
                                    <li>• Unexpected attachments or links</li>
                                    <li>• Too good to be true offers</li>
                                    <li>• Poor spelling and grammar</li>
                                    <li>• Bypassing normal security procedures</li>
                                    <li>• Creating false sense of authority</li>
                                </ul>
                            </div>
                            <div class="space-y-3">
                                <h4>✅ Best Practices:</h4>
                                <ul class="space-y-2 text-sm text-muted-foreground">
                                    <li>• Verify sender identity independently</li>
                                    <li>• Hover over links before clicking</li>
                                    <li>• Enable two-factor authentication</li>
                                    <li>• Keep software updated</li>
                                    <li>• Report suspicious messages</li>
                                    <li>• Never share passwords or PINs</li>
                                    <li>• Follow company security policies</li>
                                    <li>• When in doubt, contact directly through official channels</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Footer -->
                <div class="text-center text-sm text-muted-foreground py-6 border-t animate-fade-in delay-600" style="border-color: var(--border);">
                    <p>Remember: Legitimate organizations will never ask for passwords, PINs, or sensitive information via email, pop-up, or text message.</p>
                    <p class="mt-2">Need help? Use the <strong>Get Help</strong> or <strong>Report Fraud</strong> buttons to access resources and report suspicious activity.</p>
                </div>
            </div>
        `;
    },
    
    renderTrainingModules() {
        const modules = [
            {
                id: 'email',
                title: 'Phishing Emails',
                description: 'Identify fraudulent emails attempting to steal information.',
                icon: 'mail',
                gradient: 'from-blue-500/10 to-blue-500/5',
                iconBg: 'background: rgba(59,130,246,0.1);',
                iconColor: 'stroke: #2563eb;',
                border: 'border-color: rgba(59,130,246,0.2);'
            },
            {
                id: 'popup',
                title: 'Fake Pop-ups',
                description: 'Recognize malicious pop-ups and scareware tactics.',
                icon: 'alert-triangle',
                gradient: 'from-yellow-500/10 to-yellow-500/5',
                iconBg: 'background: rgba(234,179,8,0.1);',
                iconColor: 'stroke: #ca8a04;',
                border: 'border-color: rgba(234,179,8,0.2);'
            },
            {
                id: 'message',
                title: 'Scam Messages',
                description: 'Detect fraudulent SMS and messaging scams.',
                icon: 'message-square',
                gradient: 'from-green-500/10 to-green-500/5',
                iconBg: 'background: rgba(34,197,94,0.1);',
                iconColor: 'stroke: #16a34a;',
                border: 'border-color: rgba(34,197,94,0.2);'
            },
            {
                id: 'social',
                title: 'Social Engineering',
                description: 'Advanced scenarios: pretexting, baiting, and manipulation.',
                icon: 'users',
                gradient: 'from-purple-500/10 to-purple-500/5',
                iconBg: 'background: rgba(168,85,247,0.1);',
                iconColor: 'stroke: #9333ea;',
                border: 'border-color: rgba(168,85,247,0.2);'
            }
        ];
        
        return modules.map((module, index) => `
            <div class="animate-slide-up hover-lift transition cursor-pointer" style="animation-delay: ${0.5 + index * 0.1}s;" onclick="App.setView('${module.id}')">
                <div class="card h-full" style="background: linear-gradient(135deg, ${module.gradient}); ${module.border}">
                    <div class="space-y-4 flex flex-col h-full">
                        <div class="p-3 rounded-lg w-fit hover-scale transition" style="${module.iconBg}">
                            ${this.getIcon(module.icon, 'icon-xl', module.iconColor)}
                        </div>
                        <div class="flex-1">
                            <h3 class="text-base">${module.title}</h3>
                            <p class="text-muted-foreground mt-2 text-sm" style="min-height: 2.5rem;">
                                ${module.description}
                            </p>
                        </div>
                        <button class="btn btn-outline btn-full transition">
                            Start Training
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    },
    
    renderSimulationView() {
        return `
            ${ReportFraud.renderModal()}
            ${GetHelp.renderSheet()}
            ${this.renderToastContainer()}
            
            <div class="min-h-screen bg-gradient-primary p-4 md:p-8">
                <div class="max-w-6xl mx-auto space-y-6">
                    <div class="animate-fade-in">
                        <button class="btn btn-ghost gap-2" onclick="App.setView('dashboard')">
                            ${this.getIcon('arrow-left', 'icon')}
                            Back to Menu
                        </button>
                    </div>
                    
                    <div class="grid gap-6" style="grid-template-columns: 1fr; ${window.innerWidth >= 1024 ? 'grid-template-columns: 1fr 300px;' : ''}">
                        <div class="animate-slide-left" id="simulation-container">
                            <!-- Simulation content will be inserted here -->
                        </div>
                        <div class="animate-slide-right space-y-4 ${window.innerWidth >= 1024 ? 'sticky' : ''}" style="top: 2rem; height: fit-content;" id="sidebar">
                            ${this.renderSidebar()}
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderSidebar() {
        return `
            ${ProgressTracker.render(this.stats)}
            ${AchievementBadges.render(this.stats)}
        `;
    },
    
    renderQuizView() {
        return `
            ${ReportFraud.renderModal()}
            ${GetHelp.renderSheet()}
            ${this.renderToastContainer()}
            
            <div class="min-h-screen bg-gradient-primary p-4 md:p-8">
                <div class="max-w-6xl mx-auto space-y-6">
                    <div class="animate-fade-in">
                        <button class="btn btn-ghost gap-2" onclick="App.setView('dashboard')">
                            ${this.getIcon('arrow-left', 'icon')}
                            Exit Quiz
                        </button>
                    </div>
                    
                    <div id="quiz-container">
                        <!-- Quiz content will be inserted here -->
                    </div>
                </div>
            </div>
        `;
    },
    
    renderToastContainer() {
        return '<div class="toast-container" id="toast-container"></div>';
    },
    
    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            ${type === 'success' ? this.getIcon('check-circle', 'icon', 'stroke: #16a34a;') : this.getIcon('alert-circle', 'icon', 'stroke: #dc2626;')}
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    },
    
    getIcon(name, className = 'icon', style = '') {
        const icons = {
            'shield': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
            'sparkles': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>',
            'help-circle': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
            'flag': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
            'book-open': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
            'target': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
            'trending-up': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
            'zap': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
            'award': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>',
            'mail': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
            'alert-triangle': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
            'message-square': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
            'users': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
            'arrow-left': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
            'check-circle': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
            'alert-circle': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
            'x-circle': '<svg class="' + className + '" style="' + style + '" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
        };
        
        return icons[name] || '';
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
