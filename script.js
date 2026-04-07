document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.menu a');
    const sections = document.querySelectorAll('section');

    // Restore state from LocalStorage or Hash
    let currentPage = localStorage.getItem('activePage') || 'inicio';
    const currentHash = window.location.hash.replace('#', '');
    if (currentHash && document.getElementById(currentHash)) {
        currentPage = currentHash;
    }

    const switchPage = (pageId, pushState = true) => {
        // Remove active class from all
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });

        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === pageId) {
                section.classList.add('active');
                // Scroll to top on change
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });

        // Save state
        localStorage.setItem('activePage', pageId);
        
        // Update URL hash
        if (pushState) {
            window.location.hash = pageId;
        }
    };

    // Add click events to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const pageId = link.dataset.page;
            if (pageId) {
                switchPage(pageId);
            }
        });
    });

    // Handle back/forward buttons
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '');
        if (hash && document.getElementById(hash)) {
            switchPage(hash, false);
        }
    });

    // Initial load
    switchPage(currentPage);
});

// Global function for buttons
function navigateTo(pageId) {
    const navLink = document.querySelector(`.menu a[data-page="${pageId}"]`);
    if (navLink) {
        navLink.click();
    }
}

// Add simple micro-interactions
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.borderColor = 'var(--primary-light)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.borderColor = 'rgba(0,0,0,0.05)';
    });
});
