// Script comun pentru toate paginile site-ului
(function () {
    // Meniu hamburger (mobil)
    var hamburger = document.getElementById('hamburger');
    var navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            var isOpen = navLinks.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', isOpen);
        });
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
    }

    // Acordeon întrebări frecvente
    document.querySelectorAll('.faq-question').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = this.closest('.faq-item');
            var isOpen = item.classList.contains('open');
            var group = item.closest('.faq-category') || item.parentElement;
            group.querySelectorAll('.faq-item.open').forEach(function (openItem) {
                openItem.classList.remove('open');
                openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('open');
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Anul curent în footer
    document.querySelectorAll('.js-year').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });

    // Formular de contact – trimitere fără a părăsi site-ul (Formspree)
    var form = document.getElementById('contactForm');
    if (form) {
        var status = document.getElementById('formStatus');
        form.addEventListener('submit', function (e) {
            if (form.action.indexOf('CODUL_TAU_FORMSPREE') !== -1) {
                e.preventDefault();
                status.className = 'form-status err';
                status.textContent = 'Formularul nu este încă activ. Vă rugăm să ne sunați la 0751 775 175.';
                return;
            }
            if (!window.fetch) return; // browsere vechi: trimitere clasică
            e.preventDefault();
            var btn = form.querySelector('button[type="submit"]');
            btn.disabled = true;
            status.className = 'form-status';
            status.textContent = 'Se trimite...';
            fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            }).then(function (res) {
                if (!res.ok) throw new Error();
                form.reset();
                status.className = 'form-status ok';
                status.textContent = 'Mulțumim! Solicitarea a fost trimisă. Veți fi contactat(ă) în cel mult 24 de ore lucrătoare.';
            }).catch(function () {
                status.className = 'form-status err';
                status.textContent = 'Mesajul nu a putut fi trimis. Vă rugăm să ne sunați la 0751 775 175.';
            }).finally(function () {
                btn.disabled = false;
            });
        });
    }
})();
