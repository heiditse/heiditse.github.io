// Filter project cards by role
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.toggle('is-active', c === chip));
  const f = chip.dataset.filter;
  cards.forEach(card => {
    card.hidden = f !== 'all' && !card.dataset.tags.split(' ').includes(f);
  });
}));
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
