document.getElementById('year').textContent = new Date().getFullYear();
const buttons = [...document.querySelectorAll('[data-module]')];
function selectModule(name) {
  buttons.forEach(button => {const active = button.dataset.module === name; button.setAttribute('aria-pressed', String(active)); document.getElementById('module-' + button.dataset.module).hidden = !active;});
}
buttons.forEach(button => button.addEventListener('click', () => selectModule(button.dataset.module)));
if (buttons.length) selectModule(buttons[0].dataset.module);
