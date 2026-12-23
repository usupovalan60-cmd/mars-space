/* =========================================================
   MARS Space — Auth, Validation, Theme, i18n & Profile Logic
   ========================================================= */

const STORAGE_KEYS = {
  STUDENT: "mars_student",
  THEME: "mars_theme",
  LANG: "mars_lang",
};

/**
 * База студентов для проверки правильности данных
 */
const STUDENTS_DB = [
  {
    id: "123456",
    phone: "+998901112233",
    password: "mars2026",
    firstName: "Azizbek",
    lastName: "Karimov",
    coins: 1240,
    group: "Frontend-24",
    teacher: "Javohir Tursunov",
    level: 14,
    xp: 3450,
    streak: 12,
    rating: "Top 5%",
  },
  {
    id: "456789",
    phone: "+998901234567",
    password: "student123",
    firstName: "Madina",
    lastName: "Rakhimova",
    coins: 1890,
    group: "Python-19",
    teacher: "Dilshod Akhmedov",
    level: 18,
    xp: 4620,
    streak: 19,
    rating: "Top 3%",
  },
  {
    id: "777888",
    phone: "+998937778899",
    password: "123456",
    firstName: "Sardorbek",
    lastName: "Alimov",
    coins: 960,
    group: "UI/UX-11",
    teacher: "Kamola Saidova",
    level: 11,
    xp: 2780,
    streak: 8,
    rating: "Top 10%",
  },
];

const I18N = {
  uz: {
    langLabel: "O’zb",
    themeLight: "Светлый фон",
    themeDark: "Тёмный фон",
    offerLink: "Offerta imzolash",
    welcomeTitle: "Spacega xush kelibsiz",
    roleStudent: "O’quvchiman",
    roleParent: "Ota-onaman",
    qrLogin: "QR code orqali kirish",
    submitBtn: "Подтвердить",
    offerModalTitle: "Публичная оферта MARS IT School",
    offerModalText:
      "MARS Space platformasi MARS IT School o‘quvchilari va ota-onalari uchun mo‘ljallangan. Bu yerda guruhingiz, ustozingiz va Mars Coins balansingiz saqlanadi.",
    understood: "Tushunarli",
    errEmpty: "Modme ID (yoki telefon raqam) va parolni kiriting.",
    errShortPass: "Parol kamida 4 ta belgidan iborat bo‘lishi kerak.",
    errInvalidCreds: "Modme ID / telefon raqam yoki parol noto‘g‘ri.",
    successLogin: "Muvaffaqiyatli kirildi! Profil ochilmoqda...",
    logoutBtn: "Выйти",
    studentBadge: "Студент MARS",
    parentBadge: "Кабинет родителя",
    coinsBalanceLabel: "Баланс Mars Coins",
    coinsShopHint: "Доступно для обмена в Mars Shop",
    labelFirstName: "Имя",
    labelLastName: "Фамилия",
    labelCoins: "Коины",
    labelGroup: "Группа",
    labelTeacher: "Учитель",
    labelPhone: "Телефон / Modme ID",
    progressTitle: "Прогресс обучения",
    statLevel: "Уровень",
    statStreak: "Дней подряд",
    statRating: "Рейтинг группы",
    claimBonus: "🎁 Забрать ежедневный бонус (+25 коинов)",
    bonusClaimed: "✓ Ежедневный бонус уже получен (+25 коинов)",
    storageTitle: "Данные в localStorage",
  },
  ru: {
    langLabel: "Рус",
    themeLight: "Светлый фон",
    themeDark: "Тёмный фон",
    offerLink: "Подписать оферту",
    welcomeTitle: "Добро пожаловать в Space",
    roleStudent: "Я ученик",
    roleParent: "Я родитель",
    qrLogin: "Войти через QR-код",
    submitBtn: "Подтвердить",
    offerModalTitle: "Публичная оферта MARS IT School",
    offerModalText:
      "Платформа MARS Space предназначена для учеников и родителей MARS IT School. Здесь отображаются ваши учебные группы, преподаватели, задания и баланс Mars Coins.",
    understood: "Понятно",
    errEmpty: "Заполните Modme ID (или номер телефона) и пароль.",
    errShortPass: "Пароль должен содержать минимум 4 символа.",
    errInvalidCreds: "Неверный Modme ID / номер телефона или пароль.",
    successLogin: "Успешный вход! Открываем профиль...",
    logoutBtn: "Выйти",
    studentBadge: "Студент MARS",
    parentBadge: "Кабинет родителя",
    coinsBalanceLabel: "Баланс Mars Coins",
    coinsShopHint: "Доступно для обмена в Mars Shop",
    labelFirstName: "Имя",
    labelLastName: "Фамилия",
    labelCoins: "Коины",
    labelGroup: "Группа",
    labelTeacher: "Учитель",
    labelPhone: "Телефон / Modme ID",
    progressTitle: "Прогресс обучения",
    statLevel: "Уровень",
    statStreak: "Дней подряд",
    statRating: "Рейтинг группы",
    claimBonus: "🎁 Забрать ежедневный бонус (+25 коинов)",
    bonusClaimed: "✓ Ежедневный бонус уже получен (+25 коинов)",
    storageTitle: "Данные в localStorage",
  },
  en: {
    langLabel: "Eng",
    themeLight: "Light",
    themeDark: "Dark",
    offerLink: "Sign Offer",
    welcomeTitle: "Welcome to Space",
    roleStudent: "I am a student",
    roleParent: "I am a parent",
    qrLogin: "Sign in with QR code",
    submitBtn: "Confirm",
    offerModalTitle: "MARS IT School Public Offer",
    offerModalText:
      "MARS Space is the official student & parent portal for MARS IT School showing your group, teacher, and Mars Coins balance.",
    understood: "Got it",
    errEmpty: "Please enter your Modme ID (or phone number) and password.",
    errShortPass: "Password must be at least 4 characters long.",
    errInvalidCreds: "Incorrect Modme ID / phone number or password.",
    successLogin: "Login successful! Opening profile...",
    logoutBtn: "Log out",
    studentBadge: "MARS Student",
    parentBadge: "Parent View",
    coinsBalanceLabel: "Mars Coins Balance",
    coinsShopHint: "Ready to spend in Mars Shop",
    labelFirstName: "First Name",
    labelLastName: "Last Name",
    labelCoins: "Coins",
    labelGroup: "Group",
    labelTeacher: "Teacher",
    labelPhone: "Phone / Modme ID",
    progressTitle: "Learning Progress",
    statLevel: "Level",
    statStreak: "Day Streak",
    statRating: "Group Rank",
    claimBonus: "🎁 Claim daily bonus (+25 coins)",
    bonusClaimed: "✓ Daily bonus claimed (+25 coins)",
    storageTitle: "Saved in localStorage",
  },
};

