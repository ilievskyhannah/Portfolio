// design-system.html: write each color's real value under its swatch, in the theme being shown
(function () {
  var chips = document.querySelectorAll('.ds-swatch__chip');
  function hex(rgb) {
    var n = rgb.match(/[\d.]+/g);
    return n ? '#' + n.slice(0, 3).map(function (v) { return Math.round(v).toString(16).padStart(2, '0'); }).join('').toUpperCase() : rgb;
  }
  function update() {
    chips.forEach(function (chip) {
      chip.parentElement.querySelector('.ds-value').textContent = hex(getComputedStyle(chip).backgroundColor);
    });
  }
  update();
  new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
