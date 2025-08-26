// Main JavaScript File - Portfolio Website

// Import all modules
import { initNavigation } from './modules/navigation.js';
import { initAnimations } from './modules/animations.js';
import { initForm } from './modules/form.js';
import { initParticles } from './modules/particles.js';
import { initUtils } from './utils/helpers.js';

// Initialize all modules when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website loading... 🚀');
    
    // Initialize all modules
    initNavigation();
    initAnimations();
    initForm();
    initParticles();
    initUtils();
    
    console.log('Portfolio website loaded successfully! ✨');
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
}); 