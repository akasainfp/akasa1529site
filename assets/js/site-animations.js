(() => {
    const observer = 'IntersectionObserver' in window
        ? new IntersectionObserver(entries => {
            entries.forEach(entry => {
                entry.target.classList.toggle('is-animated', entry.isIntersecting);
            });
        }, { threshold: 0.15 })
        : null;

    document.querySelectorAll('.anim-box').forEach(box => {
        if (observer) observer.observe(box);
        else box.classList.add('is-animated');
    });

    const title = document.getElementById('target-title');
    if (!title || title.dataset.siteTitleAnimated === 'true' || title.querySelector('.char')) return;
    let index = 0;
    const animateText = element => {
        const text = element.textContent || '';
        element.textContent = '';
        [...text].forEach(char => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00a0' : char;
            span.className = 'char';
            span.style.animationDelay = `${index++ * 0.1}s`;
            element.appendChild(span);
        });
    };
    const lines = title.querySelectorAll('[data-title-line]');
    if (lines.length) lines.forEach(animateText);
    else animateText(title);
    title.dataset.siteTitleAnimated = 'true';
})();
