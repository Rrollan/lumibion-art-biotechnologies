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

const lens = document.querySelector('[data-lens]');
if (lens) {
  const tabList = lens.querySelector('[data-lens-tabs]');
  const tabs = [...tabList.querySelectorAll('[role="tab"]')];
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  function selectTab(selected) {
    tabs.forEach((tab, index) => {
      const active = tab === selected;
      const panel = panels[index];
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panel.hidden = !active;
      panel.classList.toggle('is-current', active);
      if (!active) panel.querySelector('video')?.pause();
    });
  }

  panels.forEach((panel, index) => {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabs[index].id);
    panel.tabIndex = 0;
  });
  tabList.addEventListener('click', (event) => {
    const selected = event.target.closest('[role="tab"]');
    if (selected) selectTab(selected);
  });
  tabList.addEventListener('keydown', (event) => {
    const current = tabs.indexOf(event.target);
    if (current === -1) return;
    const destinations = {
      ArrowLeft: (current + tabs.length - 1) % tabs.length,
      ArrowRight: (current + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = destinations[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    tabs[next].focus();
    selectTab(tabs[next]);
  });
  selectTab(tabs[0]);
  tabList.hidden = false;
}

if (document.querySelector('[data-film]')) import(`./motion.js${new URL(import.meta.url).search}`);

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
