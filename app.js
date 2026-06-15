document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  const header = document.getElementById('main-header');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const listForm = document.getElementById('list-form');
  const feedback = document.getElementById('form-feedback');

  function setMobileMenu(isOpen) {
    if (!navMenu || !mobileMenuToggle) {
      return;
    }

    navMenu.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');

    const icon = mobileMenuToggle.querySelector('i');
    if (icon) {
      icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
    }

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  function updateActiveLink() {
    const headerOffset = header ? header.offsetHeight + 28 : 140;
    const scrollPos = window.scrollY + headerOffset;
    const sections = document.querySelectorAll('section[id]');

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }

    updateActiveLink();
  });

  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      setMobileMenu(!navMenu.classList.contains('open'));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 1040) {
        setMobileMenu(false);
      }
    });
  });

  document.addEventListener('click', (event) => {
    if (!navMenu || !mobileMenuToggle) {
      return;
    }

    const clickInsideMenu = navMenu.contains(event.target);
    const clickOnToggle = mobileMenuToggle.contains(event.target);

    if (window.innerWidth <= 1040 && !clickInsideMenu && !clickOnToggle) {
      setMobileMenu(false);
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1040) {
      setMobileMenu(false);
    }
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    textarea.remove();
  }

  if (listForm) {
    listForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const name = document.getElementById('customer-name').value.trim();
      const occasion = document.getElementById('occasion').value;
      const interest = document.getElementById('interest').value;
      const size = document.getElementById('size').value.trim();
      const notes = document.getElementById('notes').value.trim();

      if (!name || !occasion || !interest) {
        if (feedback) {
          feedback.textContent = 'Preencha nome, ocasião e o que procura.';
        }
        return;
      }

      const message =
        `Lista para visita à Calçare Urupês\n\n` +
        `Nome: ${name}\n` +
        `Ocasião: ${occasion}\n` +
        `Procura por: ${interest}\n` +
        `Numeração/preferência: ${size || 'A conferir na loja'}\n` +
        `Observações: ${notes || 'Sem observações'}\n\n` +
        `Endereço: Rua Barão do Rio Branco, 370 - Urupês, SP`;

      try {
        await copyText(message);
        if (feedback) {
          feedback.textContent = 'Lista copiada. Agora é só usar como referência na visita.';
        }
      } catch (error) {
        if (feedback) {
          feedback.textContent = 'Não foi possível copiar automaticamente. Selecione e copie as informações preenchidas.';
        }
      }
    });
  }

  updateActiveLink();
});
