document.addEventListener('DOMContentLoaded', () => {
  
  const burger = document.querySelector('.header__burger');
  const navList = document.querySelector('.header-nav__ul');

  if (burger && navList) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      navList.classList.toggle('active');
    });

    navList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('active');
        navList.classList.remove('active');
      });
    });
  }

  const planCards = document.querySelectorAll('.plan-card');
  planCards.forEach(card => {
    const btn = card.querySelector('.plan-card__btn');
    if (btn) {
      btn.addEventListener('click', () => {
        planCards.forEach(c => {
          c.classList.remove('plan-card--active');
          const b = c.querySelector('.plan-card__btn');
          if (b) b.classList.remove('plan-card__btn--active');
        });

        card.classList.add('plan-card--active');
        btn.classList.add('plan-card__btn--active');
      });
    }
  });

  const reviewCards = document.querySelectorAll('.review-card');
  reviewCards.forEach(card => {
    card.addEventListener('click', () => {
      reviewCards.forEach(c => c.classList.remove('review-card--active'));
      card.classList.add('review-card--active');
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  const actionBtns = document.querySelectorAll('.herobtn, .subscribebtn');
  actionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const pricingSection = document.querySelector('#pricing');
      if (pricingSection) {
        pricingSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});