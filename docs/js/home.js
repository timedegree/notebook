(() => {
  'use strict';

  const card = document.getElementById('stat-card');
  const timeEl = document.getElementById('web-time');
  if (!card && !timeEl) return;

  // Format statistics numbers with thousand separators (e.g. 40118 -> 40,118)
  document.querySelectorAll('[data-stat-num]').forEach((el) => {
    const raw = (el.textContent || '').trim();
    if (/^\d+$/.test(raw)) {
      el.textContent = Number(raw).toLocaleString('en-US');
    }
  });

  // Compute exact uptime from 2022-08-22 13:07:15 Asia/Shanghai (+08:00), leap-year aware
  if (timeEl) {
    const LAUNCH_ISO = '2022-08-22T13:07:15+08:00';
    const launch = new Date(LAUNCH_ISO);

    function formatUptime(now) {
      if (now <= launch) return '0 天 0 小时 0 分钟';

      let years = now.getUTCFullYear() - launch.getUTCFullYear();
      const anniversary = (y) => new Date(`${launch.getUTCFullYear() + y}-08-22T13:07:15+08:00`);
      while (years > 0 && anniversary(years) > now) {
        years -= 1;
      }

      let remaining = now.getTime() - anniversary(years).getTime();
      const days = Math.floor(remaining / 86_400_000);
      remaining %= 86_400_000;
      const hours = Math.floor(remaining / 3_600_000);
      remaining %= 3_600_000;
      const minutes = Math.floor(remaining / 60_000);

      if (years > 0) {
        return `${years} 年 ${days} 天 ${hours} 小时 ${minutes} 分钟`;
      }
      return `${days} 天 ${hours} 小时 ${minutes} 分钟`;
    }

    function tick() {
      const now = new Date();
      timeEl.textContent = formatUptime(now);
      const delay = 60_000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50;
      setTimeout(tick, delay);
    }

    tick();
  }

  // Toggle stat card with synchronized aria-expanded and face aria-hidden
  if (card) {
    const front = card.querySelector('.card-front');
    const stats = card.querySelector('.card-stats');

    card.addEventListener('click', () => {
      const open = card.classList.toggle('is-open');
      card.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (front) front.setAttribute('aria-hidden', open ? 'true' : 'false');
      if (stats) stats.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
  }
})();
