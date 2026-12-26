// All the JavaScript on the public site. Every part of the page still works without it.
const words = document.documentElement.dataset;
const on = (type: string, fn: (e: any, t: Element) => void) => document.addEventListener(type, (e) => fn(e, e.target as Element));

/* Header: smaller once the page is scrolled, as on the original site. */
const header = document.querySelector('.header');
const size = () => header?.classList.toggle('is-small', scrollY > 80);
addEventListener('scroll', size, { passive: true });
size();

/* Language menu: a click elsewhere or Escape closes it. */
const langs = document.querySelector<HTMLDetailsElement>('.langs');
on('click', (_e, t) => { if (langs?.open && !langs.contains(t)) langs.open = false; });
on('keydown', (e) => { if (e.key === 'Escape' && langs?.open) { langs.open = false; langs.querySelector('summary')?.focus(); } });

/* Photos: open in a dialog with previous / next. */
let box: HTMLDialogElement | undefined, links: HTMLAnchorElement[] = [], at = 0;
function show(i: number) {
  at = (i + links.length) % links.length;
  const img = box!.querySelector('img')!;
  img.src = links[at].href;
  img.alt = links[at].querySelector('img')?.alt ?? '';
}
function dialog() {
  if (box) return box;
  box = document.createElement('dialog');
  box.className = 'lightbox';
  const img = document.createElement('img');
  box.append(img);
  for (const [cls, label, text] of [['prev', words.prev, '‹'], ['next', words.next, '›'], ['close', words.close, '×']]) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = `lightbox__${cls}`; b.textContent = text!; b.setAttribute('aria-label', label!);
    box.append(b);
  }
  box.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t.matches('.lightbox__prev')) show(at - 1); else if (t.matches('.lightbox__next')) show(at + 1); else if (t !== img) box!.close();
  });
  box.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  document.body.append(box);
  return box;
}
on('click', (e, t) => {
  const a = t.closest<HTMLAnchorElement>('[data-lightbox] a');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  links = [...a.closest('[data-lightbox]')!.querySelectorAll('a')];
  dialog().showModal();
  show(links.indexOf(a));
});

/* Contact form: note when it was opened (the spam check), send it in place, say thank you. */
for (const i of document.querySelectorAll<HTMLInputElement>('form[data-form] [name="_t"]')) i.value = String(Date.now());
on('submit', async (e, t) => {
  if (!t.matches('form[data-form]')) return;
  const form = t as HTMLFormElement;
  e.preventDefault();
  if (form.getAttribute('aria-busy') === 'true') return;
  const status = form.querySelector('.contact__status')!;
  form.setAttribute('aria-busy', 'true');
  status.textContent = words.sending!;
  try {
    const res = await fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form) as any), headers: { Accept: 'application/json' } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error);
    const done = form.parentElement!.querySelector<HTMLElement>('.contact__done')!;
    form.hidden = true; done.hidden = false; done.focus();
  } catch (err) {
    console.warn('Contact form:', err);
    status.textContent = words.failed!;
    (window as any).turnstile?.reset?.();
  } finally { form.removeAttribute('aria-busy'); }
});
