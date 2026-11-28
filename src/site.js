const menu = document.querySelector('.mobile-nav');
menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => { menu.open = false; }));
menu?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

if (document.querySelector('.intro-grid')) import(`./motion.js${new URL(import.meta.url).search}`);

const guideIndex = document.querySelector('[data-guide-index]');
if (guideIndex) {
  const links = [...guideIndex.querySelectorAll('a')];
  const chapters = links.map((link) => document.getElementById(link.hash.slice(1)));
  let frame;
  let previous;

  function updateGuide() {
    frame = undefined;
    const readingLine = innerHeight * .35;
    let current = 0;
    for (const [i, chapter] of chapters.entries()) {
      if (chapter.getBoundingClientRect().top <= readingLine) current = i;
    }
    if (current === previous) return;
    links[previous]?.removeAttribute('aria-current');
    links[current].setAttribute('aria-current', 'location');
    previous = current;
  }

  function queueGuideUpdate() {
    frame ??= requestAnimationFrame(updateGuide);
  }

  addEventListener('scroll', queueGuideUpdate, { passive: true });
  addEventListener('resize', queueGuideUpdate);
  queueGuideUpdate();
}

const disclosure = document.querySelector('[data-sl-disclosure]');
if (disclosure) {
  import('./sl-ui/disclosure/buttons.js').then(() => {
    const root = disclosure.querySelector('.sl-component');
    function showLabel({ expanded }) {
      const text = expanded ? 'Hide study groups' : 'Show study groups';
      root.querySelector('[data-action]').setAttribute('aria-label', text);
      root.querySelector('[data-label]').textContent = text;
    }
    window.SLComponent.mount(root, { onChange: showLabel });
    showLabel({ expanded: false });
    disclosure.parentElement.querySelector('[data-disclosure-fallback]').hidden = true;
    disclosure.hidden = false;
  }).catch(() => { /* Keep the native disclosure if the library cannot load. */ });
}

const enquiry = document.querySelector('[data-enquiry]');
if (enquiry) {
  const topics = [...enquiry.querySelectorAll('input[name="topic"]')];
  const topicHint = enquiry.querySelector('#topic-hint');
  const status = enquiry.querySelector('.form-status');
  const submit = enquiry.querySelector('[type="submit"]');
  const sendWidget = enquiry.querySelector('[data-sl-send]');
  const requestedTopic = new URLSearchParams(location.search).get('topic');
  const requestedOption = topics.find((option) => option.value === requestedTopic);
  if (requestedOption) requestedOption.checked = true;

  function showTopicHint() {
    topicHint.textContent = topics.find((option) => option.checked).dataset.topicHint;
  }

  topics.forEach((option) => option.addEventListener('change', showTopicHint));
  showTopicHint();
  let sendControl;

  async function sendEnquiry({ signal } = {}) {
    status.textContent = '';
    if (!enquiry.reportValidity()) throw new DOMException('Invalid fields', 'AbortError');
    for (const field of ['name', 'message']) {
      const input = enquiry.elements.namedItem(field);
      if (!input.value.trim()) {
        status.textContent = 'Enter your name and a message.';
        input.focus();
        throw new DOMException('Empty fields', 'AbortError');
      }
    }

    if (!sendControl) status.textContent = 'Sending…';
    let response;
    try {
      response = await fetch(enquiry.action, {
        method: 'POST',
        body: new URLSearchParams(new FormData(enquiry)),
        headers: { Accept: 'application/json' },
        signal,
      });
    } catch (error) {
      status.textContent = error.name === 'AbortError'
        ? 'Sending cancelled.'
        : 'Connection lost. Your message is still here. Please try again.';
      throw error;
    }

    if (!response.ok) {
      status.textContent = response.status === 429
        ? 'Too many attempts. Please wait and try again.'
        : 'Your enquiry could not be sent. Please check the fields and try again.';
      throw new Error('The enquiry was rejected');
    }

    const selection = topics.find((option) => option.checked);
    enquiry.reset();
    selection.checked = true;
    showTopicHint();
    status.textContent = 'Your enquiry was received. Thank you.';
  }

  enquiry.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sendControl) {
      await sendControl.start();
      return;
    }
    if (submit.disabled) return;
    submit.disabled = true;
    try {
      await sendEnquiry();
    } catch {
      // The form reports validation and server errors next to the submit button.
    } finally {
      submit.disabled = false;
    }
  });

  import('./sl-ui/send/buttons.js').then(() => {
    if (submit.disabled) return;
    sendControl = window.SLComponent.mount(sendWidget.querySelector('.sl-component'), { onSend: sendEnquiry });
    submit.hidden = true;
    sendWidget.hidden = false;
  }).catch(() => { /* Keep the native submit button if the library cannot load. */ });
}
