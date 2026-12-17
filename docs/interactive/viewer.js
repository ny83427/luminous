// Opened on its own, a scene keeps its own header; embedded in an appendix, the shell provides navigation.
if (new URLSearchParams(location.search).get('embed') === '1') document.documentElement.classList.add('embedded');
document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main');
  const panel = document.querySelector('aside');
  panel.id = 'viewer-panel';
  const toggle = document.getElementById('panel-toggle');
  const update = open => {
    main.classList.toggle('panel-open', open);
    panel.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Hide panel' : toggle.dataset.label;
    window.dispatchEvent(new Event('resize'));
  };
  toggle.addEventListener('click', () => update(!main.classList.contains('panel-open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && main.classList.contains('panel-open')) { update(false); toggle.focus(); }
  });
  // Clicking a building label opens the panel, so readers can go from the overview straight to a place.
  document.querySelector('#labels')?.addEventListener('click', e => {
    if (e.target.closest('button')) update(true);
  });
  update(false);
});
