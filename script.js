$(function () {
  $('#year').text(new Date().getFullYear());

  $('.menu-toggle').on('click', function () {
    const isOpen = $('.nav').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', isOpen ? 'true' : 'false');
  });

  $('.nav a').on('click', function () {
    $('.nav').removeClass('open');
    $('.menu-toggle').attr('aria-expanded', 'false');
  });
});