function getCurrentLang() {
  const saved = localStorage.getItem(STORAGE_KEYS.LANG);
  return saved && I18N[saved] ? saved : "uz";
}

function t(key) {
  const lang = getCurrentLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.uz[key] || key;
}

/* =========================================================
   Theme Management (Светлый фон / Тёмный фон)
   ========================================================= */
function applyTheme(theme) {
  const validTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", validTheme);
  localStorage.setItem(STORAGE_KEYS.THEME, validTheme);

  document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
    const isActive = btn.getAttribute("data-theme-btn") === validTheme;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function initThemeControls() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  applyTheme(savedTheme);

  document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.getAttribute("data-theme-btn"));
    });
  });
}

/* =========================================================
   Language Dropdown
   ========================================================= */
function applyLanguage(lang) {
  const validLang = I18N[lang] ? lang : "uz";
  localStorage.setItem(STORAGE_KEYS.LANG, validLang);
  document.documentElement.lang = validLang;

  const labelEl = document.getElementById("currentLangLabel");
  if (labelEl) {
    labelEl.textContent = I18N[validLang].langLabel;
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[validLang][key]) {
      el.textContent = I18N[validLang][key];
    }
  });

  document.querySelectorAll(".lang-option").forEach((opt) => {
    opt.classList.toggle("active", opt.getAttribute("data-lang") === validLang);
  });
}

function initLanguageControls() {
  applyLanguage(getCurrentLang());

  const trigger = document.getElementById("langTrigger");
  const menu = document.getElementById("langMenu");
  if (!trigger || !menu) return;

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.toggle("open");
    trigger.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".lang-option").forEach((opt) => {
    opt.addEventListener("click", () => {
      const lang = opt.getAttribute("data-lang");
      applyLanguage(lang);
      menu.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !trigger.contains(e.target)) {
      menu.classList.remove("open");
      trigger.setAttribute("aria-expanded", "false");
    }
  });
}

/* =========================================================
   Helpers
   ========================================================= */
function normalizePhoneOrId(value) {
  const trimmed = value.trim();
  const digitsOnly = trimmed.replace(/\D/g, "");
  if (digitsOnly.length === 9) {
    return "998" + digitsOnly;
  }
  return digitsOnly || trimmed.toLowerCase();
}

function findStudentAccount(identifier, password) {
  const normInput = normalizePhoneOrId(identifier);
  return STUDENTS_DB.find((student) => {
    const idMatch = student.id === identifier.trim();
    const phoneMatch = normalizePhoneOrId(student.phone) === normInput;
    return (idMatch || phoneMatch) && student.password === password;
  });
}

