// Check localStorage for saved mode
let darkMode = localStorage.getItem('darkMode') === 'true';

// Apply mode on page load
document.addEventListener('DOMContentLoaded', () => {
    if (darkMode) {
        document.body.classList.add('dark-mode');
    }

    const toggleBtn = document.getElementById('darkModeToggle');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            darkMode = !darkMode;
            localStorage.setItem('darkMode', darkMode);

            document.body.classList.toggle('dark-mode', darkMode);
        });
    }
});
