(() => {
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.header-nav');

  if (burger && nav) {
    const closeMenu = () => {
      burger.classList.remove('is-open');
      nav.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    };

    burger.addEventListener('click', () => {
      const isOpen = burger.classList.toggle('is-open');
      nav.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !burger.contains(event.target)) closeMenu();
    });
  }


  const copyButtons = document.querySelectorAll('[data-copy]');
  copyButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const value = button.getAttribute('data-copy') || '';
      const hint = button.querySelector('.promo-code__hint');
      const originalText = hint ? hint.textContent : '';

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = value;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.left = '-9999px';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          textarea.remove();
        }

        button.classList.add('is-copied');
        if (hint) hint.textContent = 'Скопировано';
        window.setTimeout(() => {
          button.classList.remove('is-copied');
          if (hint) hint.textContent = originalText;
        }, 1600);
      } catch (error) {
        if (hint) hint.textContent = 'Скопируйте вручную';
      }
    });
  });

  document.querySelectorAll('a[data-ym-goal="perehod"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (typeof window.ym === 'function') {
        window.ym(109797776,'reachGoal','perehod');
      }
    });
  });

})();
