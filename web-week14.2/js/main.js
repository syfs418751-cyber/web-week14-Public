const translations = {
  ko: {
    navHome: '홈',
    navAbout: '자기소개',
    navGuestbook: '방명록',
    heroEyebrow: '웹 프로그래밍 기말 과제',
    heroText:
      '주걸의 개인 방명록 사이트입니다. 홈, 자기소개, 방명록 세 페이지로 구성되어 있습니다.',
    changeGreeting: '인사말 바꾸기',
    goGuestbook: '방명록 작성하기',
    counterTitle: '클릭 카운터',
    clickMe: '클릭!',
    resetCount: '카운터 초기화',
    clicks: '번 클릭',
    greeting1: '안녕하세요, 주걸입니다!',
    greeting2: '반가워요! 오늘도 좋은 하루 보내세요.',
    greeting3: 'Welcome! 주걸의 방명록에 오신 것을 환영합니다.',
    homeCardTitle: '홈',
    homeCardText: '인사말, 다크 모드, 클릭 카운터를 확인할 수 있습니다.',
    aboutCardTitle: '자기소개',
    aboutCardText: '주걸의 소개와 이 사이트를 만든 이유를 확인합니다.',
    guestbookCardTitle: '방명록',
    guestbookCardText: '글 작성, 목록 조회, 수정, 삭제, 번호 조회를 실습합니다.',
    aboutTitle: '자기소개',
    aboutIntro:
      '안녕하세요. 저는 주걸입니다. 이 사이트는 웹 프로그래밍 기말 과제로 만든 개인 방명록 웹사이트입니다.',
    aboutName: '이름',
    aboutNickname: '닉네임',
    aboutRole: '역할',
    aboutRoleValue: '웹 프로그래밍 수강생',
    aboutInterest: '관심사',
    aboutInterestValue: '웹 개발, 게임, 한국 생활',
    aboutEdit: '이 내용은 원하는 대로 수정할 수 있습니다.',
    footerText: '© 2026 주걸 · Web Week 14 Personal Guestbook'
  },
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navGuestbook: 'Guestbook',
    heroEyebrow: 'Web Programming Final Project',
    heroText:
      'This is Zhou Jie’s personal guestbook website with Home, About, and Guestbook pages.',
    changeGreeting: 'Change greeting',
    goGuestbook: 'Write a message',
    counterTitle: 'Click counter',
    clickMe: 'Click!',
    resetCount: 'Reset counter',
    clicks: 'clicks',
    greeting1: 'Hello, I am Zhou Jie!',
    greeting2: 'Nice to meet you! Have a great day.',
    greeting3: 'Welcome to Zhou Jie’s guestbook!',
    homeCardTitle: 'Home',
    homeCardText: 'Check the greeting, dark mode, and click counter.',
    aboutCardTitle: 'About',
    aboutCardText: 'Read about Zhou Jie and why this site was built.',
    guestbookCardTitle: 'Guestbook',
    guestbookCardText: 'Create, list, update, delete, and find messages by ID.',
    aboutTitle: 'About me',
    aboutIntro:
      'Hello, I am Zhou Jie. This is a personal guestbook website built for the web programming final project.',
    aboutName: 'Name',
    aboutNickname: 'Nickname',
    aboutRole: 'Role',
    aboutRoleValue: 'Web programming student',
    aboutInterest: 'Interests',
    aboutInterestValue: 'Web development, games, life in Korea',
    aboutEdit: 'You can replace this content with your own introduction.',
    footerText: '© 2026 Zhou Jie · Web Week 14 Personal Guestbook'
  }
};

const navToggle = document.querySelector('#navToggle');
const navLinks = document.querySelector('#navLinks');
const themeToggle = document.querySelector('#themeToggle');
const langToggle = document.querySelector('#langToggle');
const greeting = document.querySelector('#greeting');
const greetingBtn = document.querySelector('#greetingBtn');
const countBtn = document.querySelector('#countBtn');
const resetCountBtn = document.querySelector('#resetCountBtn');
const clickCount = document.querySelector('#clickCount');

let currentLang = localStorage.getItem('web14-lang') || 'ko';
let currentTheme =
  localStorage.getItem('web14-theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
let greetingIndex = 0;
let count = Number(localStorage.getItem('web14-click-count') || 0);

function t(key) {
  return translations[currentLang][key] || key;
}

function updateGreeting() {
  if (!greeting) return;
  greeting.textContent = t(`greeting${greetingIndex + 1}`);
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('web14-lang', lang);
  document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[lang][key]) {
      element.placeholder = translations[lang][key];
    }
  });

  if (langToggle) {
    langToggle.textContent = lang === 'ko' ? 'EN' : '한국어';
    langToggle.setAttribute(
      'aria-label',
      lang === 'ko' ? 'Switch to English' : '한국어로 변경'
    );
  }

  greetingIndex = 0;
  updateGreeting();
}

function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('web14-theme', theme);
  document.documentElement.dataset.theme = theme;

  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    themeToggle.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }
}

function updateCount() {
  if (clickCount) clickCount.textContent = String(count);
  localStorage.setItem('web14-click-count', String(count));
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
}

if (langToggle) {
  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'ko' ? 'en' : 'ko');
  });
}

if (greetingBtn) {
  greetingBtn.addEventListener('click', () => {
    greetingIndex = (greetingIndex + 1) % 3;
    updateGreeting();
  });
}

if (countBtn) {
  countBtn.addEventListener('click', () => {
    count += 1;
    updateCount();
  });
}

if (resetCountBtn) {
  resetCountBtn.addEventListener('click', () => {
    count = 0;
    updateCount();
  });
}

document.querySelectorAll('[data-nav]').forEach((link) => {
  if (link.dataset.nav === document.body.dataset.page) {
    link.classList.add('active');
  }
});

applyTheme(currentTheme);
applyLanguage(currentLang);
updateCount();
