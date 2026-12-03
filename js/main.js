// ============================================
// ROBO SCHOOL — интерактив: слайдер, модалка, форма
// ============================================

// ---------- Данные тренеров ----------
// Биографии, кроме Марины Орловой, — заглушки: в макете показана
// только её карточка. Замените тексты на реальные при наличии.

const trainers = [
  {
    name: 'Ирина Лайм',
    role: 'преподаватель по робототехнике',
    photo: 'img/trainer-1.jpg',
    education: [
      { text: 'Сентябрь 2008 — Июнь 2013', muted: true },
      { text: 'Московский педагогический государственный университет' },
      { text: 'Факультет: Естественнонаучный' },
      { text: 'Специальность: Педагогика и методика преподавания' },
      { text: 'Форма обучения: Очная' },
      { subtitle: 'Курсы и тренинги' },
      { text: 'Март 2021 — Май 2021', muted: true },
      { text: 'Программа дополнительного образования «Робототехника в начальной школе»' },
      { text: 'Место проведения: Учебный центр R:ED LAB' }
    ],
    experience: [
      { text: '2013 — настоящее время', muted: true },
      { text: 'Преподаватель робототехники в образовательных центрах Москвы' },
      { text: 'Разработка учебно-методических комплексов для детей 6-12 лет' }
    ]
  },
  {
    name: 'Марина Орлова',
    role: 'преподаватель по робототехнике',
    photo: 'img/trainer-2.jpg',
    education: [
      { text: 'Сентябрь 1995 — Июнь 2000', muted: true },
      { text: 'Санкт-Петербургский политехнический университет Петра Великого' },
      { text: 'Факультет: Компьютерных наук и технологий' },
      { text: 'Специальность: Математика и компьютерные науки' },
      { text: 'Форма обучения: Очная' },
      { subtitle: 'Курсы и тренинги' },
      { text: 'Ноябрь 2020 — Февраль 2021', muted: true },
      { text: 'Программа дополнительного образования «3D Моделирование»' },
      { text: 'Место проведения: Институт дополнительного образования «Политех»' }
    ],
    experience: [
      { text: '2000 — настоящее время', muted: true },
      { text: 'Преподаватель робототехники и программирования' },
      { text: 'Автор методических материалов по 3D-моделированию для школьников' }
    ]
  },
  {
    name: 'Максим Петров',
    role: 'преподаватель по программированию',
    photo: 'img/trainer-3.jpg',
    education: [
      { text: 'Сентябрь 2010 — Июнь 2015', muted: true },
      { text: 'Новосибирский государственный университет' },
      { text: 'Факультет: Механико-математический' },
      { text: 'Специальность: Прикладная математика и информатика' },
      { text: 'Форма обучения: Очная' },
      { subtitle: 'Курсы и тренинги' },
      { text: 'Январь 2021 — Апрель 2021', muted: true },
      { text: 'Программа дополнительного образования «Программирование на Python»' },
      { text: 'Место проведения: Институт дополнительного образования НГУ' }
    ],
    experience: [
      { text: '2015 — настоящее время', muted: true },
      { text: 'Преподаватель программирования для школьников' },
      { text: 'Подготовка учеников к олимпиадам по информатике' }
    ]
  },
  {
    name: 'Константин Назаров',
    role: 'преподаватель по робототехнике',
    photo: 'img/trainer-4.jpg',
    education: [
      { text: 'Сентябрь 2007 — Июнь 2012', muted: true },
      { text: 'Уральский федеральный университет' },
      { text: 'Факультет: Радиотехнический' },
      { text: 'Специальность: Автоматика и управление' },
      { text: 'Форма обучения: Очная' },
      { subtitle: 'Курсы и тренинги' },
      { text: 'Октябрь 2020 — Декабрь 2020', muted: true },
      { text: 'Программа дополнительного образования «Ардуино для педагогов»' },
      { text: 'Место проведения: Учебный центр R:ED LAB' }
    ],
    experience: [
      { text: '2012 — настоящее время', muted: true },
      { text: 'Преподаватель робототехники и схемотехники' },
      { text: 'Руководитель кружка технического моделирования' }
    ]
  },
  {
    name: 'Анастасия Смирнова',
    role: 'преподаватель по программированию',
    photo: 'img/trainer-5.jpg',
    education: [
      { text: 'Сентябрь 2012 — Июнь 2017', muted: true },
      { text: 'Томский государственный университет' },
      { text: 'Факультет: Информатики' },
      { text: 'Специальность: Программная инженерия' },
      { text: 'Форма обучения: Очная' },
      { subtitle: 'Курсы и тренинги' },
      { text: 'Февраль 2021 — Май 2021', muted: true },
      { text: 'Программа дополнительного образования «Scratch и Python для детей»' },
      { text: 'Место проведения: Институт дополнительного образования ТГУ' }
    ],
    experience: [
      { text: '2017 — настоящее время', muted: true },
      { text: 'Преподаватель программирования для детей 6-12 лет' },
      { text: 'Разработка игровых обучающих программ' }
    ]
  }
];

