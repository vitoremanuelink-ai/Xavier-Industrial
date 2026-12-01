(function () {
  'use strict';
  var card = document.getElementById('xi-latest-post');
  if (!card) return;
  fetch('/api/instagram-latest', { headers: { Accept: 'application/json' } })
    .then(function (response) { if (!response.ok) throw new Error('Post indisponível'); return response.json(); })
    .then(function (post) {
      if (!post || !post.image || !/^https:\/\//.test(post.image) || !/^https:\/\/www\.instagram\.com\//.test(post.permalink)) return;
      var image = document.getElementById('xi-latest-post-image');
      image.onload = function () { card.hidden = false; };
      image.onerror = function () { card.hidden = true; };
      document.getElementById('xi-latest-post-link').href = post.permalink;
      document.getElementById('xi-latest-post-cta').href = post.permalink;
      document.getElementById('xi-latest-post-caption').textContent = post.caption || 'Confira a publicação da Xavier Industrial no Instagram.';
      var date = document.getElementById('xi-latest-post-date');
      if (post.timestamp && !isNaN(Date.parse(post.timestamp))) {
        date.dateTime = post.timestamp;
        date.textContent = '· ' + new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(post.timestamp));
      }
      document.getElementById('xi-latest-post-media').hidden = post.media_type !== 'VIDEO';
      image.src = post.image;
    })
    .catch(function () { card.hidden = true; });
})();