function saveStudentToStorage(matchedStudent, role = "student") {
  const studentPayload = {
    firstName: matchedStudent.firstName,
    lastName: matchedStudent.lastName,
    coins: matchedStudent.coins,
    group: matchedStudent.group,
    teacher: matchedStudent.teacher,
    id: matchedStudent.id,
    phone: matchedStudent.phone,
    role,
    level: matchedStudent.level,
    xp: matchedStudent.xp,
    streak: matchedStudent.streak,
    rating: matchedStudent.rating,
    bonusClaimed: false,
  };
  localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(studentPayload));
  return studentPayload;
}

/* =========================================================
   Login Page Logic
   ========================================================= */
function initLoginPage() {
  const loginForm = document.getElementById("loginForm");
  if (!loginForm) return;

  const authCard = document.getElementById("authCard");
  const identifierInput = document.getElementById("loginIdentifier");
  const passwordInput = document.getElementById("loginPassword");
  const togglePasswordBtn = document.getElementById("togglePassword");
  const submitBtn = document.getElementById("submitBtn");
  const feedbackEl = document.getElementById("formFeedback");
  const roleTabs = document.getElementById("roleTabs");

  let selectedRole = "student";

  // 1. Глазок пароля
  if (togglePasswordBtn && passwordInput) {
    const eyeOff = togglePasswordBtn.querySelector(".icon-eye-off");
    const eyeOn = togglePasswordBtn.querySelector(".icon-eye-on");

    togglePasswordBtn.addEventListener("click", () => {
      const isPassword = passwordInput.type === "password";
      passwordInput.type = isPassword ? "text" : "password";
      togglePasswordBtn.setAttribute("aria-pressed", String(isPassword));
      togglePasswordBtn.setAttribute(
        "aria-label",
        isPassword ? "Скрыть пароль" : "Показать пароль"
      );
      if (eyeOff && eyeOn) {
        eyeOff.classList.toggle("hidden", isPassword);
        eyeOn.classList.toggle("hidden", !isPassword);
      }
      passwordInput.focus();
    });
  }

  // Переключатель роли (O'quvchiman / Ota-onaman)
  if (roleTabs) {
    roleTabs.setAttribute("data-active", "student");
    roleTabs.querySelectorAll(".role-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        selectedRole = tab.getAttribute("data-role") || "student";
        roleTabs.setAttribute("data-active", selectedRole);
        roleTabs.querySelectorAll(".role-tab").forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("active", active);
          btn.setAttribute("aria-selected", String(active));
        });
      });
    });
  }

  // 2. Кнопка следит за заполнением данных и становится яркой
  function updateSubmitButtonState() {
    const hasIdentifier = identifierInput.value.trim().length > 0;
    const hasPassword = passwordInput.value.trim().length > 0;
    const ready = hasIdentifier && hasPassword;

    submitBtn.disabled = !ready;
    submitBtn.classList.toggle("is-ready", ready);
  }

  function clearErrors() {
    identifierInput.classList.remove("is-invalid");
    passwordInput.classList.remove("is-invalid");
    feedbackEl.className = "form-feedback";
    feedbackEl.textContent = "";
  }

  function showError(message, invalidFields = []) {
    feedbackEl.className = "form-feedback error";
    feedbackEl.textContent = message;
    invalidFields.forEach((field) => field.classList.add("is-invalid"));

    authCard.classList.remove("shake");
    void authCard.offsetWidth;
    authCard.classList.add("shake");
  }

  identifierInput.addEventListener("input", () => {
    clearErrors();
    updateSubmitButtonState();
  });

  passwordInput.addEventListener("input", () => {
    clearErrors();
    updateSubmitButtonState();
  });

  updateSubmitButtonState();

  // 3. Проверка на правильность данных + 4. Сохранение в localStorage + 5. Открытие профиля
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    const identifierVal = identifierInput.value.trim();
    const passwordVal = passwordInput.value;

    if (!identifierVal || !passwordVal) {
      showError(t("errEmpty"), [
        ...(!identifierVal ? [identifierInput] : []),
        ...(!passwordVal ? [passwordInput] : []),
      ]);
      return;
    }

    if (passwordVal.length < 4) {
      showError(t("errShortPass"), [passwordInput]);
      return;
    }

    const matchedStudent = findStudentAccount(identifierVal, passwordVal);

    if (!matchedStudent) {
      showError(t("errInvalidCreds"), [identifierInput, passwordInput]);
      return;
    }

    // Сохраняем в localStorage данные студента: имя, фамилия, коины, группа, учитель
    saveStudentToStorage(matchedStudent, selectedRole);

    feedbackEl.className = "form-feedback success";
    feedbackEl.textContent = t("successLogin");
    submitBtn.disabled = true;

    setTimeout(() => {
      window.location.href = "profile.html";
    }, 350);
  });

  // Модальное окно оферты
  const offerModal = document.getElementById("offerModal");
  const openOfferBtn = document.getElementById("openOfferModal");
  if (openOfferBtn && offerModal) {
    openOfferBtn.addEventListener("click", () => offerModal.removeAttribute("hidden"));
  }

  document.querySelectorAll("[data-close-modal]").forEach((closeBtn) => {
    closeBtn.addEventListener("click", () => {
      const modal = document.getElementById(closeBtn.getAttribute("data-close-modal"));
      if (modal) modal.setAttribute("hidden", "");
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        backdrop.setAttribute("hidden", "");
      }
    });
  });
}

