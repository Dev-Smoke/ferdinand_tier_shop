/*
  Ferdinand the Staff e.V. — verwandelt die nativen Sortier-Dropdowns
  (select[name="sort_by"]) in ein themetreues, eigenes Aufklapp-Menü.
  Das native <select> bleibt im DOM (versteckt) und wird weiter von Dawns
  facet-filters-form benutzt: bei Auswahl setzen wir value + feuern "change".
  Robust gegen Dawns AJAX-Re-Render via MutationObserver.
*/
(function () {
  var CARET =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function enhance(select) {
    if (select.dataset.ftEnhanced) return;
    select.dataset.ftEnhanced = '1';

    var openUp = !!select.closest('.mobile-facets');

    var wrap = document.createElement('div');
    wrap.className = 'ft-sort' + (openUp ? ' ft-sort--up' : '');

    var PREFIX = 'Sortieren: ';

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'ft-sort__button';
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Sortieren nach');

    var current = document.createElement('span');
    current.className = 'ft-sort__current';
    var caret = document.createElement('span');
    caret.className = 'ft-sort__caret';
    caret.innerHTML = CARET;
    button.appendChild(current);
    button.appendChild(caret);

    var list = document.createElement('ul');
    list.className = 'ft-sort__list';
    list.setAttribute('role', 'listbox');
    list.hidden = true;

    function close() {
      list.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      document.removeEventListener('click', onDoc, true);
    }
    function open() {
      list.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      document.addEventListener('click', onDoc, true);
    }
    function onDoc(e) {
      if (!wrap.contains(e.target)) close();
    }

    Array.prototype.forEach.call(select.options, function (opt) {
      var li = document.createElement('li');
      li.className = 'ft-sort__option';
      li.setAttribute('role', 'option');
      li.tabIndex = 0;
      li.textContent = opt.textContent;
      if (opt.selected) {
        li.setAttribute('aria-selected', 'true');
        current.textContent = PREFIX + opt.textContent;
      }
      function choose() {
        if (select.value !== opt.value) {
          select.value = opt.value;
          select.dispatchEvent(new Event('input', { bubbles: true }));
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
        current.textContent = PREFIX + opt.textContent;
        Array.prototype.forEach.call(list.children, function (c) {
          c.removeAttribute('aria-selected');
        });
        li.setAttribute('aria-selected', 'true');
        close();
        button.focus();
      }
      li.addEventListener('click', choose);
      li.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          choose();
        } else if (e.key === 'ArrowDown' && li.nextElementSibling) {
          e.preventDefault();
          li.nextElementSibling.focus();
        } else if (e.key === 'ArrowUp' && li.previousElementSibling) {
          e.preventDefault();
          li.previousElementSibling.focus();
        } else if (e.key === 'Escape') {
          close();
          button.focus();
        }
      });
      list.appendChild(li);
    });

    button.addEventListener('click', function (e) {
      e.preventDefault();
      if (list.hidden) {
        open();
        var sel = list.querySelector('[aria-selected="true"]') || list.firstElementChild;
        if (sel) sel.focus();
      } else {
        close();
      }
    });
    button.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });

    select.classList.add('ft-sort__native');
    var parent = select.parentNode; // .select wrapper
    parent.appendChild(wrap);
    wrap.appendChild(button);
    wrap.appendChild(list);
  }

  function enhanceAll() {
    var nodes = document.querySelectorAll('select[name="sort_by"]:not([data-ft-enhanced])');
    Array.prototype.forEach.call(nodes, enhance);
  }

  function init() {
    enhanceAll();
    var scheduled = false;
    var obs = new MutationObserver(function () {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(function () {
        scheduled = false;
        enhanceAll();
      });
    });
    obs.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
