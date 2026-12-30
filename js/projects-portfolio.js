(() => {
  const cases = [...document.querySelectorAll('.work-evidence .case')];
  const reveal = () => {
    const id = window.location.hash.slice(1);
    const target = cases.find(item => item.id === id);
    if (target) {
      target.open = true;
      requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
    }
  };
  document.querySelectorAll('[data-case-link]').forEach(link => {
    link.addEventListener('click', () => {
      const target = cases.find(item => '#' + item.id === link.getAttribute('href'));
      if (target) target.open = true;
    });
  });
  window.addEventListener('hashchange', reveal);
  reveal();
  document.querySelectorAll('.gallery').forEach(gallery => {
    const buttons = [...gallery.querySelectorAll('.gallery-choice')];
    const figures = [...gallery.querySelectorAll('figure')];
    if (!buttons.length || buttons.length !== figures.length) return;
    const select = index => {
      figures.forEach((figure, i) => { figure.hidden = i !== index; });
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    };
    buttons.forEach((button, i) => {
      button.hidden = false;
      button.addEventListener('click', () => select(i));
    });
    select(0);
  });
})();
