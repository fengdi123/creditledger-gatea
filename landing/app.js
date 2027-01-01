/* CreditLedger landing page — pre-launch waitlist demo.
 *
 * IMPORTANT: this is a pure front-end demo. Entries are saved with localStorage
 * in the visitor's own browser and are NOT sent anywhere. The page says so in
 * the demo note, the FAQ and the status message. Do not count these entries as
 * real waitlist signups, and do not claim an email was sent.
 *
 * To collect real emails later, replace the form with a hosted form provider
 * (Tally / Formspree / Mailchimp) and update the page copy. See README.md.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'creditledger.waitlist.v1';
  var form = document.getElementById('waitlist-form');
  var statusEl = document.getElementById('waitlist-status');

  if (!form || !statusEl) {
    return;
  }

  function normalizeEmail(value) {
    return String(value || '').trim().toLowerCase();
  }

  function looksLikeEmail(value) {
    // Basic sanity check only; the browser's own email validation runs first.
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  // Returns an array, or null when localStorage is unavailable/blocked.
  function readEntries() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return null;
    }
  }

  function saveEntries(entries) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      return true;
    } catch (error) {
      return false;
    }
  }

  function setStatus(message, kind) {
    statusEl.textContent = message;
    statusEl.classList.remove('is-success', 'is-error');
    if (kind) {
      statusEl.classList.add('is-' + kind);
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    // Clear any previous message so an old success note can't sit next to a
    // new validation problem.
    setStatus('', '');

    if (typeof form.reportValidity === 'function' && !form.reportValidity()) {
      return;
    }

    var data = new FormData(form);
    var email = normalizeEmail(data.get('email'));

    if (!looksLikeEmail(email)) {
      setStatus('Please enter a valid email address. Nothing was saved or sent.', 'error');
      return;
    }

    var entries = readEntries();
    if (entries === null) {
      setStatus('Your browser blocked local storage, so nothing was saved. Nothing was sent.', 'error');
      return;
    }

    var alreadySaved = entries.some(function (entry) {
      return entry && entry.email === email;
    });

    if (alreadySaved) {
      setStatus('You\u2019re already recorded on this device. Nothing new was saved, and nothing was sent.', 'success');
      return;
    }

    entries.push({
      email: email,
      role: String(data.get('role') || ''),
      country: String(data.get('country') || ''),
      clientWork: String(data.get('client_work') || ''),
      pay: String(data.get('pay') || ''),
      interview: data.get('call') === 'on',
      savedAt: new Date().toISOString(),
      source: 'landing-local-demo'
    });

    if (!saveEntries(entries)) {
      setStatus('Couldn\u2019t save your entry: local storage is full or blocked. Nothing was sent.', 'error');
      return;
    }

    form.reset();
    setStatus('Recorded on this device. Your entry is saved in this browser only \u2014 nothing was sent, and no email has been sent to you.', 'success');
  });
})();
