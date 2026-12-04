document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a, .mobile-drawer .btn');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Lookbook category filter
  const filterPills = document.querySelectorAll('.filter-pill');
  const lookbookCards = document.querySelectorAll('.lookbook-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const selected = pill.getAttribute('data-category') || 'All';

      filterPills.forEach((btn) => btn.classList.remove('is-active'));
      pill.classList.add('is-active');

      lookbookCards.forEach((card) => {
        const cardCat = card.getAttribute('data-category');
        if (selected === 'All' || cardCat === selected) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // DM-to-Order builder
  const serviceSelect = document.getElementById('service-select');
  const occasionInput = document.getElementById('occasion-input');
  const colorInput = document.getElementById('color-input');
  const notesInput = document.getElementById('notes-input');
  const dmPreview = document.getElementById('dm-preview');
  const copyDmBtn = document.getElementById('copy-dm-btn');

  const updateDmPreview = () => {
    if (!dmPreview || !serviceSelect || !occasionInput || !colorInput || !notesInput) return;

    const lines = [
      'Namaste Swarna Boutique! 🌸',
      'I would like to place a custom inquiry:',
      `• Service: ${serviceSelect.value}`,
      `• Occasion: ${occasionInput.value.trim() || 'Wedding / Festive'}`,
    ];

    if (colorInput.value.trim()) {
      lines.push(`• Saree / Fabric Shade: ${colorInput.value.trim()}`);
    }
    if (notesInput.value.trim()) {
      lines.push(`• Design Notes: ${notesInput.value.trim()}`);
    }

    lines.push('Please share availability and estimate.');
    dmPreview.textContent = lines.join('\n');
  };

  [serviceSelect, occasionInput, colorInput, notesInput].forEach((el) => {
    if (el) {
      el.addEventListener('input', updateDmPreview);
      el.addEventListener('change', updateDmPreview);
    }
  });

  // "Request Similar" buttons on lookbook cards
  const inquireButtons = document.querySelectorAll('.inquire-btn');
  inquireButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetService = btn.getAttribute('data-service');
      const targetNote = btn.getAttribute('data-note');

      if (serviceSelect && targetService) {
        serviceSelect.value = targetService;
      }
      if (notesInput && targetNote) {
        notesInput.value = targetNote;
      }

      updateDmPreview();

      const orderSection = document.getElementById('order-dm');
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Copy DM button
  if (copyDmBtn && dmPreview) {
    const defaultLabel = copyDmBtn.innerHTML;
    copyDmBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(dmPreview.textContent || '');
        copyDmBtn.textContent = '✓ Message Copied!';
        setTimeout(() => {
          copyDmBtn.innerHTML = defaultLabel;
        }, 2500);
      } catch {
        // Fallback if clipboard API is unavailable
        const range = document.createRange();
        range.selectNodeContents(dmPreview);
        const selection = window.getSelection();
        if (selection) {
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }
    });
  }

  updateDmPreview();
});
