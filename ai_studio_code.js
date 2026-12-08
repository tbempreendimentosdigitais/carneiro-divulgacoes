(function () {
  'use strict';

  document.documentElement.classList.add('js-ready');

  var header = document.getElementById('topo');
  var menuToggle = document.getElementById('menu-toggle');
  var navMenu = document.getElementById('nav-menu');
  var navLinks = document.querySelectorAll('.site-nav a');
  var sections = document.querySelectorAll('main section[id]');

  // Controle do menu mobile
  function closeMenu() {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu de navegação');
  }

  function openMenu() {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Fechar menu de navegação');
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      var isOpen = navMenu.classList.contains('is-open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    document.addEventListener('click', function (event) {
      if (
        navMenu.classList.contains('is-open') &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Destaque do cabeçalho e seção ativa durante a rolagem
  function onScroll() {
    var scrollPos = window.scrollY || window.pageYOffset;

    if (header) {
      if (scrollPos > 16) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    var currentId = 'inicio';
    var offset = (header ? header.offsetHeight : 80) + 40;

    sections.forEach(function (section) {
      var top = section.offsetTop - offset;
      if (scrollPos >= top) {
        currentId = section.getAttribute('id');
      }
    });

    document.querySelectorAll('.nav-link').forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === '#' + currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Revelação leve de elementos ao entrar na tela
  var revealElements = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // Botão para copiar e-mail com retorno real ao usuário
  var copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    var defaultText = copyBtn.textContent;
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email');
      if (!email) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.textContent = 'E-mail copiado!';
          setTimeout(function () {
            copyBtn.textContent = defaultText;
          }, 2500);
        });
      } else {
        var tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        copyBtn.textContent = 'E-mail copiado!';
        setTimeout(function () {
          copyBtn.textContent = defaultText;
        }, 2500);
      }
    });
  }
})();