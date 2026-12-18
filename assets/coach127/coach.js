const coachPanels = document.querySelectorAll('.gk-steps details');
for (const panel of coachPanels) {
  panel.querySelector('summary').addEventListener('click', event => {
    if (panel.open) {
      event.preventDefault();
      return;
    }
    for (const other of coachPanels) if (other !== panel) other.open = false;
    if (matchMedia('(max-width:850px)').matches) {
      requestAnimationFrame(() => panel.scrollIntoView({block:'nearest'}));
    }
  });
}
