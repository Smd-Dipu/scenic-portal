document.addEventListener('DOMContentLoaded', () => {
    const sideMenu = document.querySelector('.side-menu-container');
    const closeBtn = document.querySelector('.close-btn');
    const instaBtn = document.querySelector('.instagram-btn');

    if (sideMenu) {
        // Toggle side menu on click
        sideMenu.addEventListener('click', () => {
            sideMenu.classList.add('expanded');
        });

        // Close button logic
        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent triggering the container click
                sideMenu.classList.remove('expanded');
            });
        }
    }

    if (instaBtn) {
        instaBtn.addEventListener('click', (e) => {
            // If not expanded, expand and prevent navigation
            if (!instaBtn.classList.contains('expanded')) {
                e.preventDefault();
                instaBtn.classList.add('expanded');
            }
            // If already expanded, normal link behavior (navigation) occurs
        });
    }
});
