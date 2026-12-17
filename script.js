$(function () {
  $('#year').text(new Date().getFullYear());

  // Mobile menu
  $('#menu').on('click', function () {
    const open = $('nav').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', open);
  });

  // Show or hide experience details
  $('.toggle').on('click', function () {
    const list = $(this).closest('article').find('ul');
    const open = $(this).attr('aria-expanded') !== 'true';
    $(this).attr('aria-expanded', open);
    list.stop(true, true).slideToggle(200);
  });

  // Contact form validation, then open the visitor's email app
  $('#contact').on('submit', function (e) {
    e.preventDefault();
    const name = $('#n').val().trim();
    const email = $('#e').val().trim();
    const msg = $('#m').val().trim();
    if (!name || !msg || !/^\S+@\S+\.\S+$/.test(email)) {
      $('#status').text('Enter your name, a valid email and a message.');
      return;
    }
    $('#status').text('Opening your email app. Press send there to deliver it.');
    location.href = 'mailto:absumanandab@gmail.com?subject=' +
      encodeURIComponent('Message from ' + name) +
      '&body=' + encodeURIComponent(msg + '\n\nReply to: ' + email);
  });
});
