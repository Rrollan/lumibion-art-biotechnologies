const menu = document.querySelector('.mobile-nav');
menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { menu.open = false; }));
menu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const emblem = document.querySelector('.emblem-stage');
if (emblem) {
  const lazyLoadEmblem = new IntersectionObserver(([entry], observer) => {
    if (entry.isIntersecting) {
      observer.disconnect();
      import('./emblem.js').catch(() => {});
    }
  }, { rootMargin: '100px' });
  lazyLoadEmblem.observe(emblem);
}

const enquiry = document.querySelector('[data-enquiry]');
if (enquiry) {
  const topic = enquiry.elements.namedItem('topic');
  const status = enquiry.querySelector('[role="status"]');
  const submit = enquiry.querySelector('[type="submit"]');
  const requestedTopic = new URLSearchParams(location.search).get('topic');
  if ([...topic.options].some((option) => option.value === requestedTopic)) topic.value = requestedTopic;

  enquiry.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    for (const field of ['name', 'message']) {
      const input = enquiry.elements.namedItem(field);
      if (!input.value.trim()) {
        status.textContent = 'Enter your name and a message.';
        input.focus();
        return;
      }
    }
    submit.disabled = true;
    status.textContent = 'Sending…';

    try {
      const response = await fetch(enquiry.action, {
        method: 'POST',
        body: new URLSearchParams(new FormData(enquiry)),
        headers: { Accept: 'application/json' },
      });
      if (response.ok) {
        const selection = topic.value;
        enquiry.reset();
        topic.value = selection;
        status.textContent = 'Your enquiry was sent. Thank you.';
      } else {
        status.textContent = response.status === 429 ? 'Too many attempts. Please wait and try again.' : 'Your enquiry could not be sent. Please check the fields and try again.';
      }
    } catch {
      status.textContent = 'Connection lost. Your message is still here. Please try again.';
    } finally {
      submit.disabled = false;
    }
  });
}
