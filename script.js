(() => {
    const navbar = document.querySelector('.top-navbar');
    const toggle = navbar.querySelector('.top-navbar-toggle');
    const menu = navbar.querySelector('.top-navbar-links');

    const setOpen = (open) => {
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
        menu.classList.toggle('is-open', open);
    };

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    toggle.addEventListener('click', () => {
        setOpen(!isOpen());
    });

    menu.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            setOpen(false);
        }
    });

})();
