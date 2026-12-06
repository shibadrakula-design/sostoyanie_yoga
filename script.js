(() => {
  const dialog = document.querySelector('#contact-modal');
  const panel = dialog?.querySelector('.modal__panel');
  const title = dialog?.querySelector('#modal-title');
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('#main-nav');
  const background = [...document.querySelectorAll('body > :not(.modal):not(.svg-defs)')];
  let previousFocus = null;
  const titles = {club:'Куда тебе удобнее написать о клубе?',individual:'Куда тебе удобнее написать о занятиях?'};
  function openDialog(context) {
    if (!dialog) return;
    previousFocus = document.activeElement;
    title.textContent = titles[context] || 'Куда тебе удобнее написать?';
    dialog.hidden = false;
    background.forEach(element => element.inert = true);
    document.body.classList.add('dialog-open');
    dialog.querySelector('.modal__close').focus();
  }
  function closeDialog() {
    if (!dialog || dialog.hidden) return;
    dialog.hidden = true;
    background.forEach(element => element.inert = false);
    document.body.classList.remove('dialog-open');
    previousFocus?.focus();
  }
  document.querySelectorAll('[data-contact-open]').forEach(button => button.addEventListener('click', () => openDialog(button.dataset.contactContext)));
  dialog?.querySelectorAll('[data-contact-close]').forEach(button => button.addEventListener('click', closeDialog));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeDialog();
    if (event.key !== 'Tab' || !dialog || dialog.hidden) return;
    const focusables = [...dialog.querySelectorAll('a[href],button:not([disabled])')].filter(el => el.offsetParent !== null);
    if (!focusables.length) return;
    const first=focusables[0],last=focusables.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {event.preventDefault();last.focus();}
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === panel)) {event.preventDefault();first.focus();}
  });
  menuButton?.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded',String(!expanded));
    menuButton.setAttribute('aria-label',expanded?'Открыть меню':'Закрыть меню');
    menu.classList.toggle('is-open',!expanded);
  });
  menu?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
    menu.classList.remove('is-open');menuButton?.setAttribute('aria-expanded','false');menuButton?.setAttribute('aria-label','Открыть меню');
  }));
})();
