// =====================
// Fuchsia App - Main JS
// =====================

// Global State
let currentView = 'home';
let currentStep = 0;
let selectedDates = [13];
let selectedDayType = 'single';
let selectedInsurance = 'gold';
let customerName = '';
let customerPhone = '';
let locationAddress = '';
let googleMapsLink = '';
let eventType = '';
let eventNotes = '';
let guestsCount = '';
let budgetRange = '';
let specialRequests = '';

// Hero Slider Data
const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=600&fit=crop",
    title: "عالم من الخيال",
    subtitle: "اجعلي مناسبتك ذكرى لا تُنسى بتصاميمنا الحصرية",
    badge: "جديد 2026",
  },
  {
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&h=600&fit=crop",
    title: "تفاصيل مميزة",
    subtitle: "نهتم بأدق التفاصيل لنجعل يومك استثنائياً",
    badge: "VIP",
  },
  {
    image: "https://images.unsplash.com/photo-1522057306606-8d84dca36168?w=800&h=600&fit=crop",
    title: "أناقة لا تُضاهى",
    subtitle: "تصاميم فاخرة تليق بأجمل لحظاتك",
    badge: "حصري",
  },
  {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop",
    title: "لمسة من الفخامة",
    subtitle: "كل تفصيلة تحكي قصة جمال وإبداع",
    badge: "مميز",
  },
  {
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&h=600&fit=crop",
    title: "إبداع بلا حدود",
    subtitle: "نحول أحلامك إلى واقع ساحر",
    badge: "جديد",
  },
];

let currentSlide = 0;
let slideInterval;

// Gallery state for product images
const galleryState = {
  1: 0,
  2: 0,
  3: 0,
  4: 0
};

