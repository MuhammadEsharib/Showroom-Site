console.log("Menu script is running");
const menu = document.getElementById('hamburger');
const navlinks = document.getElementById('nav-links');
menu.addEventListener('click', () => { navlinks.classList.toggle('active') });
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const dropdowns = document.querySelectorAll('.nav-links .dropdown');

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });

    // Handle dropdowns on mobile
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        const content = dropdown.querySelector('.dropdown-content');

        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 900) {
                e.preventDefault(); // Prevent navigation

                // Toggle dropdown animation
                content.classList.toggle('show');

                // Close other dropdowns
                dropdowns.forEach(d => {
                    if (d !== dropdown) {
                        const otherContent = d.querySelector('.dropdown-content');
                        if (otherContent) otherContent.classList.remove('show');
                    }
                });
            }
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-links')) {
            dropdowns.forEach(dropdown => {
                const content = dropdown.querySelector('.dropdown-content');
                if (content) content.classList.remove('show');
            });
        }
    });

    // Reset dropdowns on resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) {
            navLinks.classList.remove('show');
            dropdowns.forEach(dropdown => {
                const content = dropdown.querySelector('.dropdown-content');
                if (content) content.classList.remove('show');
            });
        }
    });

    // Set active link
    const currentURL = window.location.href;
    document.querySelectorAll('.nav-links a').forEach(link => {
        if (link.href === currentURL) {
            link.classList.add('active');
        }
    });
});
