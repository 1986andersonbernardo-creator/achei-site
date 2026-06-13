
// ============================================================
//  DOM READY - Aguarda carregamento completo da página
//  ============================================================
document.addEventListener('DOMContentLoaded', function () {
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initFaqAccordion();
  initForm();
  initModal();
});

// ============================================================
//  NAVBAR - Efeito de scroll e transparência
//  ============================================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  window.addEventListener('scroll', function () {
    const currentScroll = window.pageYOffset;

    // Adiciona/remove classe de scroll
    if (currentScroll > 50) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

// ============================================================
//  MOBILE MENU - Hamburger toggle
//  ============================================================
function initMobileMenu() {
  const hamburger = document.querySelector('.navbar__hamburger');
  const mobileMenu = document.querySelector('.navbar__mobile');
  const mobileLinks = document.querySelectorAll('.navbar__mobile-link, .navbar__mobile-cta');

  if (!hamburger || !mobileMenu) return;

  // Abre/fecha o menu ao clicar no hamburger
  hamburger.addEventListener('click', function () {
    const isOpen = hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
    mobileMenu.setAttribute('aria-hidden', !isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Fecha o menu ao clicar em um link
  mobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  // Fecha o menu ao redimensionar para desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
}

// ============================================================
//  SCROLL ANIMATIONS - AOS custom (sem dependências)
//  ============================================================
function initScrollAnimations() {
  const elements = document.querySelectorAll('[data-aos]');

  if (elements.length === 0) return;

  // Intersection Observer para animações de scroll
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        // Para de observar após animar
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  elements.forEach(function (el) {
    observer.observe(el);
  });

  // Animação da barra de urgência quando visível
  const urgencyBar = document.querySelector('.urgency__bar-fill');
  if (urgencyBar) {
    const barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          urgencyBar.style.animation = 'barFill 1.5s ease-out forwards';
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    barObserver.observe(urgencyBar);
  }
}

// ============================================================
//  FAQ ACCORDION
//  ============================================================
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq__item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq__question');
    const answer = item.querySelector('.faq__answer');

    if (!question || !answer) return;

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Fecha todos os itens
      faqItems.forEach(function (otherItem) {
        otherItem.classList.remove('open');
        otherItem.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
        otherItem.querySelector('.faq__answer').setAttribute('aria-hidden', 'true');
      });

      // Abre o item clicado se estava fechado
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
        answer.setAttribute('aria-hidden', 'false');
        // Ajusta a altura máxima para animação suave
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

// ============================================================
//  WHATSAPP MASK - Formatação automática
//  ============================================================
function initWhatsAppMask() {
  const whatsappInput = document.getElementById('whatsapp');
  if (!whatsappInput) return;

  whatsappInput.addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, ''); // Remove não-dígitos

    // Limita a 11 dígitos (DDD + número)
    if (value.length > 11) {
      value = value.slice(0, 11);
    }

    // Aplica a máscara: (XX) XXXXX-XXXX
    if (value.length <= 2) {
      value = value.length > 0 ? '(' + value : value;
    } else if (value.length <= 7) {
      value = '(' + value.slice(0, 2) + ') ' + value.slice(2);
    } else {
      value = '(' + value.slice(0, 2) + ') ' + value.slice(2, 7) + '-' + value.slice(7);
    }

    e.target.value = value;
  });

  // Impede digitação de letras
  whatsappInput.addEventListener('keydown', function (e) {
    const key = e.key;
    // Permite: Backspace, Delete, Tab, Escape, Enter, setas, Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
    const allowedKeys = [
      'Backspace', 'Delete', 'Tab', 'Escape', 'Enter',
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
      'Home', 'End'
    ];

    if (allowedKeys.includes(key)) return;
    if (e.ctrlKey || e.metaKey) return;

    // Bloqueia teclas não numéricas
    if (!/^[0-9]$/.test(key)) {
      e.preventDefault();
    }
  });
}

