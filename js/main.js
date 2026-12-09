(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }

  function make(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null && text !== '') n.textContent = text;
    return n;
  }

  function externalLink(label, url, cls) {
    var a = make('a', cls || '', label);
    a.href = url;
    if (/^https?:/.test(url)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }

  function researchCard(r) {
    var card = make('article', 'card');
    if (r.status) card.appendChild(make('span', 'badge', r.status));
    card.appendChild(make('h3', '', r.title));
    if (r.subtitle) card.appendChild(make('p', 'sub', r.subtitle));
    if (r.summary) card.appendChild(make('p', '', r.summary));
    var meta = make('ul', 'meta');
    (r.meta || []).forEach(function (m) { meta.appendChild(make('li', '', m)); });
    card.appendChild(meta);
    if (r.url) card.appendChild(externalLink('Read the paper', r.url));
    return card;
  }

  function timelineItem(x) {
    var li = make('li');
    li.appendChild(make('div', 'role', x.role));
    if (x.org) li.appendChild(make('div', 'org', x.org));
    if (x.period) li.appendChild(make('div', 'period', x.period));
    if (x.details) li.appendChild(make('p', 'details', x.details));
    return li;
  }

  function courseCard(c) {
    var card = make('article', 'card');
    card.appendChild(make('h3', '', c.title));
    var sub = [c.platform, c.period].filter(Boolean).join(' · ');
    if (sub) card.appendChild(make('p', 'sub', sub));
    if (c.description) card.appendChild(make('p', '', c.description));
    if (c.url) card.appendChild(externalLink('Watch or view', c.url));
    return card;
  }

  function fill(container, items, build) {
    container.replaceChildren();
    (items || []).forEach(function (item) { container.appendChild(build(item)); });
  }

  function render(data) {
    document.title = data.name + ' · ' + data.title;
    $('name').textContent = data.name;
    $('headline').textContent = data.headline;
    $('location').textContent = data.location;
    $('intro').textContent = data.intro;

    var addresses = data.emails || (data.email ? [data.email] : []);
    fill($('emails'), addresses, function (addr) {
      var a = make('a', 'btn', 'Email ' + addr);
      a.href = 'mailto:' + addr;
      return a;
    });

    fill($('interests'), data.interests, function (t) { return make('li', '', t); });
    fill($('languages'), data.languages, function (t) { return make('li', '', t); });
    fill($('links'), data.links, function (l) {
      var li = make('li');
      li.appendChild(externalLink(l.label, l.url));
      return li;
    });

    var yt = data.youtube || {};
    if (yt.url) {
      $('yt-hero').href = yt.url;
      $('yt-link').href = yt.url;
    }
    var videos = yt.videos || [];
    $('videos').hidden = videos.length === 0;
    fill($('videos'), videos, function (v) {
      var li = make('li');
      li.appendChild(externalLink(v.title, v.url));
      return li;
    });

    fill($('research-list'), data.research, researchCard);
    fill($('experience'), data.experience, timelineItem);
    fill($('education'), data.education, timelineItem);
    fill($('courses-list'), data.courses, courseCard);

    fill($('skills'), data.skills, function (s) {
      var box = make('div');
      box.appendChild(make('h4', '', s.area));
      var ul = make('ul');
      (s.items || []).forEach(function (i) { ul.appendChild(make('li', '', i)); });
      box.appendChild(ul);
      return box;
    });
  }

  function showError() {
    ['research-list', 'courses-list', 'skills'].forEach(function (id) {
      var n = $(id);
      if (n) n.replaceChildren(make('p', 'error', 'Content could not be loaded. Please try again later.'));
    });
  }

  $('year').textContent = new Date().getFullYear();

  fetch('data/site.json', { cache: 'no-cache' })
    .then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    })
    .then(render)
    .catch(function (err) {
      console.error('Could not load data/site.json:', err);
      showError();
    });
})();
