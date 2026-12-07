/* ==============================================
   Zhang Ziqi — Main JS
   Parchment / Wireframe Edition
   ============================================== */

// Scroll-triggered fade-in animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.edu-item, .pub-item, .project-item, .activity-item').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// English / Chinese content switch
const translations = {
    en: {
        currentlyLabel: 'Currently',
        currentlyValue: 'MPhil in Computational Linguistics, NLP · PolyU',
        online: 'Online',
        navAbout: 'About',
        navEducation: 'Education',
        navPublications: 'Publications',
        navProjects: 'Projects',
        navBeyond: 'Beyond',
        aboutTitle: 'About Me',
        aboutBody: "Nice to meet you! I'm an MPhil student in Computational Linguistics at The Hong Kong Polytechnic University (PolyU), supervised by Prof. Emmanuele Chersoni. Building on my background in linguistics and artificial intelligence, my research explores human-centered large language models. Currently, I am collaborating with Prof. Chersoni on research using language models to detect and assess mental health conditions.\n\nOutside of research, I'm passionate about outdoor activities, writing, and music. I serve as first flute in the PolyU Orchestra and have performed at various concerts and music festivals.\n\nIf we share similar interests, feel free to reach out—I'd love to connect!",
        educationTitle: 'Education',
        university: 'The Hong Kong Polytechnic University',
        degree: 'B.A. Linguistics & Translation · AI & Data Analytics (Secondary Major)',
        coursework: 'Coursework: Machine Learning, AI, Data Structures, NLP',
        publicationsTitle: 'Publications',
        projectsTitle: 'Projects',
        beyondTitle: 'Beyond Research'
    },
    zh: {
        currentlyLabel: '目前',
        currentlyValue: '香港理工大学 · 计算语言学 MPhil',
        online: '在线',
        navAbout: '关于',
        navEducation: '教育',
        navPublications: '论文',
        navProjects: '项目',
        navBeyond: '研究之外',
        aboutTitle: '关于我',
        aboutBody: '你好！我是香港理工大学（PolyU）计算语言学方向的哲学硕士（MPhil）研究生，师从 Emmanuele Chersoni 教授。结合语言学与人工智能的背景，我的研究聚焦于以人为本的大语言模型。目前，我正与 Prof. Chersoni 合作开展一项关于使用语言模型检测与评估心理疾病的研究。\n\n在学术之外，我热爱户外活动、写作和音乐演奏。我担任香港理工大学管弦乐团的长笛首席，曾参与多场音乐会和音乐节演出。\n\n如果我们有相似的兴趣，欢迎随时联系我，很高兴与你交流！',
        educationTitle: '教育经历',
        university: '香港理工大学',
        degree: '语言学与翻译文学士 · 人工智能与数据分析（副主修）',
        coursework: '课程：机器学习、人工智能、数据结构、自然语言处理',
        publicationsTitle: '学术论文',
        projectsTitle: '研究项目',
        beyondTitle: '研究之外'
    }
};

const languageToggle = document.querySelector('.language-toggle');
let currentLanguage = 'en';

function setLanguage(language) {
    currentLanguage = language;
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (translations[language][key]) element.textContent = translations[language][key];
    });

    languageToggle.innerHTML = language === 'en'
        ? '<span class="language-toggle-active">EN</span><span class="language-toggle-separator">/</span><span>中文</span>'
        : '<span>EN</span><span class="language-toggle-separator">/</span><span class="language-toggle-active">中文</span>';
    languageToggle.setAttribute('aria-pressed', String(language === 'zh'));
    languageToggle.setAttribute('aria-label', language === 'en' ? '切换为中文' : 'Switch to English');
}

languageToggle?.addEventListener('click', () => {
    setLanguage(currentLanguage === 'en' ? 'zh' : 'en');
});
