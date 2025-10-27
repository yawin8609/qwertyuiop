// LocalStorage utilities for persisting stats
const STORAGE_KEY = 'cyberDefenseStats';

const Storage = {
    get() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : { correct: 0, incorrect: 0, quizCompleted: 0 };
        } catch (e) {
            return { correct: 0, incorrect: 0, quizCompleted: 0 };
        }
    },
    
    set(stats) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
        } catch (e) {
            console.error('Failed to save stats:', e);
        }
    },
    
    clear() {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (e) {
            console.error('Failed to clear stats:', e);
        }
    }
};
