(function () {
  'use strict';
  var tabs = Array.from(document.querySelectorAll('[data-demo-tab]'));
  if (!tabs.length) return;
  var total = 0;
  var photo = 0;
  var sizes = [4.8, 3.2, 6.1];
  var compressed = false;
  var merged = false;
  var status = document.getElementById('demo-status');
  var instructions = {
    swipe: 'Choose Keep or Trash to review your first sample photo.',
    duplicates: 'Choose the extra copies you would remove. Your favorite stays.',
    compress: 'Choose a sample output size and preview the space saved.',
    contacts: 'Merge two sample entries into one contact. This tidies contacts, not media storage.'
  };
  function say(message) { status.textContent = message; }
  function addSpace(amount) {
    total += amount;
    document.getElementById('demo-freed').textContent = total.toFixed(1);
  }
  function activate(tab, focus) {
    tabs.forEach(function (button) {
      var selected = button === tab;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
    });
    say(instructions[tab.dataset.demoTab]);
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activate(tab, false); });
    tab.addEventListener('keydown', function (event) {
      var next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      activate(tabs[next], true);
    });
  });
  function reviewPhoto(trash) {
    if (photo >= sizes.length) return;
    var size = sizes[photo];
    if (trash) addSpace(size);
    photo += 1;
    say(trash ? 'Sample photo removed. ' + size.toFixed(1) + ' MB cleared in the demo.' : 'Sample photo kept. No storage cleared.');
    document.getElementById('swipe-progress').textContent = photo === sizes.length ? 'All 3 sample photos reviewed' : 'Sample photo ' + (photo + 1) + ' of 3';
    document.getElementById('swipe-trash').textContent = photo === sizes.length ? 'Review complete' : 'Trash (' + sizes[photo].toFixed(1) + ' MB)';
    document.getElementById('swipe-trash').disabled = photo === sizes.length;
    document.getElementById('swipe-keep').disabled = photo === sizes.length;
  }
  document.getElementById('swipe-trash').addEventListener('click', function () { reviewPhoto(true); });
  document.getElementById('swipe-keep').addEventListener('click', function () { reviewPhoto(false); });
  var duplicates = Array.from(document.querySelectorAll('[data-duplicate]'));
  var clean = document.getElementById('duplicates-clean');
  function selectedSize() {
    return duplicates.reduce(function (sum, checkbox) { return sum + (checkbox.checked && !checkbox.disabled ? Number(checkbox.dataset.duplicate) : 0); }, 0);
  }
  function updateDuplicates() {
    var size = selectedSize();
    clean.disabled = size === 0;
    clean.textContent = 'Remove selected (' + size.toFixed(1) + ' MB)';
  }
  duplicates.forEach(function (checkbox) { checkbox.addEventListener('change', updateDuplicates); });
  clean.addEventListener('click', function () {
    var size = selectedSize();
    if (!size) return;
    addSpace(size);
    duplicates.forEach(function (checkbox) { if (checkbox.checked) { checkbox.disabled = true; checkbox.checked = false; } });
    updateDuplicates();
    say(size.toFixed(1) + ' MB of sample duplicates removed. The favorite is kept.');
  });
  document.getElementById('compress-run').addEventListener('click', function () {
    if (compressed) return;
    var output = Number(document.getElementById('compress-quality').value);
    compressed = true;
    addSpace(48 - output);
    this.disabled = true;
    this.textContent = 'Sample compressed';
    document.getElementById('compress-quality').disabled = true;
    say('Sample video: 48 MB → ' + output + ' MB. ' + (48 - output) + ' MB saved in this demo. Real results depend on the video and settings.');
  });
  document.getElementById('contacts-merge').addEventListener('click', function () {
    if (merged) return;
    merged = true;
    this.disabled = true;
    this.textContent = 'Sample contact merged';
    document.querySelector('.sample-contact small').textContent = '1 entry · phone + email';
    say('Two sample Jamie Lee entries merged into one. Phone and email kept. No media storage savings added.');
  });
  document.getElementById('demo-reset').addEventListener('click', function () {
    total = 0; photo = 0; compressed = false; merged = false;
    document.getElementById('demo-freed').textContent = '0.0';
    document.getElementById('swipe-progress').textContent = 'Sample photo 1 of 3';
    document.getElementById('swipe-trash').textContent = 'Trash (4.8 MB)';
    document.getElementById('swipe-trash').disabled = false;
    document.getElementById('swipe-keep').disabled = false;
    duplicates.forEach(function (checkbox, index) { checkbox.disabled = false; checkbox.checked = index === 0; });
    updateDuplicates();
    document.getElementById('compress-quality').value = '24';
    document.getElementById('compress-quality').disabled = false;
    document.getElementById('compress-run').disabled = false;
    document.getElementById('compress-run').textContent = 'Compress sample video';
    document.getElementById('contacts-merge').disabled = false;
    document.getElementById('contacts-merge').textContent = 'Merge sample contact';
    document.querySelector('.sample-contact small').textContent = '2 entries · phone + email';
    say('Demo reset. ' + instructions[document.querySelector('[aria-selected=true]').dataset.demoTab]);
  });
})();
