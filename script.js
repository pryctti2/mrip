(function () {

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                revealObserver.unobserve(e.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    const navEl = document.getElementById('navbar');
    const heroContent = document.querySelector('.hero-content');
    let prevY = 0;

    window.addEventListener('scroll', () => {
        const y = window.scrollY;

        if (navEl) {
            navEl.classList.toggle('nav-scrolled', y > 60);
            navEl.classList.toggle('nav-hidden', y > prevY && y > 200);
        }
        prevY = y;

        if (heroContent && y < window.innerHeight) {
            heroContent.style.transform = `translateY(${y * 0.18}px)`;
            heroContent.style.opacity = 1 - y / 500;
        }
    }, { passive: true });

    function animateValue(node, start, end, duration) {
        let startTime = null;
        function step(ts) {
            if (!startTime) startTime = ts;
            const progress = Math.min((ts - startTime) / duration, 1);
            node.textContent = '💧 ' + Math.floor(progress * (end - start) + start) + '%';
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }

    setTimeout(() => {
        const badge = document.querySelector('.sensor-humidity');
        if (badge && badge.firstChild) animateValue(badge.firstChild, 0, 53, 1500);
    }, 1200);

})();