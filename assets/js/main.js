!(function($) {
  "use strict";

  // Preloader
  $(window).on('load', function() {
    if ($('#preloader').length) {
      $('#preloader').delay(100).fadeOut('slow', function() {
        $(this).remove();
      });
    }
  });

  // Hero typed
  if ($('.typed').length) {
    var typed_strings = $(".typed").data('typed-items');
    typed_strings = typed_strings.split(',')
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  // Smooth scroll for the navigation menu and links with .scrollto classes
  function closeMobileNav() {
    $('body').removeClass('mobile-nav-active');
    $('.mobile-nav-toggle').attr('aria-expanded', 'false')
      .find('i').removeClass('icofont-close').addClass('icofont-navigation-menu');
  }

  $(document).on('click', '.nav-menu a, .scrollto', function(e) {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      var target = $(this.hash);
      if (target.length) {
        e.preventDefault();

        var scrollto = target.offset().top;

        $('html, body').animate({
          scrollTop: scrollto
        }, 1500, 'easeInOutExpo');

        if ($(this).parents('.nav-menu, .mobile-nav').length) {
          $('.nav-menu .active, .mobile-nav .active').removeClass('active');
          $(this).closest('li').addClass('active');
        }

        if ($('body').hasClass('mobile-nav-active')) {
          closeMobileNav();
        }
        return false;
      }
    }
  });

  // Activate smooth scroll on page load with hash links in the url
  $(document).ready(function() {
    if (window.location.hash) {
      var initial_nav = window.location.hash;
      var target = document.getElementById(initial_nav.slice(1));
      if (target && !target.matches('.portfolio-group-heading h3')) {
        var scrollto = $(target).offset().top;
        $('html, body').animate({
          scrollTop: scrollto
        }, 1500, 'easeInOutExpo');
      }
    }
  });

  $(document).on('click', '.mobile-nav-toggle', function(e) {
    $('body').toggleClass('mobile-nav-active');
    $(this).attr('aria-expanded', $('body').hasClass('mobile-nav-active') ? 'true' : 'false');
    $('.mobile-nav-toggle i').toggleClass('icofont-navigation-menu icofont-close');
  });

  $(document).click(function(e) {
    var container = $(".mobile-nav-toggle");
    if (!container.is(e.target) && container.has(e.target).length === 0) {
      if ($('body').hasClass('mobile-nav-active')) {
        closeMobileNav();
      }
    }
  });

  $(document).on('keydown', function(e) {
    if (e.key === 'Escape' && $('body').hasClass('mobile-nav-active')) {
      closeMobileNav();
      $('.mobile-nav-toggle').trigger('focus');
    }
  });

  $(window).on('resize', function() {
    if (window.innerWidth >= 992) closeMobileNav();
  });

  // Navigation active state on scroll
  var nav_sections = $('section');
  var main_nav = $('.nav-menu, #mobile-nav');

  $(window).on('scroll', function() {
    var cur_pos = $(this).scrollTop() + 300;

    nav_sections.each(function() {
      var top = $(this).offset().top,
        bottom = top + $(this).outerHeight();

      if (cur_pos >= top && cur_pos <= bottom) {
        if (cur_pos <= bottom) {
          main_nav.find('li').removeClass('active');
        }
        main_nav.find('a[href="#' + $(this).attr('id') + '"]').parent('li').addClass('active');
      }
      if (cur_pos < 200) {
        $(".nav-menu ul:first li:first").addClass('active');
      }
    });
  });

  // Back to top button
  $(window).scroll(function() {
    if ($(this).scrollTop() > 100) {
      $('.back-to-top').fadeIn('slow');
    } else {
      $('.back-to-top').fadeOut('slow');
    }
  });

  $('.back-to-top').click(function() {
    $('html, body').animate({
      scrollTop: 0
    }, 1500, 'easeInOutExpo');
    return false;
  });

  // jQuery counterUp
  $('[data-toggle="counter-up"]').counterUp({
    delay: 10,
    time: 1000
  });

  // Skills section
  $('.skills-content').waypoint(function() {
    $('.progress .progress-bar').each(function() {
      $(this).css("width", $(this).attr("aria-valuenow") + '%');
    });
  }, {
    offset: '80%'
  });

  // Init AOS
  function aos_init() {
    AOS.init({
      duration: 1000,
      once: true
    });
  }

  const portfolio = document.getElementById('portfolio');
  if (portfolio) {
    const portfolioNav = portfolio.querySelector('.portfolio-nav');
    const categoryLinks = portfolioNav.querySelectorAll('a');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const dialog = portfolio.querySelector('.portfolio-dialog');
    const galleryImage = dialog.querySelector('.portfolio-gallery img');
    const galleryVideo = dialog.querySelector('.portfolio-gallery video');
    const galleryCaption = dialog.querySelector('.portfolio-gallery figcaption');
    const galleryControls = dialog.querySelector('.portfolio-gallery-controls');
    const galleryOriginal = dialog.querySelector('.portfolio-gallery-original');
    let galleryItems = [];
    let galleryIndex = 0;
    let detailsButton;

    function updatePortfolioNav() {
      const hash = window.location.hash;
      const currentCategory = !hash || hash === '#portfolio' ? categoryLinks[0].hash : hash;
      categoryLinks.forEach(function(link) {
        if (link.hash === currentCategory) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    portfolioNav.addEventListener('click', function(event) {
      const link = event.target.closest('a');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const heading = document.getElementById(link.hash.slice(1));
      event.preventDefault();
      if (window.location.hash !== link.hash) {
        history.pushState(null, '', link.hash);
      }
      updatePortfolioNav();
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
    });

    window.addEventListener('hashchange', updatePortfolioNav);
    updatePortfolioNav();

    categoryLinks.forEach(function(link) {
      const heading = document.getElementById(link.hash.slice(1));
      const group = heading.closest('.portfolio-group');
      const count = group.querySelectorAll('.portfolio-card').length;
      const countText = count + (count === 1 ? ' project' : ' projects');
      const groupCount = group.querySelector('[data-project-count]');
      const badge = link.querySelector('.portfolio-nav-count');
      const label = link.querySelector('.portfolio-nav-label').textContent;

      groupCount.textContent = countText;
      groupCount.hidden = false;
      badge.textContent = count;
      badge.hidden = false;
      link.setAttribute('aria-label', label + ', ' + countText);
    });

    function unloadGalleryVideo() {
      if (galleryVideo.hasAttribute('src')) {
        galleryVideo.removeAttribute('src');
        galleryVideo.load();
      }
    }

    function showGalleryItem() {
      const item = galleryItems[galleryIndex];
      const isVideo = item.hasAttribute('data-gallery-video');
      galleryImage.hidden = isVideo;
      galleryVideo.hidden = !isVideo;

      if (isVideo) {
        galleryVideo.src = item.href;
      } else {
        unloadGalleryVideo();
        galleryImage.alt = item.textContent;
        galleryImage.src = item.href;
      }

      galleryOriginal.href = item.href;
      galleryOriginal.textContent = isVideo ? 'Open video' : 'Open full-size screenshot';
      galleryCaption.textContent = galleryItems.length === 1
        ? item.textContent
        : (galleryIndex + 1) + ' / ' + galleryItems.length + ' · ' + item.textContent;
    }

    portfolio.addEventListener('click', function(event) {
      const button = event.target.closest('[data-project-details]');
      if (!button) return;

      const card = button.closest('.portfolio-card');
      detailsButton = button;
      dialog.querySelector('.portfolio-dialog-group').textContent = card.closest('.portfolio-group').querySelector('h3').textContent;
      dialog.querySelector('#portfolio-dialog-title').textContent = card.querySelector('h4').textContent;
      dialog.querySelector('#portfolio-dialog-description').textContent = card.querySelector('.portfolio-description').textContent;
      dialog.querySelector('.portfolio-dialog-visit').href = card.querySelector('.portfolio-visit').href;
      galleryItems = Array.from(card.querySelectorAll('.portfolio-screenshots a'));
      galleryIndex = 0;
      galleryControls.hidden = galleryItems.length < 2;
      showGalleryItem();
      dialog.showModal();
      dialog.scrollTop = 0;
      document.body.classList.add('portfolio-dialog-open');
    });

    galleryControls.addEventListener('click', function(event) {
      const button = event.target.closest('[data-gallery-step]');
      if (!button) return;

      const step = Number(button.dataset.galleryStep);
      galleryIndex = (galleryIndex + step + galleryItems.length) % galleryItems.length;
      showGalleryItem();
    });

    dialog.addEventListener('click', function(event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', function() {
      unloadGalleryVideo();
      document.body.classList.remove('portfolio-dialog-open');
      detailsButton.focus({ preventScroll: true });
    });
  }

  $(window).on('load', aos_init);

  // Testimonials carousel (uses the Owl Carousel library)
  $(".testimonials-carousel").owlCarousel({
    autoplay: true,
    dots: true,
    loop: true,
    items: 1
  });

  // Portfolio details carousel
  $(".portfolio-details-carousel").owlCarousel({
    autoplay: true,
    dots: true,
    loop: true,
    items: 1
  });

})(jQuery);
