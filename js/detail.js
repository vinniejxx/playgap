/* 游隙 PLAYGAP · 游戏详情渲染（固定数据，不做个性化推荐） */
(function () {
  'use strict';

  var data = window.PLAYGAP_DATA;
  if (!data) return;

  var games = data.games || [];
  var themes = data.themes || [];
  var editors = data.editors || [];
  var params = new URLSearchParams(location.search);
  var id = params.get('id') || 'tundra-post';
  var game = games.find(function (item) { return item.id === id; });

  var error = document.getElementById('detail-error');
  var article = document.getElementById('game-detail');

  function text(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value == null ? '' : String(value);
  }

  var altMap = {
    'starport-embers': '深蓝星港与橙色落日下的信号塔，原创封面',
    'tundra-post': '雪原上的邮差与红色围巾，原创封面',
    'paper-galaxy': '深蓝背景中的折纸三角与金色轨道，原创封面',
    'echoes-in-blue': '深海底的潜艇与声呐光圈，原创封面',
    'courtyard-afternoon': '拱窗、绿植与午后的庭院，原创封面',
    'cogs-and-wheat': '齿轮、麦穗与赭色田野，原创封面',
    'two-step': '两个人沿着珊瑚色缎带跳舞，原创封面',
    'midnight-convenience': '夜色里的便利店橱窗与猫，原创封面',
    'mountain-letter': '雾色山路上的一封信，原创封面',
    'pier-seven': '码头、水面与红色信号灯，原创封面',
    'tiny-orbit': '轨道上的小星球与手绘轨迹，原创封面',
    'before-dinner': '飞起的餐盘与厨房餐桌，原创封面'
  };

  if (!game) {
    if (article) article.hidden = true;
    if (error) error.hidden = false;
    text('breadcrumb-current', '未找到游戏');
    document.title = '没有找到这款游戏｜游隙 PLAYGAP';
    return;
  }

  var editor = editors.find(function (item) { return item.id === game.editorId; }) || editors[0];
  var themeId = game.themeIds && game.themeIds[0];

  document.title = game.title + '｜游隙 PLAYGAP';
  var meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute('content', game.title + '：' + game.tagline + ' 编辑推荐理由、适合与不适合、内容提示与同主题推荐。');
  }

  var cover = document.getElementById('game-cover');
  if (cover) {
    cover.src = 'images/covers/' + game.cover;
    cover.alt = altMap[game.id] || (game.title + '原创封面');
  }
  text('cover-caption', '原创封面 / 虚构作品');
  text('breadcrumb-current', game.title);
  text('game-kicker', "EDITOR'S PICK / NO. " + String(game.sortOrder || 0).padStart(2, '0'));
  text('game-title', game.title);
  text('game-title-en', game.titleEn);
  text('game-tagline', game.tagline);
  text('game-summary', game.summary);

  var tags = document.getElementById('tag-list');
  if (tags) {
    tags.textContent = '';
    var tagValues = game.genres.concat(game.platforms, [game.duration, game.players]);
    tagValues.forEach(function (value) {
      var li = document.createElement('li');
      li.className = 'tag';
      li.textContent = value;
      tags.appendChild(li);
    });
  }

  text('spec-genres', game.genres.join(' / '));
  text('spec-duration', game.duration);
  text('spec-platforms', game.platforms.join(' / '));
  text('spec-players', game.players);
  text('spec-language', game.language);
  text('spec-difficulty', game.difficulty);
  text('spec-notes', game.contentNotes);
  var date = document.getElementById('spec-date');
  if (date) {
    date.textContent = game.addedAt;
    date.setAttribute('datetime', game.addedAt);
  }

  var themeLink = document.getElementById('theme-link');
  if (themeLink) {
    themeLink.href = 'features.html#' + (themeId || 'gentle');
    themeLink.textContent = '查看同主题专题 →';
  }
  text('trust-line', '编辑试玩后收录 · 最近复核 ' + game.addedAt + ' · 无商业合作');

  text('editor-quote', '“' + game.editorQuote + '”');
  text('editor-why', game.why);
  text('editor-name', editor ? editor.name : '游隙编辑');
  text('editor-role', editor ? editor.role : '编辑');
  var avatar = document.getElementById('editor-avatar');
  if (avatar && editor) {
    avatar.src = 'images/editors/' + editor.avatar;
    avatar.alt = editor.name + '的插画头像';
  }

  function fillList(id, items) {
    var list = document.getElementById(id);
    if (!list) return;
    list.textContent = '';
    items.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    });
  }
  fillList('suitable-list', game.suitableFor);
  fillList('not-suitable-list', game.notSuitableFor);

  var facts = document.getElementById('facts-body');
  if (facts) {
    facts.textContent = '';
    [
      ['怎么玩', game.highlights.join(' · ') + '；无强制战斗与计时。'],
      ['单次时长', game.duration + '；可按自己的节奏安排。'],
      ['平台与语言', game.platforms.join(' / ') + '；' + game.language],
      ['内容提示', game.contentNotes || '无。']
    ].forEach(function (row) {
      var tr = document.createElement('tr');
      var th = document.createElement('th');
      th.setAttribute('scope', 'row');
      th.textContent = row[0];
      var td = document.createElement('td');
      td.textContent = row[1];
      tr.appendChild(th);
      tr.appendChild(td);
      facts.appendChild(tr);
    });
  }
  text('facts-caption', '游戏信息 / ' + game.title);
  text('content-note', '内容提示：' + (game.contentNotes || '无。'));

  var related = games.filter(function (item) {
    return item.id !== game.id && item.themeIds.some(function (tid) {
      return game.themeIds.indexOf(tid) !== -1;
    });
  });
  if (related.length < 3) {
    games.forEach(function (item) {
      if (item.id !== game.id && related.indexOf(item) === -1 && related.length < 3) related.push(item);
    });
  }
  related = related.slice(0, 3);

  var relatedGrid = document.getElementById('related-grid');
  if (relatedGrid) {
    relatedGrid.textContent = '';
    related.forEach(function (item) {
      var li = document.createElement('li');
      li.className = 'related-card';
      var link = document.createElement('a');
      link.href = 'game-detail.html?id=' + item.id;
      var img = document.createElement('img');
      img.src = 'images/covers/' + item.cover;
      img.alt = altMap[item.id] || (item.title + '原创封面');
      img.width = 900;
      img.height = 1200;
      img.loading = 'lazy';
      link.appendChild(img);
      var body = document.createElement('div');
      var h3 = document.createElement('h3');
      var titleLink = document.createElement('a');
      titleLink.href = 'game-detail.html?id=' + item.id;
      titleLink.textContent = item.title;
      h3.appendChild(titleLink);
      var p = document.createElement('p');
      p.textContent = item.genres[0] + ' · ' + item.duration;
      body.appendChild(h3);
      body.appendChild(p);
      li.appendChild(link);
      li.appendChild(body);
      relatedGrid.appendChild(li);
    });
  }
})();
