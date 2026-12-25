import './style.css';

/* ------------------------------------------------------------------
   Hari's Biryanis — the only JavaScript on the site.
   1. "Hari's Biryani.mp3": one background song for the whole page.
      It loops forever, never pauses itself, and starts on arrival
      (muted first if the browser blocks sound, then unmuted on the
      visitor's first tap, key press, scroll or wheel).
   2. The "Pre-order" buttons open a joke receipt. Nothing is ordered,
      stored or sent anywhere.
------------------------------------------------------------------- */

/* ============================ BACKGROUND MUSIC ============================ */

const audio = document.getElementById('site-audio');
const soundToggle = document.getElementById('sound-toggle');

if (audio) {
  audio.volume = 1;
  audio.loop = true;

  // soundOn = the visitor wants to hear the song. Only the sound button
  // sets it to false. (The browser may hold the song muted for a moment
  // when it blocks autoplay.)
  let soundOn = true;

  const isAudible = () => !audio.muted && !audio.paused && !audio.ended;

  function syncSoundUi() {
    if (!soundToggle) return;
    const on = isAudible();
    soundToggle.classList.toggle('is-on', on);
    const label = on ? 'Mute music' : 'Unmute music';
    soundToggle.setAttribute('aria-label', label);
    soundToggle.title = label;
  }

  // Backup loop: the loop attribute does the real work, but if a browser
  // ever ignores it, start again from the top when the song ends.
  audio.addEventListener('ended', () => {
    // Keep the muted state: only the sound button changes that.
    audio.currentTime = 0;
    const playing = audio.play();
    if (playing && playing.catch) playing.catch(() => {});
  });

  ['play', 'playing', 'pause', 'ended', 'volumechange'].forEach((name) => {
    audio.addEventListener(name, syncSoundUi);
  });
  syncSoundUi();

  // ---- First interaction: unmute when the browser blocked sound ----
  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown', 'scroll', 'wheel'];
  let unlockArmed = false;

  function fromSoundButton(event) {
    if (!soundToggle) return false;
    const target = event.target;
    return target instanceof Element && soundToggle.contains(target);
  }

  function armUnlock() {
    if (unlockArmed) return;
    unlockArmed = true;
    unlockEvents.forEach((name) => {
      window.addEventListener(name, onFirstInteraction, { capture: true, passive: true });
    });
  }

  function disarmUnlock() {
    if (!unlockArmed) return;
    unlockArmed = false;
    unlockEvents.forEach((name) => {
      window.removeEventListener(name, onFirstInteraction, { capture: true });
    });
  }

  function onFirstInteraction(event) {
    // Taps on the sound button belong to the button itself.
    if (fromSoundButton(event)) return;
    disarmUnlock();

    if (!soundOn) return;
    if (!audio.paused && !audio.muted) return; // already playing with sound

    // Unmute first. If the song was running muted, it carries on from the
    // same place; nothing restarts from the beginning.
    audio.muted = false;
    syncSoundUi();
    const playing = audio.play();
    if (playing && playing.catch) {
      playing.catch(() => {
        if (!soundOn) return;
        // Some browsers want a stronger gesture (for example a click on iOS).
        // Keep the song running muted for now and try again on the next
        // interaction.
        audio.muted = true;
        if (audio.paused) {
          const mutedPlay = audio.play();
          if (mutedPlay && mutedPlay.catch) mutedPlay.catch(() => {});
        }
        syncSoundUi();
        armUnlock();
      });
    }
  }

  armUnlock();

  // ---- Sound button: the only thing that turns the sound off ----
  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      if (isAudible()) {
        // The visitor wants silence. Keep the song playing (muted) so that
        // turning the sound back on carries on from the same place.
        soundOn = false;
        audio.muted = true;
      } else {
        // The visitor wants sound. This runs on a tap, so play() is allowed.
        soundOn = true;
        audio.muted = false;
        const playing = audio.play();
        if (playing && playing.catch) {
          playing.catch(() => {
            if (soundOn) armUnlock();
          });
        }
      }
      syncSoundUi();
    });
  }
}

/* ============================ PRE-ORDER JOKE RECEIPT ============================ */

const dialog = document.getElementById('order-dialog');
const triggers = document.querySelectorAll('[data-preorder]');

const outcomes = [
  {
    title: 'Order received!',
    message:
      "Thank you. Your pre-order has been sent straight to Hari's stomach. It sends its regards.",
    items: [
      ["1 × Hari's Signature Hyderabadi", '£6'],
      ['Patience', 'Free'],
    ],
    total: '£6 (imaginary)',
    status: 'Already eaten by Hari.',
  },
  {
    title: 'Sold out!',
    message:
      'The biryani is gone. Hari is gone. All that remains is the smell and a faint feeling of loss.',
    items: [
      ['0 × Biryani', '£0'],
      ['A memory of steam', 'Priceless'],
    ],
    total: '£0 (still imaginary)',
    status: 'Please try again next Winterfest.',
  },
  {
    title: 'Pre-order noted.',
    message:
      'Hari has read your order and laughed affectionately. Payment is accepted in compliments only.',
    items: [
      ['1 × Biryani for One (feeds three)', '£7'],
      ['1 × Raita, the Loyal Sidekick', '£1'],
    ],
    total: '£8 (imaginary)',
    status: "Reserved under the name 'Legend'.",
  },
  {
    title: 'Order confirmed*',
    message:
      '*Terms and conditions apply. The terms: there is no biryani left. The conditions: Hari ate it.',
    items: [
      ['1 × The Emergency Biryani', '£8'],
      ['Your hopes', 'Free'],
    ],
    total: '£8 (imaginary)',
    status: 'Inside Hari. Again.',
  },
];

let orderIndex = 0;
let hasOrdered = false;

function renderOutcome(outcome) {
  dialog.querySelector('[data-order-title]').textContent = outcome.title;
  dialog.querySelector('[data-order-message]').textContent = outcome.message;
  dialog.querySelector('[data-order-status]').textContent = outcome.status;
  dialog.querySelector('[data-order-total]').textContent = outcome.total;

  const list = dialog.querySelector('[data-order-items]');
  list.replaceChildren(
    ...outcome.items.map(([name, price]) => {
      const row = document.createElement('div');
      const label = document.createElement('span');
      const value = document.createElement('span');
      label.textContent = name;
      value.textContent = price;
      row.append(label, value);
      return row;
    })
  );

  dialog.querySelector('[data-order-again]').textContent = hasOrdered
    ? 'Order again (still a joke)'
    : 'Try again anyway';
}

function openOrder() {
  if (!dialog) return;

  if (typeof dialog.showModal !== 'function') {
    // Very old browsers: fall back to a plain alert.
    const outcome = outcomes[orderIndex % outcomes.length];
    window.alert(`${outcome.title} ${outcome.message}`);
    orderIndex += 1;
    return;
  }

  renderOutcome(outcomes[orderIndex % outcomes.length]);
  hasOrdered = true;
  orderIndex += 1;

  if (!dialog.open) dialog.showModal();
}

triggers.forEach((button) => {
  button.addEventListener('click', openOrder);
});

if (dialog) {
  dialog.querySelector('[data-order-again]').addEventListener('click', () => {
    renderOutcome(outcomes[orderIndex % outcomes.length]);
    orderIndex += 1;
  });

  dialog.querySelector('[data-order-close]').addEventListener('click', () => {
    dialog.close();
  });

  // Click on the backdrop closes the dialog.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
