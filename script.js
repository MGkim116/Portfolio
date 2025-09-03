// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle with localStorage
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  root.classList.add('light');
  themeToggle.textContent = '🌙';
} else {
  themeToggle.textContent = '🌞';
}
themeToggle.addEventListener('click', () => {
  root.classList.toggle('light');
  const isLight = root.classList.contains('light');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  themeToggle.textContent = isLight ? '🌙' : '🌞';
});

// Typewriter effect (loop type/delete)
function runTypewriterLoop(element, texts) {
  let textIndex = 0;
  let i = 0;
  let deleting = false;
  function frame() {
    const current = texts[textIndex];
    if (!deleting) {
      i++;
      element.textContent = current.slice(0, i);
      if (i === current.length) {
        deleting = true;
        setTimeout(frame, 1200);
        return;
      }
    } else {
      i--;
      element.textContent = current.slice(0, i);
      if (i === 0) {
        deleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
    }
    const delay = deleting ? 40 : 70;
    setTimeout(frame, delay);
  }
  frame();
}
const tw = document.querySelector('.typewriter');
if (tw) {
  const data = tw.getAttribute('data-text') || '코딩으로 아이디어를 현실로 만드는 중입니다.';
  runTypewriterLoop(tw, [data, '배우고 만들고 공유합니다.', '작게 시작해서 꾸준히!']);
}

// On-load entrance animation: add .enter to key sections for a smooth reveal
window.addEventListener('DOMContentLoaded', () => {
  const enterTargets = [
    document.querySelector('.hero'),
    ...document.querySelectorAll('#about, #info, #hobbies, #awards, #roadmap, #faq, #contact')
  ].filter(Boolean);
  enterTargets.forEach((el, idx) => {
    el.classList.add('enter');
    el.style.animationDelay = (idx * 100) + 'ms';
  });
});

// (Removed demo widgets: counter, quote, canvas)

// Scroll reveal with slight stagger on siblings
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.classList.add('visible');
      const siblings = el.parentElement?.children || [];
      Array.from(siblings).forEach((sib, i) => {
        if (sib.classList?.contains('reveal')) {
          sib.style.transitionDelay = (i * 60) + 'ms';
        }
      });
      observer.unobserve(el);
    }
  }
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Simple contact form (client-side only)
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = form.querySelector('.form-status');
    status.textContent = '전송 완료! (데모)';
    form.reset();
  });
}


