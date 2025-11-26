document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ JS подключен — Pizzashop анимации активны');

  // 1️ Анимация появления секций при скролле (IntersectionObserver)
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('section, footer').forEach(sec => sectionObserver.observe(sec));

  // 2 Плавный скролл при клике на меню
  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // 3 Эффект "печатания" заголовка
  const h1 = document.querySelector('.home-text h1');
  if (h1) {
    const text = h1.textContent;
    h1.textContent = '';
    let i = 0;
    const type = () => {
      if (i < text.length) {
        h1.textContent += text.charAt(i);
        i++;
        setTimeout(type, 60);
      }
    };
    type();
  }

  // 4 Анимация кнопок при клике (Ripple Effect)
  document.querySelectorAll('.btn, .cat, .event-text button').forEach(button => {
    button.addEventListener('click', e => {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${e.offsetX}px`;
      ripple.style.top = `${e.offsetY}px`;
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
});

// 5 🛒 Эффект для корзины + уведомление на весь экран
const cart = document.querySelector('.cart-icon');
if (cart) {
  const notice = document.createElement('div');
  notice.classList.add('cart-notice');
  notice.textContent = '🍕 Item added to your cart!';
  document.body.appendChild(notice);

  cart.addEventListener('click', () => {
    cart.classList.add('shake');
    notice.classList.add('show');
    setTimeout(() => cart.classList.remove('shake'), 400);
    setTimeout(() => notice.classList.remove('show'), 2000);
  });
}

// 6 Эффект появления карточек при скролле
const cards = document.querySelectorAll('.pizza-card');
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
cards.forEach(card => cardObserver.observe(card));

// 7 Эффект: Счётчик "Наши достижения"
const counters = document.querySelectorAll('.counter');
let counterStarted = false;
function startCounter() {
  counters.forEach(counter => {
    const target = +counter.getAttribute('data-target');
    const speed = 100;
    const update = () => {
      const value = +counter.innerText;
      const increment = Math.ceil(target / speed);
      if (value < target) {
        counter.innerText = value + increment;
        setTimeout(update, 20);
      } else {
        counter.innerText = target;
      }
    };
    update();
  });
}
const aboutSection = document.querySelector('.about');
if (aboutSection) {
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counterStarted) {
        startCounter();
        counterStarted = true;
      }
    });
  }, { threshold: 0.3 });
  counterObserver.observe(aboutSection);
}

// 8 Прелоадер
window.addEventListener('load', () => {
  const preloader = document.querySelector('.preloader');
  if (preloader) {
    setTimeout(() => preloader.classList.add('hide'), 800);
  }
});

// 9 Эффект 3D-наклона карточек
const pizzaCards = document.querySelectorAll('.pizza-card');
pizzaCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / 15).toFixed(2);
    const rotateY = ((rect.width / 2 - x) / 15).toFixed(2);
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    card.style.transition = 'transform 0.05s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    card.style.transition = 'transform 0.3s ease';
  });
});

