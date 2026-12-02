(() => {
    const dialog = document.getElementById('trailer-dialog');
    const openButton = document.querySelector('[data-open-trailer]');
    const closeButton = document.querySelector('[data-close-trailer]');

    openButton?.addEventListener('click', () => {
        if (typeof dialog?.showModal === 'function') {
            dialog.showModal();
        }
    });

    closeButton?.addEventListener('click', () => dialog?.close());

    dialog?.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
})();
