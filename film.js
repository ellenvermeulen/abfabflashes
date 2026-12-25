// Speelt een YouTube-film pas af na een klik. Tot die tijd is er geen contact met YouTube.
document.querySelectorAll('[data-film]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    if (location.protocol === 'file:') return; // op je eigen computer: open YouTube zelf
    e.preventDefault();
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.film + '?autoplay=1&rel=0';
    f.title = link.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    var vak = document.createElement('div');
    vak.className = 'film';
    vak.appendChild(f);
    link.replaceWith(vak);
  });
});
