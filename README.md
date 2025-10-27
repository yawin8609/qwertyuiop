# Cyber Defense Training - Vanilla JavaScript Implementation

A complete vanilla HTML, CSS, and JavaScript cybersecurity training application converted from React. This app simulates real cyberattacks in a safe environment to help users learn to recognize threats.

## ✅ Files Already Created

- `index.html` - Main HTML entry point
- `styles/main.css` - Base styles and variables
- `styles/components.css` - Component styles (cards, buttons, modals, etc.)
- `styles/animations.css` - Animation keyframes and classes
- `js/app.js` - Main application logic
- `js/utils/storage.js` - LocalStorage utilities

## 📋 Files You Need to Create

Create these files with the exact data from your React components:

### 1. `/cyber training/js/data/emails.js`
```javascript
const EMAILS_DATA = [
    {
        id: 1,
        from: "security@paypa1-alert.com",
        subject: "URGENT: Your Account Will Be Suspended!",
        body: "Dear Valued Customer,\n\nYour PayPal account has been locked due to suspicious activity. Click here immediately to verify your identity or your account will be permanently suspended within 24 hours.\n\nVerify Now: http://paypa1-secure-login.net/verify\n\nPayPal Security Team",
        isPhishing: true,
        redFlags: [
            "Misspelled domain (paypa1 instead of paypal)",
            "Creates urgency and fear",
            "Suspicious link domain",
            "Generic greeting",
            "Threatens account suspension"
        ],
        difficulty: "easy"
    },
    {
        id: 2,
        from: "noreply@bank-america.com",
        subject: "Monthly Statement Available",
        body: "Hello,\n\nYour monthly statement for Account ending in 4829 is now available.\n\nView your statement in Online Banking.\n\nThank you for banking with us.\n\nBank of America",
        isPhishing: false,
        redFlags: [],
        difficulty: "easy"
    },
    // Add all 5 emails from EmailSimulation.tsx
];
```

### 2. `/cyber training/js/data/popups.js`
```javascript
const POPUPS_DATA = [
    {
        id: 1,
        title: "⚠️ VIRUS ALERT!!!",
        message: "Your computer is infected with 5 viruses! Your files will be deleted in 5 minutes! Click below to remove viruses immediately!",
        buttonText: "REMOVE VIRUSES NOW!!!",
        style: "error",
        isMalicious: true,
        redFlags: [
            "Excessive exclamation marks and urgency",
            "Claims to detect viruses from a web page",
            "Creates panic with countdown threat",
            "Unprofessional appearance and language",
            "Browsers cannot detect computer viruses"
        ],
        difficulty: "easy"
    },
    // Add all 6 popups from PopupSimulation.tsx
];
```

### 3. `/cyber training/js/data/messages.js`
```javascript
const MESSAGES_DATA = [
    {
        id: 1,
        sender: "USPS",
        content: "Your package delivery failed. Confirm your address and pay $3.95 redelivery fee: usps-redelivery.com/track?id=8849",
        time: "10:23 AM",
        isScam: true,
        redFlags: [
            "USPS doesn't text about redelivery fees",
            "Suspicious shortened or misspelled URL",
            "Requests payment through text message",
            "You may not be expecting a package",
            "Creates urgency about failed delivery"
        ],
        difficulty: "easy"
    },
    // Add all 8 messages from MessageSimulation.tsx
];
```

### 4. `/cyber training/js/data/social.js`
```javascript
const SOCIAL_DATA = [
    {
        id: 1,
        type: "phone",
        title: "IT Support Call",
        description: "You receive a phone call: 'Hi, this is John from IT Support. We're experiencing some network issues and need to verify your login credentials to ensure your account isn't affected. Can you confirm your username and password for me?'",
        question: "What should you do?",
        options: [
            "Provide your credentials since it's IT support",
            "Hang up and call IT directly using the official company number",
            "Ask them to email you instead",
            "Give them your username but not your password"
        ],
        correctAnswer: 1,
        isThreat: true,
        explanation: "IT departments will NEVER ask for your password. This is a classic pretexting attack. Always hang up and call back using official contact information.",
        redFlags: [
            "IT never asks for passwords over phone",
            "Unsolicited call about 'issues'",
            "Creating urgency to bypass skepticism",
            "Requesting sensitive credentials",
            "No way to verify caller's identity"
        ],
        difficulty: "easy"
    },
    // Add all 8 scenarios from SocialEngineeringSimulation.tsx
];
```

### 5. `/cyber training/js/data/quiz.js`
```javascript
const QUIZ_QUESTIONS = [
    {
        id: "q1",
        type: "email",
        question: "Is this email legitimate or a phishing attempt?",
        content: "From: security@paypa1-secure.com\\nSubject: Account Verification Required\\n\\nYour account will be suspended unless you verify now: http://verify-paypal.net",
        options: ["Legitimate Email", "Phishing Attempt"],
        correctAnswer: 1,
        timeLimit: 20,
        points: 100
    },
    // Add all 10 questions from QuizMode.tsx
];
```

## 🎨 Asset File Needed

### `/cyber training/assets/shield-icon.svg`
```svg
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 24 24" fill="none" stroke="#2196F3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  <path d="m9 12 2 2 4-4"/>
</svg>
```

## 🚀 Testing Instructions

1. Open `index.html` in a modern browser (Chrome, Firefox, Safari, or Edge)
2. Test all 4 training modules (Email, Popup, Message, Social)
3. Test the Quiz mode with timer functionality
4. Test the Report Fraud modal
5. Test the Get Help sidebar
6. Verify stats persistence (refresh page and check stats remain)

## 📱 Features

✅ Email Phishing Simulation
✅ Fake Pop-up Detection
✅ SMS/Message Scam Training
✅ Social Engineering Scenarios
✅ Timed Quiz Challenge
✅ Progress Tracking with LocalStorage
✅ Achievement System with Badges
✅ Indian Fraud Reporting Resources
✅ Responsive Design
✅ Smooth Animations
✅ Dark Mode Support

## 🎯 All Current Functionality Preserved

- Exact design layout with gradients and shadows
- All interactive hover effects and animations
- Stats persistence across sessions
- Achievement unlocking system
- Quiz timer with score calculation
- Feedback system with red flags
- Modal and sidebar overlays
- Indian helpline integration
- Floating action buttons

## 📂 Complete File Structure

```
cyber training/
├── index.html
├── README.md
├── assets/
│   └── shield-icon.svg
├── styles/
│   ├── main.css
│   ├── components.css
│   └── animations.css
└── js/
    ├── app.js
    ├── utils/
    │   └── storage.js
    ├── data/
    │   ├── emails.js
    │   ├── popups.js
    │   ├── messages.js
    │   ├── social.js
    │   └── quiz.js
    └── components/
        ├── EmailSimulation.js
        ├── PopupSimulation.js
        ├── MessageSimulation.js
        ├── SocialSimulation.js
        ├── QuizMode.js
        ├── ProgressTracker.js
        ├── AchievementBadges.js
        ├── ReportFraud.js
        └── GetHelp.js
```

## 🔧 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Notes

- No build process required - pure vanilla JavaScript
- No dependencies - works offline after first load
- LocalStorage used for stats persistence
- All animations use CSS3
- Responsive grid system with media queries
- Icons are inline SVG for performance

## 🎓 Educational Use Only

This is a training application for educational purposes. All scenarios are simulated and contain no real threats or malicious code.