// Booking Steps with cute icons
const bookingSteps = [
  { name: "البيانات", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>` },
  { name: "التاريخ", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>` },
  { name: "الموقع", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="10" r="3"/><path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z"/></svg>` },
  { name: "المناسبة", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>` },
  { name: "التفاصيل", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>` },
  { name: "المراجعة", icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>` },
];

// Modal Data
const modalData = {
  popular1: {
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop",
    title: "مداخل زهور حديثة",
    price: "٤٥٬٠٠٠ ر.ي",
    desc: "تنسيق مدخل فاخر بالزهور الطبيعية والاصطناعية عالية الجودة، يشمل قوس الورد والإضاءة المميزة"
  },
  popular2: {
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=600&h=400&fit=crop",
    title: "طاولات ضيافة",
    price: "٣٠٬٠٠٠ ر.ي",
    desc: "تنسيق طاولات ضيافة بتصميم كلاسيكي راقي، يشمل الأقمشة والورود والشموع والإكسسوارات"
  },
  service1: {
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=600&h=400&fit=crop",
    title: "باقة الورد الملكية",
    price: "٥٠٬٠٠٠ ر.ي",
    desc: "ديكور متكامل للحفلات الكبيرة يشمل تنسيق الطاولات والمدخل مع أرقى أنواع الزهور الطبيعية"
  },
  service2: {
    image: "https://images.unsplash.com/photo-1522057306606-8d84dca36168?w=600&h=400&fit=crop",
    title: "تنسيق كلاسيكي",
    price: "٣٥٬٠٠٠ ر.ي",
    desc: "لمسة من الأناقة الخالدة لمناسباتك الخاصة بألوان هادئة وتصاميم عصرية"
  },
  service3: {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=400&fit=crop",
    title: "ديكور عصري",
    price: "٤٢٬٠٠٠ ر.ي",
    desc: "تصميم فريد يجمع بين الحداثة والأصالة لمناسبات الشباب مع لمسات إبداعية مميزة"
  },
  service4: {
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600&h=400&fit=crop",
    title: "تنسيق فخم",
    price: "٢٠٬٠٠٠ ر.ي",
    desc: "أرقى أنواع الزهور الطبيعية المختارة بعناية لتكون ركن مميز في مناسبتك"
  }
};

// =====================
// Theme Management
// =====================
function initTheme() {
  const savedTheme = localStorage.getItem('fuchsia-theme');
  
  // Default to light mode - only go dark if explicitly saved as dark
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('fuchsia-theme', isDark ? 'dark' : 'light');
}

// =====================
// Hero Slider
// =====================
function initHeroSlider() {
  const dotsContainer = document.getElementById('heroDots');
  if (!dotsContainer) return;
  
  // Create dots
  dotsContainer.innerHTML = heroSlides.map((_, index) => 
    `<button class="hero-dot ${index === 0 ? 'active' : ''}" onclick="goToSlide(${index})"></button>`
  ).join('');
  
  // Start auto-slide
  startSlideInterval();
  
  // Click on hero card to open lightbox
  const heroCard = document.getElementById('heroCard');
  if (heroCard) {
    heroCard.addEventListener('click', () => {
      openLightbox(heroSlides[currentSlide].image);
    });
  }
}

function goToSlide(index) {
  currentSlide = index;
  updateHeroSlide();
  resetSlideInterval();
}

function updateHeroSlide() {
  const slide = heroSlides[currentSlide];
  const heroImage = document.getElementById('heroImage');
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroBadge = document.getElementById('heroBadge');
  const dots = document.querySelectorAll('.hero-dot');
  
  if (heroImage) heroImage.src = slide.image;
  if (heroTitle) heroTitle.textContent = slide.title;
  if (heroSubtitle) heroSubtitle.textContent = slide.subtitle;
  if (heroBadge) heroBadge.textContent = slide.badge;
  
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide);
  });
}

function startSlideInterval() {
  slideInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    updateHeroSlide();
  }, 5000);
}

function resetSlideInterval() {
  clearInterval(slideInterval);
  startSlideInterval();
}

// =====================
// View Management
// =====================
function showView(viewId) {
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.getElementById(viewId)?.classList.add('active');
  
  // Update bottom nav
  document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
  const activeTab = document.querySelector(`[data-tab="${viewId.replace('View', '')}"]`);
  if (activeTab) activeTab.classList.add('active');
  
  // Show/hide elements based on view
  const bottomNav = document.getElementById('bottomNav');
  const whatsappFloat = document.getElementById('whatsappFloat');
  
  if (viewId === 'bookingView') {
    if (bottomNav) bottomNav.style.display = 'none';
    if (whatsappFloat) whatsappFloat.style.display = 'none';
  } else {
    if (bottomNav) bottomNav.style.display = 'flex';
    if (whatsappFloat) whatsappFloat.style.display = 'block';
  }
  
  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showHomeView() {
  showView('homeView');
}

function showServicesView() {
  showView('servicesView');
}

function showContactView() {
  showView('contactView');
}



function showDeveloperView() {
  showView('developerView');
}

function openDeveloperProfile() {
  window.open('https://yahyaalbanaa.github.io/About-my-creativity-2/', '_blank', 'noopener');
}
function showBookingView() {
  currentStep = 0;
  showView('bookingView');
  initBookingProgress();
  renderBookingStep();
}

function closeBookingView() {
  showView('homeView');
}

// =====================
// Booking Flow
// =====================
function initBookingProgress() {
  const stepsContainer = document.getElementById('progressSteps');
  if (!stepsContainer) return;
  
  stepsContainer.innerHTML = bookingSteps.map((step, index) => `
    <div class="progress-step ${index === 0 ? 'active' : ''}" data-step="${index}">
      <div class="step-icon">${step.icon}</div>
      <span class="step-label">${step.name}</span>
    </div>
  `).join('');
  
  updateProgressBar();
}

function updateProgressBar() {
  const progressFill = document.getElementById('progressFill');
  const steps = document.querySelectorAll('.progress-step');
  
  if (progressFill) {
    const progress = (currentStep / (bookingSteps.length - 1)) * 100;
    progressFill.style.width = `calc(${progress}% - 2rem)`;
  }
  
  steps.forEach((step, index) => {
    step.classList.remove('active', 'completed');
    if (index < currentStep) {
      step.classList.add('completed');
    } else if (index === currentStep) {
      step.classList.add('active');
    }
  });
  
  // Update buttons
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  if (prevBtn) {
    prevBtn.disabled = currentStep === 0;
  }
  
  if (nextBtn) {
    nextBtn.querySelector('span').textContent = currentStep === bookingSteps.length - 1 ? 'تأكيد الحجز' : 'التالي';
  }
}

function nextStep() {
  if (currentStep < bookingSteps.length - 1) {
    currentStep++;
    updateProgressBar();
    renderBookingStep();
  } else {
    // Complete booking - send to WhatsApp with details
    const monthName = monthsData[currentMonth].name.split(' ')[0];
    const dateText = selectedDates.length > 0 ? selectedDates.join('، ') + ' ' + monthName + ' 2026' : 'لم يتم التحديد';
    
    const message = encodeURIComponent(
  `*🌸 حجز جديد من موقع فوشيا 🌸*

` +
  `👤 *الاسم:* ${customerName || '—'}
` +
  `📱 *الهاتف:* ${customerPhone || '—'}

` +
  `📅 *التاريخ:* ${dateText}
` +
  `📍 *العنوان:* ${locationAddress || '—'}
` +
  `🗺️ *خرائط جوجل:* ${googleMapsLink || '—'}

` +
  `💍 *نوع المناسبة:* ${eventType || '—'}
` +
  `🔐 *التأمين:* ${getInsuranceText()}

` +
  `👥 *عدد الضيوف:* ${guestsCount || '—'}
` +
  `💰 *الميزانية:* ${budgetRange || '—'}

` +
  `📝 *ملاحظات:* ${eventNotes || '—'}
` +
  `⭐ *طلبات خاصة:* ${specialRequests || '—'}`
);

const whatsappUrl = `https://wa.me/967774586524?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    alert('تم فتح واتساب! سيتم التواصل معك خلال 24 ساعة.');
    closeBookingView();
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    updateProgressBar();
    renderBookingStep();
  }
}

function renderBookingStep() {
  const content = document.getElementById('bookingContent');
  if (!content) return;
  
  switch (currentStep) {
    case 0:
      content.innerHTML = renderPersonalInfoStep();
      break;
    case 1:
      content.innerHTML = renderDateStep();
      initCalendar();
      break;
    case 2:
      content.innerHTML = renderLocationStep();
      break;
    case 3:
      content.innerHTML = renderEventStep();
      initInsuranceOptions();
      break;
    case 4:
      content.innerHTML = renderDetailsStep();
      break;
    case 5:
      content.innerHTML = renderReviewStep();
      break;
  }
}

function renderPersonalInfoStep() {
  return `
    <div class="step-content">
      <h2 class="step-title">البيانات الشخصية</h2>
      <p class="step-subtitle">يرجى إدخال بياناتك للتواصل معك بخصوص الحجز</p>
      
      <div class="step-illustration">
        <svg viewBox="0 0 200 120" style="width: 100%; max-width: 280px; margin: 0 auto; display: block;">
          <defs>
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#fdbf8f"/>
              <stop offset="100%" style="stop-color:#f5a673"/>
            </linearGradient>
          </defs>
          <!-- Person with phone -->
          <circle cx="100" cy="35" r="20" fill="url(#skinGrad)"/>
          <path d="M70 70 Q70 55 100 55 Q130 55 130 70 L130 100 L70 100 Z" fill="var(--accent-primary)" opacity="0.8"/>
          <!-- Phone -->
          <rect x="115" y="60" width="25" height="40" rx="4" fill="#333" stroke="#555" stroke-width="1"/>
          <rect x="118" y="65" width="19" height="28" rx="2" fill="#4a90d9"/>
          <!-- Chat bubbles -->
          <rect x="30" y="20" width="30" height="20" rx="10" fill="var(--accent-secondary)" opacity="0.7"/>
          <rect x="140" y="25" width="35" height="20" rx="10" fill="var(--accent-light)"/>
          <!-- Hearts -->
          <path d="M55 90 Q55 85 60 85 Q65 85 65 90 Q65 95 60 100 Q55 95 55 90" fill="var(--accent-primary)" opacity="0.6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite"/>
          </path>
        </svg>
      </div>
      
      <div class="form-group">
        <label class="form-label">الاسم الكامل</label>
        <input type="text" class="form-input" placeholder="أدخل اسمك الكامل..." value="${customerName}" oninput="customerName = this.value">
      </div>
      
      <div class="form-group">
        <label class="form-label">رقم الهاتف</label>
        <input type="tel" class="form-input" placeholder="7xx xxx xxx" dir="ltr" style="text-align: left;" value="${customerPhone}" oninput="customerPhone = this.value">
      </div>
      
      <div class="info-box">
        <p>سيتم استخدام هذه البيانات للتواصل معك فقط ولن تتم مشاركتها مع أي طرف آخر</p>
      </div>
    </div>
  `;
}

function renderDateStep() {
  return `
    <div class="step-content">
      <h2 class="step-title">اختر التاريخ المناسب</h2>
      <p class="step-subtitle">يرجى تحديد موعد مناسب لبدء التخطيط لمناسبتكم الخاصة</p>
      
      <div class="step-illustration">
        <svg viewBox="0 0 200 120" style="width: 100%; max-width: 280px; margin: 0 auto; display: block;">
          <!-- Calendar -->
          <rect x="50" y="20" width="100" height="85" rx="8" fill="var(--bg-card)" stroke="var(--accent-primary)" stroke-width="2"/>
          <rect x="50" y="20" width="100" height="25" rx="8" fill="var(--accent-primary)"/>
          <rect x="50" y="37" width="100" height="8" fill="var(--accent-primary)"/>
          <!-- Calendar rings -->
          <circle cx="70" cy="20" r="4" fill="var(--accent-secondary)"/>
          <circle cx="130" cy="20" r="4" fill="var(--accent-secondary)"/>
          <!-- Days grid -->
          <g fill="var(--text-secondary)" font-size="8" text-anchor="middle">
            <text x="65" y="60">1</text><text x="80" y="60">2</text><text x="95" y="60">3</text><text x="110" y="60">4</text><text x="125" y="60">5</text>
            <text x="65" y="75">6</text><text x="80" y="75">7</text><text x="95" y="75">8</text><text x="110" y="75">9</text><text x="125" y="75">10</text>
          </g>
          <!-- Selected day highlight -->
          <circle cx="95" cy="72" r="10" fill="var(--accent-primary)" opacity="0.3">
            <animate attributeName="r" values="10;12;10" dur="1.5s" repeatCount="indefinite"/>
          </circle>
          <!-- Sparkles -->
          <circle cx="35" cy="50" r="3" fill="var(--accent-secondary)" opacity="0.7">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="165" cy="60" r="2" fill="var(--accent-primary)" opacity="0.6">
            <animate attributeName="opacity" values="0.6;1;0.6" dur="1.5s" repeatCount="indefinite" begin="0.5s"/>
          </circle>
        </svg>
      </div>
      
      <div class="day-type-toggle">
        <button class="day-type-btn ${selectedDayType === 'multiple' ? 'active' : ''}" onclick="setDayType('multiple')">عدة أيام</button>
        <button class="day-type-btn ${selectedDayType === 'single' ? 'active' : ''}" onclick="setDayType('single')">يوم واحد</button>
      </div>
      
      <div class="selected-dates" id="selectedDates">
        <p>${selectedDates.length === 0 ? 'اختر التاريخ من التقويم' : (selectedDayType === 'single' ? `التاريخ المحدد: ${selectedDates[0]} ${monthsData[currentMonth].name.split(' ')[0]} 2026` : `الأيام المحددة: ${selectedDates.join('، ')} ${monthsData[currentMonth].name.split(' ')[0]} 2026`)}</p>
      </div>
      
      <div class="calendar" id="calendar"></div>
    </div>
  `;
}

function renderLocationStep() {
  return `
    <div class="step-content">
      <h2 class="step-title">أين ستقام المناسبة؟</h2>
      <p class="step-subtitle">يرجى تحديد موقع المناسبة لضمان وصول فريقنا في الوقت المحدد</p>
      
      <div class="location-illustration">
        <div class="location-pin">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="10" r="3"/>
            <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z"/>
          </svg>
        </div>
        <svg viewBox="0 0 200 100" fill="none" style="width: 150px;">
          <rect x="20" y="40" width="80" height="45" rx="4" fill="var(--accent-primary)"/>
          <rect x="85" y="50" width="30" height="35" rx="3" fill="#dd1981"/>
          <rect x="90" y="55" width="20" height="15" rx="2" fill="white" opacity="0.8"/>
          <circle cx="45" cy="88" r="10" fill="var(--text-primary)"/>
          <circle cx="45" cy="88" r="5" fill="var(--text-secondary)"/>
          <circle cx="100" cy="88" r="10" fill="var(--text-primary)"/>
          <circle cx="100" cy="88" r="5" fill="var(--text-secondary)"/>
          <path d="M35 55 L50 40 L65 55 L58 55 L58 70 L42 70 L42 55 Z" fill="var(--accent-light)"/>
        </svg>
      </div>
      
      <div class="form-group">
        <label class="form-label">العنوان بالتفصيل</label>
        <textarea class="form-textarea" placeholder="أدخل اسم الشارع، الحي، ورقم المبنى..." oninput="locationAddress = this.value">${locationAddress || ''}</textarea>
      </div>
      
      <div class="form-group">
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
          <span style="font-size: 0.75rem; color: var(--text-secondary); background: var(--bg-secondary); padding: 0.25rem 0.5rem; border-radius: 9999px;">اختياري</span>
          <label class="form-label" style="margin-bottom: 0;">رابط خرائط جوجل</label>
        </div>
        <button class="maps-link-btn" onclick="this.style.display='none'; this.nextElementSibling.style.display='block';">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
          <span>إضافة رابط خرائط جوجل</span>
        </button>
        <input type="url" class="form-input" style="display: none;" placeholder="الصق رابط خرائط جوجل هنا..." dir="ltr" value="${googleMapsLink || ''}" oninput="googleMapsLink = this.value">
      </div>
      
      <p style="font-size: 0.75rem; color: var(--text-secondary); text-align: center;">يساعدنا رابط الموقع الدقيق على الوصول بشكل أسرع</p>
    </div>
  `;
}

function renderEventStep() {
  return `
    <div class="step-content">
      <h2 class="step-title">تفاصيل المناسبة</h2>
      <p class="step-subtitle">أخبرينا بالمزيد عن يومك المميز</p>
      
      <div class="step-illustration">
        <svg viewBox="0 0 200 120" style="width: 100%; max-width: 280px; margin: 0 auto; display: block;">
          <!-- Wedding arch -->
          <path d="M40 100 L40 50 Q100 10 160 50 L160 100" fill="none" stroke="var(--accent-primary)" stroke-width="4"/>
          <!-- Flowers on arch -->
          <circle cx="50" cy="55" r="6" fill="var(--accent-secondary)"/>
          <circle cx="70" cy="35" r="5" fill="#ffb6c1"/>
          <circle cx="100" cy="25" r="7" fill="var(--accent-primary)" opacity="0.7"/>
          <circle cx="130" cy="35" r="5" fill="#ffb6c1"/>
          <circle cx="150" cy="55" r="6" fill="var(--accent-secondary)"/>
          <!-- Hearts floating -->
          <path d="M85 70 Q85 65 90 65 Q95 65 95 70 Q95 75 90 80 Q85 75 85 70" fill="var(--accent-primary)" opacity="0.5">
            <animate attributeName="transform" type="translate" values="0,0;5,-10;0,0" dur="3s" repeatCount="indefinite"/>
          </path>
          <path d="M105 60 Q105 55 110 55 Q115 55 115 60 Q115 65 110 70 Q105 65 105 60" fill="var(--accent-secondary)" opacity="0.6">
            <animate attributeName="transform" type="translate" values="0,0;-5,-8;0,0" dur="2.5s" repeatCount="indefinite" begin="0.5s"/>
          </path>
          <!-- Sparkles -->
          <circle cx="30" cy="80" r="2" fill="gold" opacity="0.8">
            <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="170" cy="75" r="2" fill="gold" opacity="0.7">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
          </circle>
        </svg>
      </div>
      
      <div class="form-group">
        <label class="form-label">نوع المناسبة</label>
        <select class="form-select" onchange="eventType = this.value" value="${eventType || ''}">
          <option>اختر نوع المناسبة</option>
          <optgroup label="أعراس">
            <option>خطوبة</option>
            <option>عرسان</option>
            <option>غرف عرسان</option>
            <option>ذكرى زواج</option>
          </optgroup>
          <option>عيد ميلاد</option>
          <option>تخرج</option>
          <option>استقبال مولود</option>
          <option>استقبال سفر</option>
          <option>توديع عزوبية</option>
          <optgroup label="أطفال">
            <option>سبايدر مان</option>
            <option>باربي</option>
          </optgroup>
          <option>VIP</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">ملاحظات إضافية</label>
        <textarea class="form-textarea" placeholder="اكتبي أي تفاصيل تودين إضافتها..." oninput="eventNotes = this.value">${eventNotes || ''}</textarea>
      </div>
      
      <div class="form-group">
        <h3 style="font-size: 1.125rem; font-weight: 700; color: var(--text-primary); text-align: right; margin-bottom: 0.5rem;">اختيار التأمين</h3>
        <p style="font-size: 0.875rem; color: var(--text-secondary); text-align: right; margin-bottom: 1rem;">يرجى اختيار وسيلة التأمين المناسبة لك</p>
        
        <div class="insurance-options" id="insuranceOptions"></div>
      </div>
    </div>
  `;
}

function renderDetailsStep() {
  return `
    <div class="step-content">
      <h2 class="step-title">تفاصيل إضافية</h2>
      <p class="step-subtitle">أضيفي أي تفاصيل أخرى تودين إعلامنا بها</p>
      
      <div class="step-illustration">
        <svg viewBox="0 0 200 120" style="width: 100%; max-width: 280px; margin: 0 auto; display: block;">
          <!-- Clipboard -->
          <rect x="55" y="15" width="90" height="95" rx="6" fill="var(--bg-card)" stroke="var(--accent-primary)" stroke-width="2"/>
          <rect x="75" y="8" width="50" height="15" rx="4" fill="var(--accent-primary)"/>
          <!-- Checklist items -->
          <rect x="70" y="35" width="12" height="12" rx="2" fill="none" stroke="var(--accent-secondary)" stroke-width="2"/>
          <path d="M73 41 L77 45 L82 37" stroke="var(--accent-primary)" stroke-width="2" fill="none"/>
          <rect x="90" y="38" width="40" height="6" rx="2" fill="var(--text-secondary)" opacity="0.3"/>
          
          <rect x="70" y="55" width="12" height="12" rx="2" fill="none" stroke="var(--accent-secondary)" stroke-width="2"/>
          <path d="M73 61 L77 65 L82 57" stroke="var(--accent-primary)" stroke-width="2" fill="none"/>
          <rect x="90" y="58" width="35" height="6" rx="2" fill="var(--text-secondary)" opacity="0.3"/>
          
          <rect x="70" y="75" width="12" height="12" rx="2" fill="none" stroke="var(--accent-secondary)" stroke-width="2"/>
          <rect x="90" y="78" width="45" height="6" rx="2" fill="var(--text-secondary)" opacity="0.3"/>
          <!-- Pencil -->
          <g transform="rotate(-30, 160, 70)">
            <rect x="155" y="50" width="8" height="40" rx="1" fill="#f4d03f"/>
            <polygon points="155,90 163,90 159,100" fill="#fdbf8f"/>
            <rect x="155" y="86" width="8" height="4" fill="#d5d5d5"/>
          </g>
          <!-- Sparkle -->
          <circle cx="40" cy="50" r="3" fill="var(--accent-secondary)" opacity="0.7">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
          </circle>
        </svg>
      </div>
      
      <div class="form-group">
        <label class="form-label">عدد الضيوف المتوقع</label>
        <select class="form-select" onchange="guestsCount = this.value" value="${guestsCount || '' }">
          <option>اختر العدد التقريبي</option>
          <option>٢ (زوجان)</option>
          <option>أقل من 50</option>
          <option>50 - 100</option>
          <option>100 - 200</option>
          <option>200 - 500</option>
          <option>أكثر من 500</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">الميزانية التقريبية</label>
        <select class="form-select" onchange="budgetRange = this.value" value="${budgetRange || '' }">
          <option>اختر نطاق الميزانية</option>
          <option>أقل من 100,000 ر.ي</option>
          <option>100,000 - 250,000 ر.ي</option>
          <option>250,000 - 500,000 ر.ي</option>
          <option>أكثر من 500,000 ر.ي</option>
        </select>
      </div>
      
      <div class="form-group">
        <label class="form-label">طلبات خاصة</label>
        <textarea class="form-textarea" placeholder="اكتبي أي طلبات أو ملاحظات خاصة..." oninput="specialRequests = this.value">${specialRequests || ''}</textarea>
      </div>
      
      <div class="info-box">
        <p>هذه المعلومات تساعدنا في تقديم أفضل خدمة لك</p>
      </div>
    </div>
  `;
}

function getInsuranceText() {
  switch(selectedInsurance) {
    case 'gold': return 'ذهب (رهن عيني)';
    case 'weapon': return 'سلاح (رهن عيني)';
    case 'stc': return 'سداد (STC Pay)';
    default: return 'نقدي (100 دولار)';
  }
}

function renderReviewStep() {
  const monthName = monthsData[currentMonth].name.split(' ')[0];
  return `
    <div class="step-content">
      <h2 class="step-title">مراجعة الحجز</h2>
      <p class="step-subtitle">تأكدي من صحة جميع البيانات قبل التأكيد</p>
      
      <div class="step-illustration">
        <svg viewBox="0 0 200 120" style="width: 100%; max-width: 280px; margin: 0 auto; display: block;">
          <!-- Delivery truck -->
          <rect x="30" y="55" width="80" height="40" rx="4" fill="var(--accent-primary)"/>
          <rect x="85" y="65" width="30" height="30" rx="3" fill="#dd1981"/>
          <rect x="90" y="70" width="20" height="15" rx="2" fill="white" opacity="0.8"/>
          <!-- Wheels -->
          <circle cx="55" cy="98" r="10" fill="var(--text-primary)"/>
          <circle cx="55" cy="98" r="5" fill="var(--text-secondary)"/>
          <circle cx="100" cy="98" r="10" fill="var(--text-primary)"/>
          <circle cx="100" cy="98" r="5" fill="var(--text-secondary)"/>
          <!-- Kosha/Decoration on truck -->
          <path d="M40 55 Q60 35 80 55" fill="none" stroke="var(--accent-secondary)" stroke-width="3"/>
          <circle cx="45" cy="48" r="4" fill="#ffb6c1"/>
          <circle cx="60" cy="40" r="5" fill="var(--accent-secondary)"/>
          <circle cx="75" cy="48" r="4" fill="#ffb6c1"/>
          <!-- Motion lines -->
          <line x1="20" y1="70" x2="10" y2="70" stroke="var(--accent-secondary)" stroke-width="2" opacity="0.5"/>
          <line x1="22" y1="80" x2="8" y2="80" stroke="var(--accent-secondary)" stroke-width="2" opacity="0.4"/>
          <line x1="20" y1="90" x2="12" y2="90" stroke="var(--accent-secondary)" stroke-width="2" opacity="0.3"/>
          <!-- Check mark -->
          <circle cx="160" cy="50" r="20" fill="var(--accent-light)" stroke="var(--accent-primary)" stroke-width="2">
            <animate attributeName="r" values="20;22;20" dur="2s" repeatCount="indefinite"/>
          </circle>
          <path d="M150 50 L157 58 L172 42" stroke="var(--accent-primary)" stroke-width="3" fill="none"/>
          <!-- Sparkles -->
          <circle cx="140" cy="30" r="2" fill="gold" opacity="0.8">
            <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="175" cy="70" r="2" fill="gold" opacity="0.7">
            <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite"/>
          </circle>
        </svg>
      </div>
      
      <div class="review-card">
        <div class="review-item">
          <span class="review-value">${customerName || 'لم يتم الإدخال'}</span>
          <span class="review-label">الاسم</span>
        </div>
        <div class="review-item">
          <span class="review-value" dir="ltr">${customerPhone || 'لم يتم الإدخال'}</span>
          <span class="review-label">رقم الهاتف</span>
        </div>
        <div class="review-item">
          <span class="review-value">${selectedDates.length > 0 ? selectedDates.join('، ') + ' ' + monthName + ' 2026' : 'لم يتم التحديد'}</span>
          <span class="review-label">التاريخ</span>
        </div>
        <div class="review-item">
          <span class="review-value">صنعاء</span>
          <span class="review-label">الموقع</span>
        </div>
        <div class="review-item">
          <span class="review-value">زفاف</span>
          <span class="review-label">نوع المناسبة</span>
        </div>
        <div class="review-item">
          <span class="review-value">${getInsuranceText()}</span>
          <span class="review-label">التأمين</span>
        </div>
      </div>
      
      <div class="info-box" style="margin-top: 1.5rem;">
        <p>سيتم التواصل معك خلال 24 ساعة لتأكيد الحجز</p>
      </div>
    </div>
  `;
}

// Calendar state
let currentMonth = 0; // 0 = January 2026
const monthsData = [
  { name: "يناير 2026", days: 31, startDay: 4 }, // Thursday = 4
  { name: "فبراير 2026", days: 28, startDay: 0 }, // Sunday = 0
  { name: "مارس 2026", days: 31, startDay: 0 },
  { name: "أبريل 2026", days: 30, startDay: 3 },
  { name: "مايو 2026", days: 31, startDay: 5 },
  { name: "يونيو 2026", days: 30, startDay: 1 },
];

function getCalendarDays(monthIndex) {
  const month = monthsData[monthIndex];
  const days = [];
  let week = [];
  
  // Add empty cells for days before the first day of month
  for (let i = 0; i < month.startDay; i++) {
    week.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= month.days; day++) {
    week.push(day);
    if (week.length === 7) {
      days.push(week);
      week = [];
    }
  }
  
  // Fill remaining week with nulls
  if (week.length > 0) {
    while (week.length < 7) {
      week.push(null);
    }
    days.push(week);
  }
  
  return days;
}

function initCalendar() {
  renderCalendar();
}

function renderCalendar() {
  const calendarEl = document.getElementById('calendar');
  if (!calendarEl) return;
  
  const weekDays = ["ح", "ن", "ث", "ر", "خ", "ج", "س"];
  const daysInMonth = getCalendarDays(currentMonth);
  const monthName = monthsData[currentMonth].name;
  
  calendarEl.innerHTML = `
    <div class="calendar-header">
      <button class="calendar-nav" onclick="changeMonth(-1)" ${currentMonth === 0 ? 'disabled style="opacity:0.3;cursor:not-allowed;"' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M15 18l-6-6 6-6"/>
        </svg>
      </button>
      <span class="calendar-month">${monthName}</span>
      <button class="calendar-nav" onclick="changeMonth(1)" ${currentMonth === monthsData.length - 1 ? 'disabled style="opacity:0.3;cursor:not-allowed;"' : ''}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 18l6-6-6-6"/>
        </svg>
      </button>
    </div>
    <div class="calendar-weekdays">
      ${weekDays.map(day => `<div class="calendar-weekday">${day}</div>`).join('')}
    </div>
    <div class="calendar-days">
      ${daysInMonth.flat().map(day => `
        <button class="calendar-day ${day === null ? '' : (selectedDates.includes(day) ? 'selected' : '')}" 
                ${day === null ? 'disabled' : ''} 
                onclick="${day !== null ? `selectDate(${day})` : ''}">
          ${day || ''}
        </button>
      `).join('')}
    </div>
  `;
}

function changeMonth(direction) {
  const newMonth = currentMonth + direction;
  if (newMonth >= 0 && newMonth < monthsData.length) {
    currentMonth = newMonth;
    selectedDates = []; // Reset selected dates when changing month
    renderCalendar();
    updateSelectedDatesDisplay();
  }
}

function updateSelectedDatesDisplay() {
  const selectedDatesEl = document.getElementById('selectedDates');
  const monthName = monthsData[currentMonth].name.split(' ')[0]; // Get just month name
  if (selectedDatesEl) {
    if (selectedDates.length === 0) {
      selectedDatesEl.innerHTML = `<p>اختر التاريخ من التقويم</p>`;
    } else {
      selectedDatesEl.innerHTML = `<p>${selectedDayType === 'single' ? `التاريخ المحدد: ${selectedDates[0]} ${monthName} 2026` : `الأيام المحددة: ${selectedDates.join('، ')} ${monthName} 2026`}</p>`;
    }
  }
}

function setDayType(type) {
  selectedDayType = type;
  if (type === 'single' && selectedDates.length > 1) {
    selectedDates = [selectedDates[0]];
  }
  renderBookingStep();
}

function selectDate(day) {
  if (selectedDayType === 'single') {
    selectedDates = [day];
  } else {
    if (selectedDates.includes(day)) {
      selectedDates = selectedDates.filter(d => d !== day);
    } else {
      selectedDates = [...selectedDates, day].sort((a, b) => a - b);
    }
  }
  
  // Update UI
  updateSelectedDatesDisplay();
  
  // Update calendar
  document.querySelectorAll('.calendar-day').forEach(btn => {
    const dayNum = parseInt(btn.textContent);
    if (!isNaN(dayNum)) {
      btn.classList.toggle('selected', selectedDates.includes(dayNum));
    }
  });
}

function initInsuranceOptions() {
  const container = document.getElementById('insuranceOptions');
  if (!container) return;
  
  container.innerHTML = `
    <button class="insurance-option ${selectedInsurance === 'cash' ? 'active' : ''}" onclick="selectInsurance('cash')">
      <div class="insurance-radio">
        <div class="insurance-radio-inner"></div>
      </div>
      <div class="insurance-info">
        <div class="insurance-text">
          <span class="insurance-title">نقدي (100 دولار)</span>
          <span class="insurance-desc">يتم الدفع عند التسليم</span>
        </div>
        <div class="insurance-icon cash">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
            <circle cx="12" cy="12" r="3"/>
            <line x1="1" y1="10" x2="4" y2="10"/>
            <line x1="20" y1="10" x2="23" y2="10"/>
          </svg>
        </div>
      </div>
    </button>
    
    <button class="insurance-option ${selectedInsurance === 'gold' ? 'active' : ''}" onclick="selectInsurance('gold')" style="position: relative;">
      ${selectedInsurance === 'gold' ? '<span class="insurance-badge">الأكثر اختياراً</span>' : ''}
      <div class="insurance-radio">
        <div class="insurance-radio-inner"></div>
      </div>
      <div class="insurance-info">
        <div class="insurance-text">
          <span class="insurance-title">ذهب (رهن عيني)</span>
          <span class="insurance-desc">قطعة ذهب كضمان مؤقت</span>
        </div>
        <div class="insurance-icon gold">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
        </div>
      </div>
    </button>
    
    <button class="insurance-option ${selectedInsurance === 'weapon' ? 'active' : ''}" onclick="selectInsurance('weapon')">
      <div class="insurance-radio">
        <div class="insurance-radio-inner"></div>
      </div>
      <div class="insurance-info">
        <div class="insurance-text">
          <span class="insurance-title">سلاح (رهن عيني)</span>
          <span class="insurance-desc">سلاح كضمان مؤقت</span>
        </div>
        <div class="insurance-icon weapon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M2 12h6l2-3h4l2 3h6"/>
            <path d="M8 12v6"/>
            <path d="M6 18h4"/>
            <rect x="10" y="9" width="8" height="3" rx="1"/>
          </svg>
        </div>
      </div>
    </button>
    
    <button class="insurance-option ${selectedInsurance === 'stc' ? 'active' : ''}" onclick="selectInsurance('stc')">
      <div class="insurance-radio">
        <div class="insurance-radio-inner"></div>
      </div>
      <div class="insurance-info">
        <div class="insurance-text">
          <span class="insurance-title">سداد (STC Pay)</span>
          <span class="insurance-desc">دفع إلكتروني آمن</span>
        </div>
        <div class="insurance-icon stc">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="2" y="5" width="20" height="14" rx="2"/>
            <path d="M2 10h20"/>
            <path d="M6 15h4"/>
          </svg>
        </div>
      </div>
    </button>
  `;
}

function selectInsurance(type) {
  selectedInsurance = type;
  initInsuranceOptions();
}

// =====================
// Modal & Lightbox
// =====================
function openModal(id) {
  const modal = document.getElementById('modal');
  const data = modalData[id];
  
  if (!modal || !data) return;
  
  document.getElementById('modalImage').src = data.image;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalPrice').textContent = data.price;
  document.getElementById('modalDesc').textContent = data.desc;
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function openLightbox(imageSrc) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  
  if (lightbox && lightboxImage) {
    lightboxImage.src = imageSrc;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// =====================
// Image Gallery
// =====================
function prevGalleryImage(event, galleryId) {
  event.stopPropagation();
  const gallery = document.querySelector(`[data-gallery="${galleryId}"]`);
  if (!gallery) return;
  
  const images = gallery.querySelectorAll('.gallery-images img');
  const dots = gallery.querySelectorAll('.gallery-dot');
  const totalImages = images.length;
  
  galleryState[galleryId] = (galleryState[galleryId] - 1 + totalImages) % totalImages;
  
  images.forEach((img, i) => img.classList.toggle('active', i === galleryState[galleryId]));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === galleryState[galleryId]));
}

function nextGalleryImage(event, galleryId) {
  event.stopPropagation();
  const gallery = document.querySelector(`[data-gallery="${galleryId}"]`);
  if (!gallery) return;
  
  const images = gallery.querySelectorAll('.gallery-images img');
  const dots = gallery.querySelectorAll('.gallery-dot');
  const totalImages = images.length;
  
  galleryState[galleryId] = (galleryState[galleryId] + 1) % totalImages;
  
  images.forEach((img, i) => img.classList.toggle('active', i === galleryState[galleryId]));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === galleryState[galleryId]));
}

function goToGalleryImage(event, galleryId, index) {
  event.stopPropagation();
  const gallery = document.querySelector(`[data-gallery="${galleryId}"]`);
  if (!gallery) return;
  
  const images = gallery.querySelectorAll('.gallery-images img');
  const dots = gallery.querySelectorAll('.gallery-dot');
  
  galleryState[galleryId] = index;
  
  images.forEach((img, i) => img.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

// =====================
// Categories
// =====================
function initCategories() {
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

// =====================
// Favorites
// =====================
function initFavorites() {
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      this.classList.toggle('active');
    });
  });
}

// =====================
// Initialize App
// =====================
document.addEventListener('DOMContentLoaded', function() {
  // Initialize theme
  initTheme();
  
  // Theme toggle listener
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Initialize hero slider
  initHeroSlider();
  
  // Initialize categories
  initCategories();
  
  // Initialize favorites
  initFavorites();
  
  // Close modal on escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeModal();
      closeLightbox();
    }
  });
});
