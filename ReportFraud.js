const ReportFraud = {
    isOpen: false,
    submitted: false,
    threatType: '',
    description: '',
    email: '',
    
    open() {
        this.isOpen = true;
        this.submitted = false;
        this.render();
    },
    
    close() {
        this.isOpen = false;
        this.threatType = '';
        this.description = '';
        this.email = '';
        this.render();
    },
    
    handleSubmit(e) {
        e.preventDefault();
        
        setTimeout(() => {
            this.submitted = true;
            this.render();
            App.showToast('Report submitted successfully!', 'success');
            
            setTimeout(() => {
                this.close();
            }, 3000);
        }, 800);
    },
    
    renderModal() {
        if (!this.isOpen) return '';
        
        return `
            <div class="modal-overlay" onclick="if(event.target === this) ReportFraud.close()">
                <div class="modal-content animate-scale-in">
                    <div class="modal-header">
                        <h3 class="modal-title flex items-center gap-2">
                            ${App.getIcon('flag', 'icon', 'stroke: #dc2626;')}
                            Report Suspicious Activity
                        </h3>
                        <p class="modal-description">
                            Help protect others by reporting fraud, scams, or suspicious activity. Your report will be reviewed by our security team.
                        </p>
                    </div>
                    
                    ${!this.submitted ? `
                        <form onsubmit="ReportFraud.handleSubmit(event); return false;" class="space-y-4 mt-4">
                            <div class="space-y-2">
                                <label class="label" for="threat-type">Type of Threat *</label>
                                <select class="select" id="threat-type" required onchange="ReportFraud.threatType = this.value">
                                    <option value="">Select threat type</option>
                                    <option value="phishing-email">Phishing Email</option>
                                    <option value="fake-website">Fake Website</option>
                                    <option value="suspicious-message">Suspicious Text Message</option>
                                    <option value="phone-scam">Phone Scam</option>
                                    <option value="social-engineering">Social Engineering Attack</option>
                                    <option value="malware">Malware/Virus</option>
                                    <option value="identity-theft">Identity Theft</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            
                            <div class="space-y-2">
                                <label class="label" for="description">Description *</label>
                                <textarea 
                                    class="textarea" 
                                    id="description" 
                                    placeholder="Please describe what happened, including any suspicious emails, messages, phone numbers, or websites..."
                                    style="min-height: 120px;"
                                    required
                                    oninput="ReportFraud.description = this.value"
                                ></textarea>
                            </div>
                            
                            <div class="space-y-2">
                                <label class="label" for="contact-email">Your Email (Optional)</label>
                                <input 
                                    class="input" 
                                    type="email" 
                                    id="contact-email"
                                    placeholder="your.email@example.com"
                                    oninput="ReportFraud.email = this.value"
                                />
                                <p class="text-xs text-muted-foreground">
                                    We'll only contact you if we need more information
                                </p>
                            </div>
                            
                            <div class="border-2 rounded-lg p-6 text-center" style="border-style: dashed; border-color: var(--border);">
                                ${App.getIcon('alert-circle', 'icon-xl', 'margin: 0 auto 0.5rem; stroke: var(--muted-foreground);')}
                                <p class="text-sm">
                                    If you have screenshots or evidence, save them securely
                                </p>
                                <p class="text-xs text-muted-foreground mt-1">
                                    (File upload simulated in this training environment)
                                </p>
                            </div>
                            
                            <div class="alert">
                                ${App.getIcon('alert-circle', 'icon')}
                                <div class="alert-description">
                                    <strong>Important:</strong> If you believe your accounts have been compromised, contact your bank or service provider immediately. For identity theft, contact local authorities.
                                </div>
                            </div>
                            
                            <div class="flex gap-3 pt-2">
                                <button type="button" class="btn btn-outline flex-1" onclick="ReportFraud.close()">
                                    Cancel
                                </button>
                                <button type="submit" class="btn btn-primary flex-1">
                                    Submit Report
                                </button>
                            </div>
                        </form>
                    ` : `
                        <div class="py-8 text-center space-y-4">
                            <div class="w-16 h-16 rounded-full flex items-center justify-center mx-auto" style="background: var(--green-100);">
                                ${App.getIcon('check-circle', 'icon-xl', 'stroke: var(--green-600);')}
                            </div>
                            <div>
                                <h3>Report Submitted Successfully!</h3>
                                <p class="text-muted-foreground mt-2">
                                    Thank you for helping keep our community safe. Our security team will review your report.
                                </p>
                            </div>
                        </div>
                    `}
                </div>
            </div>
        `;
    },
    
    render() {
        const existingModal = document.querySelector('.modal-overlay');
        if (existingModal) {
            existingModal.remove();
        }
        
        if (this.isOpen) {
            document.body.insertAdjacentHTML('beforeend', this.renderModal());
        }
    }
};
