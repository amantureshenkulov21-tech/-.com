// Тилдер базасы
const langPack = {
    ky: { news: "Жаңылыктар", professions: "Кесиптер", tempJobs: "Жумуш орундары", addJob: "Жарыя кошуу", auth: "Кирүү", profile: "Профиль" },
    ru: { news: "Новости", professions: "Профессии", tempJobs: "Вакансии", addJob: "Подать объявление", auth: "Вход", profile: "Профиль" }
};

let currentLang = localStorage.getItem('profi_lang') || 'ky';
let currentTheme = localStorage.getItem('profi_theme') || 'light';

// 40 Кесиптин толук тизмеси
const professionsList = [
    { nameKy: "Веб программист (HTML, CSS, JS, Node.js)", nameRu: "Веб-программист (HTML, CSS, JS, Node.js)", cat: "it" },
    { nameKy: "SMM адиси / Таргетолог", nameRu: "SMM-специалист / Таргетолог", cat: "it" },
    { nameKy: "Мобилдик иштеп чыгуучу", nameRu: "Мобильный разработчик", cat: "it" },
    { nameKy: "UI/UX Дизайнер", nameRu: "UI/UX Дизайнер", cat: "it" },
    { nameKy: "Системалык администратор", nameRu: "Системный администратор", cat: "it" },
    { nameKy: "Врач-терапевт", nameRu: "Врач-терапевт", cat: "med" },
    { nameKy: "Стоматолог", nameRu: "Стоматолог", cat: "med" },
    { nameKy: "Фармацевт", nameRu: "Фармацевт", cat: "med" },
    { nameKy: "Мед айым / Мед ага", nameRu: "Медицинская сестра / Брат", cat: "med" },
    { nameKy: "Педиатр", nameRu: "Педиатр", cat: "med" },
    { nameKy: "Архитектор", nameRu: "Архитектор", cat: "build" },
    { nameKy: "Куруучу-инженер", nameRu: "Инженер-строитель", cat: "build" },
    { nameKy: "Электрик", nameRu: "Электрик", cat: "build" },
    { nameKy: "Сантехник", nameRu: "Сантехник", cat: "build" },
    { nameKy: "Ширетүүчү (Сварщик)", nameRu: "Сварщик", cat: "build" },
    { nameKy: "Менеджер по продажам", nameRu: "Менеджер по продажам", cat: "service" },
    { nameKy: "Бухгалтер", nameRu: "Бухгалтер", cat: "service" },
    { nameKy: "Юрист / Адвокат", nameRu: "Юрист / Адвокат", cat: "other" },
    { nameKy: "Мугалим", nameRu: "Учитель / Преподаватель", cat: "other" },
    { nameKy: "Котормочу", nameRu: "Переводчик", cat: "other" },
    { nameKy: "Логист", nameRu: "Логист", cat: "service" },
    { nameKy: "Айдоочу (Жүк ташуучу)", nameRu: "Водитель (Дальнобойщик)", cat: "service" },
    { nameKy: "Тигүүчү", nameRu: "Швея", cat: "other" },
    { nameKy: "Ашпозчу", nameRu: "Повар", cat: "service" },
    { nameKy: "Кондитер", nameRu: "Кондитер", cat: "service" },
    { nameKy: "Косметолог", nameRu: "Косметолог", cat: "service" },
    { nameKy: "Чач тарач", nameRu: "Парикмахер", cat: "service" },
    { nameKy: "Маникюр мастери", nameRu: "Мастер маникюра", cat: "service" },
    { nameKy: "Бариста", nameRu: "Бариста", cat: "service" },
    { nameKy: "Официант", nameRu: "Официант", cat: "service" },
    { nameKy: "Фитнес тренер", nameRu: "Фитнес-тренер", cat: "other" },
    { nameKy: "Психолог", nameRu: "Психолог", cat: "other" },
    { nameKy: "Риэлтор", nameRu: "Риэлтор", cat: "service" },
    { nameKy: "Видеограф / Монтажёр", nameRu: "Видеограф / Монтажер", cat: "it" },
    { nameKy: "Журналист / Редактор", nameRu: "Журналист / Редактор", cat: "other" },
    { nameKy: "Копирайтер", nameRu: "Копирайтер", cat: "it" },
    { nameKy: "Агроном", nameRu: "Агроном", cat: "other" },
    { nameKy: "Ветеринар", nameRu: "Ветеринар", cat: "med" },
    { nameKy: "Тарбиячы (Бала бакча)", nameRu: "Воспитатель", cat: "other" },
    { nameKy: "Экскурсовод (Гид)", nameRu: "Гид / Экскурсовод", cat: "service" }
];

// Баштапкы жумуш орундары
let initialJobs = [
    { titleKy: "Кафеде официант", titleRu: "Официант в кафе", descKy: "Студенттер үчүн ыңгайлуу график. Айлыгы күнүмдүк.", descRu: "Удобный график для студентов. Оплата ежедневная.", cat: "service" },
    { titleKy: "Фитнес клубга администратор", titleRu: "Администратор в фитнес-клуб", descKy: "Кара-Көл шаарындагы жаңы спорт залга администратор керек.", descRu: "В новый спортзал в городе Кара-Көл требуется администратор.", cat: "service" }
];

