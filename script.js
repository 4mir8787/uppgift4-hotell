document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.getElementById('main-nav');

    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navUl.classList.toggle('show');
    });

    // Stäng menyn om man klickar utanför (UX-förbättring)
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navUl.contains(e.target)) {
            navUl.classList.remove('show');
            menuToggle.setAttribute('aria-expanded', 'false');
        }
    });
});