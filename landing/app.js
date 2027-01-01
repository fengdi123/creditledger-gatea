/* CreditLedger landing page — pre-launch waitlist.
 *
 * Waitlist submissions are sent to Web3Forms (https://web3forms.com), a free
 * form-to-email service, which delivers them to our inbox. No backend needed.
 * Entries are also cached in localStorage to avoid duplicate submissions from
 * the same browser.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'creditledger.waitlist.v1';
  var FORM_ENDPOINT = 'https://api.web3forms.com/submit';
  var ACCESS_KEY = '477001fc-9422-4a45-abb0-678a46e27bec';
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
      setStatus('Please enter a valid email address.', 'error');
      return;
    }

    var entries = readEntries();
    if (entries === null) {
      entries = [];
    }

    if (entries.some(function (entry) { return entry && entry.email === email; })) {
      setStatus('You\u2019re already on the waitlist from this browser.', 'success');
      return;
    }

    var payload = {
      access_key: ACCESS_KEY,
      subject: 'CreditLedger waitlist: ' + email,
      from_name: 'CreditLedger Waitlist',
      email: email,
      role: String(data.get('role') || ''),
      country: String(data.get('country') || ''),
      client_work: String(data.get('client_work') || ''),
      pay: String(data.get('pay') || ''),
      call: data.get('call') === 'on' ? 'yes' : 'no',
      botcheck: ''
    };

    setStatus('Sending\u2026', '');

    fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        if (!res.ok) {
          throw new Error('HTTP ' + res.status);
        }
        return res.json().catch(function () { return {}; });
      })
      .then(function (json) {
        if (json && json.success === false) {
          throw new Error(json.message || 'Web3Forms rejected the submission');
        }
        entries.push({
          email: email,
          savedAt: new Date().toISOString(),
          source: 'landing-waitlist'
        });
        saveEntries(entries);
        form.reset();
        setStatus('You\u2019re on the waitlist! We\u2019ll email you when the beta opens.', 'success');
      })
      .catch(function () {
        setStatus('Couldn\u2019t submit right now. Please try again in a minute.', 'error');
      });
  });
})();