// ============================================================
//  VALIDAÇÃO DE FORMULÁRIO
//  ============================================================
function initFormValidation() {
  const form = document.getElementById('cadastroForm');
  if (!form) return null;

  // Referências dos campos
  const fields = {
    nome: {
      element: document.getElementById('nome'),
      error: document.getElementById('nomeError')
    },
    whatsapp: {
      element: document.getElementById('whatsapp'),
      error: document.getElementById('whatsappError')
    },
    cidade: {
      element: document.getElementById('cidade'),
      error: document.getElementById('cidadeError')
    },
    profissao: {
      element: document.getElementById('profissao'),
      error: document.getElementById('profissaoError')
    }
  };

  // Valida um campo específico
  function validateField(fieldName) {
    const field = fields[fieldName];
    if (!field || !field.element) return true;

    const value = field.element.value.trim();
    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
      case 'nome':
        if (!value) {
          isValid = false;
          errorMessage = 'Por favor, informe seu nome completo.';
        } else if (value.length < 3) {
          isValid = false;
          errorMessage = 'Nome deve ter pelo menos 3 caracteres.';
        } else if (value.split(' ').length < 2) {
          isValid = false;
          errorMessage = 'Por favor, informe seu nome e sobrenome.';
        }
        break;

      case 'whatsapp':
        const digits = value.replace(/\D/g, '');
        if (!value) {
          isValid = false;
          errorMessage = 'Por favor, informe seu WhatsApp.';
        } else if (digits.length < 10 || digits.length > 11) {
          isValid = false;
          errorMessage = 'WhatsApp inválido. Informe DDD + número.';
        }
        break;

      case 'cidade':
        if (!value) {
          isValid = false;
          errorMessage = 'Por favor, informe sua cidade.';
        } else if (value.length < 3) {
          isValid = false;
          errorMessage = 'Cidade deve ter pelo menos 3 caracteres.';
        }
        break;

      case 'profissao':
        if (!value) {
          isValid = false;
          errorMessage = 'Por favor, selecione sua profissão.';
        }
        break;
    }

    // Atualiza UI
    field.element.classList.toggle('error', !isValid);
    if (field.error) {
      field.error.textContent = errorMessage;
    }

    return isValid;
  }

  // Adiciona eventos de validação em tempo real
  Object.keys(fields).forEach(function (fieldName) {
    const field = fields[fieldName];
    if (!field.element) return;

    field.element.addEventListener('blur', function () {
      validateField(fieldName);
    });

    field.element.addEventListener('input', function () {
      // Remove erro enquanto digita
      if (field.element.classList.contains('error')) {
        validateField(fieldName);
      }
    });
  });

  // Inicializa máscara do WhatsApp
  initWhatsAppMask();

  return { fields, validateField, validateAll: function () {
    let allValid = true;
    Object.keys(fields).forEach(function (fieldName) {
      if (!validateField(fieldName)) {
        allValid = false;
      }
    });
    return allValid;
  }};
}

// ============================================================
//  FORMULÁRIO PRINCIPAL - Submissão com Firebase
//  ============================================================
function initForm() {
  const form = document.getElementById('cadastroForm');
  const submitBtn = document.getElementById('submitBtn');
  if (!form || !submitBtn) return;

  // Inicializa validação
  const validation = initFormValidation();
  if (!validation) return;

  // Evento de submit
  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Valida todos os campos
    if (!validation.validateAll()) {
      // Foca no primeiro campo com erro
      const firstError = form.querySelector('.form-input.error');
      if (firstError) {
        firstError.focus();
      }
      return;
    }

    // Desabilita o botão e mostra loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner"></span> Cadastrando...';

    try {
      // Prepara os dados
      const dados = {
        nome: document.getElementById('nome').value.trim(),
        whatsapp: document.getElementById('whatsapp').value.trim(),
        cidade: document.getElementById('cidade').value.trim(),
        profissao: document.getElementById('profissao').value.trim()
      };

      // Verifica se o WhatsApp já está cadastrado
      const whatsappExiste = await verificarWhatsappExistente(dados.whatsapp);
      if (whatsappExiste) {
        // Mostra toast de erro
        showToast('Este WhatsApp já está cadastrado! Você já faz parte dos Profissionais Fundadores.', 'error');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '🔥 Quero Receber Clientes';
        return;
      }

      // Salva no Firestore
      await salvarProfissional(dados);

      // Limpa o formulário
      form.reset();

      // Remove estados de erro
      document.querySelectorAll('.form-input.error').forEach(function (el) {
        el.classList.remove('error');
      });
      document.querySelectorAll('.form-error').forEach(function (el) {
        el.textContent = '';
      });

      // Abre modal de sucesso
      openSuccessModal();

      // Mensagem de sucesso via toast também
      showToast('✅ Cadastro realizado com sucesso!', 'success');

    } catch (error) {
      console.error('Erro ao cadastrar:', error);

      // Tratamento de erros específicos
      let errorMessage = 'Ocorreu um erro ao cadastrar. Tente novamente.';

      if (error.code === 'permission-denied') {
        errorMessage = 'Erro de permissão. Entre em contato com o suporte.';
      } else if (error.code === 'unavailable') {
        errorMessage = 'Serviço temporariamente indisponível. Tente novamente em instantes.';
      } else if (error.message) {
        errorMessage = error.message;
      }

      showToast('❌ ' + errorMessage, 'error');
    } finally {
      // Reabilita o botão
      submitBtn.disabled = false;
      submitBtn.innerHTML = '🔥 Quero Receber Clientes';
    }
  });
}

