(() => {
    const hour = 60 * 60 * 1000;
    const day = 24 * hour;
    const tokyoOffset = 9 * hour;
    const pad = value => String(value).padStart(2, '0');

    function getCountdown(now) {
        const year = new Date(now + tokyoOffset).getUTCFullYear();
        const birthday = Date.UTC(year, 0, 27, 15);
        const birthdayWeekEnd = birthday + 7 * day;
        if (now >= birthday && now < birthdayWeekEnd) {
            return { birthdayWeek: true, days: 0, clock: '00:00:00', year };
        }

        const nextBirthday = now < birthday ? birthday : Date.UTC(year + 1, 0, 27, 15);
        const seconds = Math.max(0, Math.ceil((nextBirthday - now) / 1000));
        return {
            birthdayWeek: false,
            days: Math.floor(seconds / 86400),
            clock: `${pad(Math.floor(seconds / 3600) % 24)}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}`,
            year: now < birthday ? year : year + 1
        };
    }

    function render() {
        const state = getCountdown(Date.now());
        const value = state.birthdayWeek ? state.clock : `${state.days}日 ${state.clock}`;
        document.querySelectorAll('[data-birthday-countdown]').forEach(element => {
            element.textContent = value;
        });
        document.querySelectorAll('[data-birthday-label]').forEach(element => {
            element.textContent = state.birthdayWeek ? 'Birthday week' : 'Birthday countdown';
        });

        const page = document.querySelector('[data-birthday-page]');
        if (!page) return;
        page.classList.toggle('is-birthday-week', state.birthdayWeek);
        page.querySelector('[data-birthday-days]').textContent = String(state.days);
        page.querySelector('[data-birthday-clock]').textContent = state.clock;
        page.querySelector('[data-birthday-status]').textContent = state.birthdayWeek
            ? '誕生日から1週間'
            : `${state.year}年1月28日まで`;
        page.querySelector('[data-birthday-timer]').setAttribute('aria-label', state.birthdayWeek
            ? '誕生日週間、カウントダウンは0です'
            : `誕生日まで${state.days}日と${state.clock}`);
    }

    let timer;
    function start() {
        render();
        if (!timer) timer = window.setInterval(render, 1000);
    }
    function stop() {
        window.clearInterval(timer);
        timer = undefined;
    }

    window.addEventListener('pagehide', stop);
    window.addEventListener('pageshow', start);
    start();
})();