// Өтмөктөрдү которуу (SPA)
function showTab(tabId, btn) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    
    document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
}

// Кесиптерди чыгаруу
function renderProfessions(filter = 'all') {
    const container = document.getElementById('profGrid');
    container.innerHTML = '';
    const filtered = filter === 'all' ? professionsList : professionsList.filter(p => p.cat === filter);
    
    filtered.forEach(prof => {
        const title = currentLang === 'ky' ? prof.nameKy : prof.nameRu;
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<h3>${title}</h3><span class="tag">${currentLang === 'ky' ? 'Актуалдуу' : 'Актуально'}</span>`;
        container.appendChild(card);
    });
}

function filterProfessions() {
    renderProfessions(document.getElementById('categoryFilter').value);
}

// Жумуштарды чыгаруу (Кошулган жарыялар менен)
function renderJobs() {
    const container = document.getElementById('dynamicJobsGrid');
    container.innerHTML = '';
    
    initialJobs.forEach((job, index) => {
        const title = currentLang === 'ky' ? job.titleKy : job.titleRu;
        const desc = currentLang === 'ky' ? job.descKy : job.descRu;
        const btnText = currentLang === 'ky' ? 'Жумушка орношуу' : 'Откликнуться';
        
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${title}</h3>
            <p style="margin: 12px 0; min-height: 50px;">${desc}</p>
            <button class="btn" onclick="openApplyModal('${title}')">${btnText}</button>
        `;
        container.appendChild(card);
    });
}

// Жаңы жарыя кошуу логикасы
function handleCreateJob(e) {
    e.preventDefault();
    const title = document.getElementById('newJobTitle').value;
    const desc = document.getElementById('newJobDesc').value;
    const cat = document.getElementById('newJobCat').value;

    const newJob = { titleKy: title, titleRu: title, descKy: desc, descRu: desc, cat: cat };
    initialJobs.unshift(newJob); // Жаңысын башына кошот
    
    renderJobs();
    e.target.reset();
    showTab('tempJobs', document.querySelectorAll('nav button')[2]);
}

// Модалдык терезе логикасы
function openApplyModal(jobName) {
    document.getElementById('modalJobTitle').innerText = jobName;
    document.getElementById('jobModal').style.display = 'flex';
}
function closeModal() { document.getElementById('jobModal').style.display = 'none'; }

function submitApplication(e) {
    e.preventDefault();
    alert(currentLang === 'ky' ? 'Сиздин билдирүүңүз кабыл алынды! Иш берүүчү сиз менен байланышат.' : 'Ваша заявка принята! Работодатель свяжется с вами.');
    closeModal();
    e.target.reset();
}

// Авторизация
function checkAuth() {
    const user = localStorage.getItem('profi_user');
    if(user) {
        document.getElementById('loginFormBlock').style.display = 'none';
        document.getElementById('profileBlock').style.display = 'block';
        document.getElementById('displayUser').innerText = user;
        document.getElementById('authBtn').innerText = user;
    } else {
        document.getElementById('loginFormBlock').style.display = 'block';
        document.getElementById('profileBlock').style.display = 'none';
        document.getElementById('authBtn').innerText = currentLang === 'ky' ? 'Кирүү' : 'Вход';
    }
}

function handleLogin(e) {
    e.preventDefault();
    const name = document.getElementById('username').value;
    localStorage.setItem('profi_user', name);
    checkAuth();
}

function handleLogout() {
    localStorage.removeItem('profi_user');
    checkAuth();
}

// Кара / Жарык тема
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.body.className = currentTheme === 'dark' ? 'dark-theme' : '';
    document.getElementById('themeBtn').innerText = currentTheme === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('profi_theme', currentTheme);
}

// Тил которгуч тутуму
function toggleLang() {
    currentLang = currentLang === 'ky' ? 'ru' : 'ky';
    localStorage.setItem('profi_lang', currentLang);
    applyLanguage();
}

function applyLanguage() {
    document.getElementById('langBtn').innerText = currentLang === 'ky' ? 'RU' : 'KY';
    
    // Бардык тексттерди атрибуттар боюнча которуу
    document.querySelectorAll('[data-ky]').forEach(el => {
        el.innerText = currentLang === 'ky' ? el.getAttribute('data-ky') : el.getAttribute('data-ru');
    });
    
    // Формалардын placeholder энбелгилерин жаңылоо
    document.querySelectorAll('.form-group label').forEach(el => {
        el.innerText = currentLang === 'ky' ? el.getAttribute('data-ky') : el.getAttribute('data-ru');
    });

    renderProfessions();
    renderJobs();
    checkAuth();
}

// Ишке киргизүү
document.addEventListener('DOMContentLoaded', () => {
    if(currentTheme === 'dark') {
        document.body.className = 'dark-theme';
        document.getElementById('themeBtn').innerText = '☀️';
    }
    applyLanguage();
});