// ---------- Слайдер тренеров ----------

const viewport = document.querySelector('.trainers__viewport');
const progressBar = document.querySelector('.trainers__progress-bar');
const prevBtn = document.querySelector('.trainers__arrow--prev');
const nextBtn = document.querySelector('.trainers__arrow--next');

function sliderStep() {
  const card = viewport.querySelector('.trainer-card');
  const gap = parseFloat(getComputedStyle(viewport.querySelector('.trainers__track')).gap) || 40;
  return card.offsetWidth + gap;
}

function updateSlider() {
  const maxScroll = viewport.scrollWidth - viewport.clientWidth;
  const progress = (viewport.scrollLeft + viewport.clientWidth) / viewport.scrollWidth;
  progressBar.style.width = Math.min(progress * 100, 100) + '%';
  prevBtn.disabled = viewport.scrollLeft <= 1;
  nextBtn.disabled = viewport.scrollLeft >= maxScroll - 1;
}

prevBtn.addEventListener('click', () => {
  viewport.scrollBy({ left: -sliderStep(), behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
  viewport.scrollBy({ left: sliderStep(), behavior: 'smooth' });
});

viewport.addEventListener('scroll', updateSlider);
window.addEventListener('resize', updateSlider);
updateSlider();

// ---------- Модальное окно ----------

const modal = document.getElementById('trainer-modal');
const modalPhoto = modal.querySelector('.modal__photo');
const modalName = modal.querySelector('.modal__name');
const modalRole = modal.querySelector('.modal__role');
const modalTabs = modal.querySelectorAll('.modal__tab');
const modalPanels = modal.querySelectorAll('.modal__panel');

function renderLines(items) {
  return items.map(item => {
    if (item.subtitle) {
      return `<h4 class="modal__subtitle">${item.subtitle}</h4>`;
    }
    const cls = item.muted ? 'modal__line modal__line--muted' : 'modal__line';
    return `<p class="${cls}">${item.text}</p>`;
  }).join('');
}

function switchTab(tabName) {
  modalTabs.forEach(tab => {
    tab.classList.toggle('is-active', tab.dataset.tab === tabName);
  });
  modalPanels.forEach(panel => {
    panel.classList.toggle('is-active', panel.dataset.panel === tabName);
  });
}

function openModal(index) {
  const trainer = trainers[index];
  if (!trainer) return;

  modalPhoto.src = trainer.photo;
  modalPhoto.alt = trainer.name;
  modalName.textContent = trainer.name;
  modalRole.textContent = trainer.role;
  modal.querySelector('[data-panel="education"]').innerHTML = renderLines(trainer.education);
  modal.querySelector('[data-panel="experience"]').innerHTML = renderLines(trainer.experience);
  switchTab('education');

  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

document.querySelectorAll('.trainer-card__more').forEach(btn => {
  btn.addEventListener('click', () => openModal(Number(btn.dataset.trainer)));
});

modal.querySelectorAll('[data-modal-close]').forEach(el => {
  el.addEventListener('click', closeModal);
});

modalTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    if (!tab.disabled) switchTab(tab.dataset.tab);
  });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});

// ---------- Форма ----------

const form = document.getElementById('signup-form');
const successMsg = form.querySelector('.signup__success');

form.addEventListener('submit', event => {
  event.preventDefault();

  let valid = true;
  form.querySelectorAll('.signup__input').forEach(input => {
    let inputValid = input.value.trim() !== '';
    if (inputValid && input.type === 'email') {
      inputValid = /^\S+@\S+\.\S+$/.test(input.value.trim());
    }
    input.classList.toggle('is-error', !inputValid);
    if (!inputValid) valid = false;
  });

  if (!valid) return;

  form.querySelectorAll('.signup__input, .signup__submit').forEach(el => {
    el.hidden = true;
  });
  successMsg.hidden = false;
});

form.querySelectorAll('.signup__input').forEach(input => {
  input.addEventListener('input', () => input.classList.remove('is-error'));
});
