// All markup lives in index.html. Only update existing controls and their state.
jQuery(function ($) {
  const $navigation = $('#main-nav');
  const $menuButton = $('.menu-toggle');
  const $guideButton = $('.guide-toggle');
  const $guideMenu = $('#guide-menu');

  function setGuides(open) {
    $guideButton.attr('aria-expanded', String(open));
    $guideMenu.prop('hidden', !open);
  }

  function setNavigation(open) {
    $navigation.toggleClass('open', open);
    $menuButton.attr({
      'aria-expanded': String(open),
      'aria-label': open ? 'Close navigation' : 'Open navigation'
    });
    if (!open) setGuides(false);
  }

  $menuButton.on('click', function () {
    setNavigation(!$navigation.hasClass('open'));
  });

  $guideButton.on('click', function () {
    setGuides($guideMenu.prop('hidden'));
  });

  $('.nav a').on('click', function () {
    setNavigation(false);
  });

  $(document).on('click', function (event) {
    const $target = $(event.target);
    if (!$target.closest('.nav').length) setNavigation(false);
    else if (!$target.closest('.nav-menu').length) setGuides(false);
  });

  $(document).on('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (!$guideMenu.prop('hidden')) {
      setGuides(false);
      $guideButton.trigger('focus');
    } else if ($navigation.hasClass('open')) {
      setNavigation(false);
      $menuButton.trigger('focus');
    }
  });

  if (!window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver(function (entries) {
    $.each(entries, function (_, entry) {
      if (!entry.isIntersecting) return;
      $(entry.target).addClass('reveal-enter');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });

  $('.section-head, .panel, .rules').each(function () {
    observer.observe(this);
  });
});
