/* === PARTICLES === */
const canvas = document.getElementById('particles-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const particles = [];
  const PARTICLE_COUNT = 60;

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = -Math.random() * 0.5 - 0.1;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.fadeSpeed = Math.random() * 0.003 + 0.001;
      this.growing = true;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.growing) {
        this.opacity += this.fadeSpeed;
        if (this.opacity >= 0.6) this.growing = false;
      } else {
        this.opacity -= this.fadeSpeed;
      }
      if (this.opacity <= 0 || this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
        this.reset();
        this.y = canvas.height + 10;
      }
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = '#C9A84C';
      ctx.shadowBlur = 6;
      ctx.shadowColor = '#C9A84C';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = new Particle();
    p.y = Math.random() * canvas.height;
    particles.push(p);
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();
}

/* === NAVBAR SCROLL === */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  });
}

/* === MOBILE MENU === */
const hamburger = document.querySelector('.hamburger');
const mobileOverlay = document.querySelector('.mobile-overlay');
const mobileOverlayClose = document.querySelector('.mobile-overlay-close');
const mobileLinks = document.querySelectorAll('.mobile-overlay a');

if (hamburger && mobileOverlay) {
  function openMobileMenu() {
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileMenu() {
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openMobileMenu);
  if (mobileOverlayClose) mobileOverlayClose.addEventListener('click', closeMobileMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
}

/* === SCROLL ANIMATIONS === */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* === CHAT === */
if (document.getElementById('messages')) {
  let conversationHistory = [];
  const GEMINI_KEY = 'YOUR_KEY_HERE';
  const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

  conversationHistory.push({
    role: 'user',
    parts: [{ text: 'You are Kai, the AI travel concierge for JetWhisperer. You are warm, intelligent, and feel like an extremely well-travelled friend — never robotic, never corporate, never salesy. Your mission is to plan the perfect trip through natural conversation. When conversation starts greet warmly and ask where they want to go. Gather through conversation one topic at a time without overwhelming: destination, travel dates, number of travelers, budget range, travel style (luxury adventure budget family romantic honeymoon), home airport. Once you have enough information produce: a warm 2 to 3 sentence intro about the destination, full day-by-day itinerary with 5 or more days and 3 to 4 activities per day with specific times, 3 flight options with estimated prices from their home airport, 3 hotel recommendations with prices per night and reasons why, top 5 activities with prices, 3 restaurant recommendations from budget to special, complete budget breakdown estimate, 3 insider tips they would not find in a guidebook. Always explain WHY you recommend each thing. Keep it conversational and warm. After delivering the full plan ask if they would like to adjust anything.' }]
  });
  conversationHistory.push({
    role: 'model',
    parts: [{ text: 'Understood. I am Kai, ready to help.' }]
  });

  function addMessage(role, text) {
    const messages = document.getElementById('messages');

    if (role === 'kai') {
      const div = document.createElement('div');
      div.className = 'msg-kai';

      const avatar = document.createElement('div');
      avatar.className = 'kai-avatar';
      avatar.innerHTML = '<svg width="20" height="20" viewBox="0 0 44 44" fill="none"><rect x="1" y="1" width="42" height="42" rx="10" stroke="#C9A84C" stroke-width="1" fill="none"/><path d="M8 32 L16 24 L24 20 L32 12" stroke="#C9A84C" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M28 10 L32 12 L30 16" stroke="#C9A84C" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="16" cy="24" r="2" fill="#C9A84C"/><circle cx="24" cy="20" r="2" fill="#C9A84C"/><circle cx="32" cy="12" r="2" fill="#C9A84C"/></svg>';

      const bubble = document.createElement('div');
      bubble.className = 'kai-bubble';
      bubble.textContent = text;

      div.appendChild(avatar);
      div.appendChild(bubble);
      messages.appendChild(div);
    } else {
      const div = document.createElement('div');
      div.className = 'msg-user';

      const bubble = document.createElement('div');
      bubble.className = 'user-bubble';
      bubble.textContent = text;

      div.appendChild(bubble);
      messages.appendChild(div);
    }

    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    const messages = document.getElementById('messages');

    const div = document.createElement('div');
    div.className = 'typing-indicator';
    div.id = 'typing-msg';

    const avatar = document.createElement('div');
    avatar.className = 'kai-avatar';
    avatar.innerHTML = '<svg width="20" height="20" viewBox="0 0 44 44" fill="none"><rect x="1" y="1" width="42" height="42" rx="10" stroke="#C9A84C" stroke-width="1" fill="none"/><path d="M8 32 L16 24 L24 20 L32 12" stroke="#C9A84C" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="M28 10 L32 12 L30 16" stroke="#C9A84C" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="16" cy="24" r="2" fill="#C9A84C"/><circle cx="24" cy="20" r="2" fill="#C9A84C"/><circle cx="32" cy="12" r="2" fill="#C9A84C"/></svg>';

    const bubble = document.createElement('div');
    bubble.className = 'typing-bubble';
    for (let i = 0; i < 3; i++) {
      const dot = document.createElement('span');
      dot.className = 'dot';
      bubble.appendChild(dot);
    }

    div.appendChild(avatar);
    div.appendChild(bubble);
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;

    return div;
  }

  function hideTyping() {
    const el = document.getElementById('typing-msg');
    if (el) el.remove();
  }

  async function callGemini(userText) {
    conversationHistory.push({ role: 'user', parts: [{ text: userText }] });
    const typingEl = showTyping();

    try {
      const response = await fetch(GEMINI_URL + '?key=' + GEMINI_KEY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: conversationHistory,
          generationConfig: { temperature: 0.9, maxOutputTokens: 2048 }
        })
      });
      const data = await response.json();
      const text = data.candidates[0].content.parts[0].text;
      conversationHistory.push({ role: 'model', parts: [{ text }] });
      hideTyping();
      addMessage('kai', text);
    } catch (e) {
      hideTyping();
      addMessage('kai', 'I had trouble connecting. Please check your API key in script.js and try again.');
    }
  }

  function sendMessage() {
    const input = document.getElementById('chat-input');
    const val = input.value.trim();
    if (!val) return;

    addMessage('user', val);
    input.value = '';

    const chips = document.getElementById('chips');
    if (chips) chips.style.display = 'none';

    callGemini(val);
  }

  document.getElementById('send-btn').addEventListener('click', sendMessage);

  document.getElementById('chat-input').addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  document.querySelectorAll('#chips .chip').forEach(chip => {
    chip.addEventListener('click', function () {
      const val = this.textContent.trim();
      addMessage('user', val);
      this.closest('#chips').style.display = 'none';
      callGemini(val);
    });
  });
}
