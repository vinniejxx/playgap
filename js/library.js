/* 游隙 PLAYGAP · 游戏库筛选（纯前端，不记录偏好） */
(function () {
  'use strict';

  var form = document.getElementById('filter-form');
  var grid = document.getElementById('game-grid');
  if (!form || !grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.game-card'));
  var resultCount = document.getElementById('result-count');
  var filterCount = document.getElementById('filter-count');
  var resultsTitle = document.getElementById('results-title');
  var emptyState = document.getElementById('empty-state');
  var loadMore = document.getElementById('load-more');
  var search = document.getElementById('search');
  var sort = document.getElementById('sort');
  var state = { limit: 8 };

  function checkedValues(name) {
    return Array.prototype.map.call(
      form.querySelectorAll('input[name="' + name + '"]:checked'),
      function (input) { return input.value; }
    );
  }

  function matches(card, selected) {
    var title = (card.dataset.title || '').toLowerCase();
    var q = search.value.trim().toLowerCase();
    if (q && title.indexOf(q) === -1) return false;

    var groups = [
      ['genre', card.dataset.genres || ''],
      ['platform', card.dataset.platforms || ''],
      ['duration', card.dataset.duration || ''],
      ['mood', card.dataset.moods || '']
    ];

    return groups.every(function (pair) {
      var selectedValues = selected[pair[0]];
      if (!selectedValues.length) return true;
      var cardValues = pair[1].split(/\s+/);
      return selectedValues.some(function (value) {
        return cardValues.indexOf(value) !== -1;
      });
    });
  }

  function compare(a, b) {
    var mode = sort.value;
    if (mode === 'title') {
      return (a.dataset.title || '').localeCompare(b.dataset.title || '', 'zh-CN');
    }
    if (mode === 'added') {
      return (b.dataset.added || '').localeCompare(a.dataset.added || '');
    }
    return Number(a.dataset.order || 0) - Number(b.dataset.order || 0);
  }

  function updateUrl(selected) {
    var params = new URLSearchParams();
    var q = search.value.trim();
    if (q) params.set('q', q);
    Object.keys(selected).forEach(function (name) {
      selected[name].forEach(function (value) { params.append(name, value); });
    });
    if (sort.value !== 'editor') params.set('sort', sort.value);
    var base = location.pathname.split('/').pop() || 'library.html';
    var query = params.toString();
    try {
      history.replaceState(null, '', base + (query ? '?' + query : ''));
    } catch (error) {
      /* file:// 或受限环境不允许改地址时，筛选仍然生效 */
    }
  }

  function apply(options) {
    options = options || {};
    var selected = {
      genre: checkedValues('genre'),
      platform: checkedValues('platform'),
      duration: checkedValues('duration'),
      mood: checkedValues('mood')
    };
    var anySelected = Object.keys(selected).some(function (key) { return selected[key].length; });
    var hasSearch = search.value.trim() !== '';

    var visible = cards.filter(function (card) { return matches(card, selected); });
    visible.sort(compare);
    visible.forEach(function (card) { grid.appendChild(card); });
    cards.forEach(function (card) { card.hidden = true; });
    visible.slice(0, state.limit).forEach(function (card) { card.hidden = false; });

    resultCount.textContent = String(visible.length);
    filterCount.textContent = String(
      selected.genre.length + selected.platform.length + selected.duration.length + selected.mood.length + (hasSearch ? 1 : 0)
    );
    resultsTitle.textContent = (anySelected || hasSearch) ? '筛选结果' : '全部游戏';
    emptyState.hidden = visible.length !== 0;

    if (loadMore) {
      var remaining = Math.max(0, visible.length - state.limit);
      loadMore.hidden = remaining === 0;
      loadMore.textContent = '加载更多（还有 ' + remaining + ' 款）';
    }

    if (options.syncUrl !== false) updateUrl(selected);
  }

  function restoreFromUrl() {
    var params = new URLSearchParams(location.search);
    var q = params.get('q');
    if (q) search.value = q;

    ['genre', 'platform', 'duration', 'mood'].forEach(function (name) {
      params.getAll(name).forEach(function (value) {
        var inputs = form.querySelectorAll('input[name="' + name + '"]');
        var input = Array.prototype.find.call(inputs, function (item) { return item.value === value; });
        if (input) input.checked = true;
      });
    });

    var sortValue = params.get('sort');
    if (sortValue && ['editor', 'title', 'added'].indexOf(sortValue) !== -1) {
      sort.value = sortValue;
    }

    var hasFilter = Array.prototype.some.call(form.querySelectorAll('input[type="checkbox"]'), function (input) {
      return input.checked;
    }) || search.value.trim() !== '';
    state.limit = hasFilter ? 12 : 8;
  }

  form.addEventListener('change', function () {
    state.limit = 12;
    apply();
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    state.limit = 12;
    apply();
  });

  search.addEventListener('input', function () {
    state.limit = 12;
    apply();
  });

  if (loadMore) {
    loadMore.addEventListener('click', function () {
      state.limit += 4;
      apply({ syncUrl: false });
    });
  }

  restoreFromUrl();
  apply({ syncUrl: false });
})();