/* =========================================================
   Profile Page Logic
   ========================================================= */
function initProfilePage() {
  if (!document.body.classList.contains("page-profile")) return;

  const raw = localStorage.getItem(STORAGE_KEYS.STUDENT);
  if (!raw) {
    window.location.replace("index.html");
    return;
  }

  let student;
  try {
    student = JSON.parse(raw);
  } catch {
    localStorage.removeItem(STORAGE_KEYS.STUDENT);
    window.location.replace("index.html");
    return;
  }

  if (!student || !student.firstName || !student.lastName) {
    window.location.replace("index.html");
    return;
  }

  function renderProfile(data) {
    const initials = `${data.firstName[0] || ""}${data.lastName[0] || ""}`.toUpperCase();
    const fullName = `${data.firstName} ${data.lastName}`;

    document.getElementById("studentInitials").textContent = initials;
    document.getElementById("heroFullName").textContent = fullName;
    document.getElementById("heroSubtitle").textContent = `${data.group} · ${data.teacher}`;
    document.getElementById("studentIdBadge").textContent = `ID: ${data.id || "—"}`;
    document.getElementById("studentLevelBadge").textContent = `Level ${data.level || 1}`;

    const roleBadge = document.getElementById("studentRoleBadge");
    if (roleBadge) {
      roleBadge.setAttribute(
        "data-i18n",
        data.role === "parent" ? "parentBadge" : "studentBadge"
      );
      roleBadge.textContent = t(data.role === "parent" ? "parentBadge" : "studentBadge");
    }

    document.getElementById("headerCoins").textContent = String(data.coins);
    document.getElementById("heroCoins").textContent = String(data.coins);

    document.getElementById("cardFirstName").textContent = data.firstName;
    document.getElementById("cardLastName").textContent = data.lastName;
    document.getElementById("cardCoins").textContent = `${data.coins} 🪙`;
    document.getElementById("cardGroup").textContent = data.group;
    document.getElementById("cardTeacher").textContent = data.teacher;
    document.getElementById("cardPhone").textContent = data.phone || data.id;

    const xp = data.xp || 2500;
    document.getElementById("xpText").textContent = `${xp} XP`;
    document.getElementById("xpBarFill").style.width = `${Math.min(100, Math.round((xp % 1000) / 10) + 35)}%`;
    document.getElementById("statLevel").textContent = String(data.level || 1);
    document.getElementById("statStreak").textContent = String(data.streak || 1);
    document.getElementById("statRating").textContent = data.rating || "Top 10%";

    const previewData = {
      firstName: data.firstName,
      lastName: data.lastName,
      coins: data.coins,
      group: data.group,
      teacher: data.teacher,
    };
    document.getElementById("storagePreview").textContent = JSON.stringify(previewData, null, 2);

    const bonusBtn = document.getElementById("claimBonusBtn");
    if (bonusBtn) {
      if (data.bonusClaimed) {
        bonusBtn.disabled = true;
        bonusBtn.setAttribute("data-i18n", "bonusClaimed");
        bonusBtn.textContent = t("bonusClaimed");
      } else {
        bonusBtn.disabled = false;
        bonusBtn.setAttribute("data-i18n", "claimBonus");
        bonusBtn.textContent = t("claimBonus");
      }
    }
  }

  renderProfile(student);

  const bonusBtn = document.getElementById("claimBonusBtn");
  if (bonusBtn) {
    bonusBtn.addEventListener("click", () => {
      if (student.bonusClaimed) return;
      student.coins = Number(student.coins || 0) + 25;
      student.xp = Number(student.xp || 0) + 50;
      student.bonusClaimed = true;
      localStorage.setItem(STORAGE_KEYS.STUDENT, JSON.stringify(student));
      renderProfile(student);
    });
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.STUDENT);
      window.location.href = "index.html";
    });
  }
}

/* =========================================================
   Bootstrap
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initThemeControls();
  initLanguageControls();
  initLoginPage();
  initProfilePage();
});