// ============================================================
//  MODAL DE SUCESSO
//  ============================================================
function initModal() {
  const modal = document.getElementById('successModal');
  const closeBtn = document.getElementById('modalClose');

  if (!modal || !closeBtn) return;

  // Fecha ao clicar no X
  closeBtn.addEventListener('click', function () {
    closeSuccessModal();
  });

  // Fecha ao clicar fora do modal
  modal.addEventListener('click', function (e) {
    if (e.target === modal) {
      closeSuccessModal();
    }
  });

  // Fecha ao apertar ESC
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeSuccessModal();
    }
  });
}

function openSuccessModal() {
  const modal = document.getElementById('successModal');
  if (!modal) return;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  // Gera confetes
  createConfetti();
}

function closeSuccessModal() {
  const modal = document.getElementById('successModal');
  if (!modal) return;

  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

// ============================================================
//  CONFETTI - Efeito visual comemorativo
//  ============================================================
function createConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;

  // Limpa confetes anteriores
  container.innerHTML = '';

  const colors = [
    '#FF6B35', '#FF8C5A', '#FFB088',
    '#0A0A23', '#34C759', '#FFD60A',
    '#FF3B30', '#5E5CE6', '#FFD60A'
  ];

  const totalPieces = 60;

  for (let i = 0; i < totalPieces; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';

    // Propriedades aleatórias
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const size = 6 + Math.random() * 8;
    const duration = 2 + Math.random() * 3;
    const delay = Math.random() * 1.5;
    const rotation = Math.random() * 360;
    const borderRadius = Math.random() > 0.5 ? '50%' : '2px';

    piece.style.cssText = [
      'left: ' + left + '%',
      'top: -10px',
      'width: ' + size + 'px',
      'height: ' + size * (0.5 + Math.random()) + 'px',
      'background: ' + color,
      'border-radius: ' + borderRadius,
      'animation-duration: ' + duration + 's',
      'animation-delay: ' + delay + 's',
      'transform: rotate(' + rotation + 'deg)',
      'opacity: 0.9'
    ].join('; ');

    container.appendChild(piece);
  }

  // Remove confetes após a animação
  setTimeout(function () {
    container.innerHTML = '';
  }, 5000);
}

// ============================================================
//  TOAST NOTIFICATION - Mensagens flutuantes
//  ============================================================
function showToast(message, type) {
  // Define tipo padrão
  type = type || 'success';

  // Remove toast existente se houver
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Cria o toast
  const toast = document.createElement('div');
  toast.className = 'toast toast--' + type;
  toast.textContent = message;
  toast.setAttribute('role', 'alert');

  document.body.appendChild(toast);

  // Força reflow para animar
  void toast.offsetWidth;

  // Mostra com animação
  requestAnimationFrame(function () {
    toast.classList.add('show');
  });

  // Remove após 4 segundos
  setTimeout(function () {
    toast.classList.remove('show');
    setTimeout(function () {
      toast.remove();
    }, 400);
  }, 4000);
}

// ============================================================
//  POLYFILL - Smooth scroll para navegadores antigos
//  ============================================================
// Suporte a scroll suave para links de âncora
document.addEventListener('click', function (e) {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;

  const targetId = link.getAttribute('href');
  if (targetId === '#') return;

  const target = document.querySelector(targetId);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
});

// ============================================================
//  PERFORMANCE - Lazy load de elementos off-screen
//  ============================================================
// Otimização: anima elementos já visíveis no load inicial
window.addEventListener('load', function () {
  // Dispara manualmente o observer de animações para elementos visíveis
  const aosElements = document.querySelectorAll('[data-aos]:not(.aos-animate)');
  aosElements.forEach(function (el) {
    const rect = el.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    if (isVisible) {
      el.classList.add('aos-animate');
    }
  });
});

// ============================================================
//  LOG DE INICIALIZAÇÃO
//  ============================================================
console.log('%c🔍 ACHEI App initialized', 'color: #FF6B35; font-weight: bold; font-size: 14px;');
console.log('%c🚀 Pronto para captar profissionais fundadores!', 'color: #0A0A23; font-size: 12px;');