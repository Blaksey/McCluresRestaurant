// Load navbar and footer
async function loadComponent(elementId, filePath) {
    try {
        const response = await fetch(filePath);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;
    } catch (error) {
        console.error(`Error loading ${filePath}:`, error);
    }
}

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.setAttribute('aria-current', 'page');
        }
    });
}

// Initialize mobile menu and load components
document.addEventListener('DOMContentLoaded', async function() {
    // Load navbar and footer
    await loadComponent('navbar-placeholder', 'navbar.html');
    await loadComponent('footer-placeholder', 'footer.html');
    // Set active nav link
    setActiveNavLink();

    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        const setExpanded = (expanded) => menuToggle.setAttribute('aria-expanded', String(expanded));
        menuToggle.addEventListener('click', () => setExpanded(menuToggle.getAttribute('aria-expanded') === 'false'));
        document.addEventListener('click', (event) => {
            if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) setExpanded(false);
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
                setExpanded(false);
                menuToggle.focus();
            }
        });
        window.matchMedia('(max-width: 768px)').addEventListener('change', () => setExpanded(false));
    }

    // Back to Top Button
    const backToTopButton = document.getElementById('backToTop');

    if (backToTopButton) {
        // Show/hide button based on scroll position
        function toggleBackToTopButton() {
            if (window.scrollY > 300) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        }

        // Scroll to top when clicked
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Add to existing scroll listener
        let backToTopTicking = false;
        window.addEventListener('scroll', function() {
            if (!backToTopTicking) {
                window.requestAnimationFrame(function() {
                    toggleBackToTopButton();
                    backToTopTicking = false;
                });
                backToTopTicking = true;
            }
        });

        // Initial check
        toggleBackToTopButton();
    }
});
