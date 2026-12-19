/* ==============================================
   Zhang Ziqi — Main JS
   Warm Cotton Paper Edition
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
        pageTitle: 'Zhang Ziqi',
        sidebarName: 'ZHANG ZIQI',
        linkEmail: 'Email',
        linkScholar: 'Google Scholar',
        online: 'Online',
        navAbout: 'About',
        navEducation: 'Education',
        navPublications: 'Publications',
        navProjects: 'Projects',
        navBeyond: 'Beyond',
        navCV: 'CV',
        aboutTitle: 'About Me',
        aboutBody: "Nice to meet you! I'm an MPhil student in Computational Linguistics at The Hong Kong Polytechnic University (PolyU), supervised by Prof. Emmanuele Chersoni. Building on my background in linguistics and artificial intelligence, my research explores human-centered large language models. Currently, I am collaborating with Prof. Chersoni on research using language models to detect and assess mental health conditions.\n\nOutside of research, I'm passionate about outdoor activities, writing, and music. I serve as first flute in the PolyU Orchestra and have performed at various concerts and music festivals.\n\nIf we share similar interests, feel free to reach out—I'd love to connect!",
        educationTitle: 'Education',
        university: 'The Hong Kong Polytechnic University',
        edu1Year: '2027.1 - Present',
        edu1Sub: '<em>MPhil in Computational Linguistics, NLP</em><br><span class="edu-secondary">Department of Language Science and Technology &middot; Supervisor: Prof. Emmanuele Chersoni</span>',
        edu2Sub: '<em>B.A. Linguistics &amp; Translation</em><br><span class="edu-secondary">Secondary Major in <em>Artificial Intelligence &amp; Data Analytics</em></span>',
        publicationsTitle: 'Publications',
        projectsTitle: 'Projects',
        proj1Title: 'Capturing Predictive Processing in Healthy Aging Using Large Language Models: An EEG-fMRI Study',
        proj1Desc: 'Extracted Surprisal and Entropy features of experimental texts from LLMs and aligned log-probability features with time-locked EEG/fMRI data to explore how computational linguistic indicators predict brain predictive processing mechanisms across the lifespan and in healthy aging populations.',
        proj1Role: 'Student Research Assistant · HKU · Apr 2026 – Present',
        proj2Title: 'IntEx-Bench: Benchmark for Multi-dimensional Semantic Understanding of LLMs',
        proj2Desc: 'Designed a 7,000+ entry multilingual benchmark with a dual evaluation framework — zero-shot CoT for explicit reasoning and contextual embedding extraction for implicit representation. Developed Semantic Feature-CoT and targeted supervised fine-tuning (SFT) to enhance compound word interpretability across extreme semantic distances.',
        proj2Role: 'Project Leader · PolyU · Oct 2025 – May 2026',
        proj3Title: 'Cantonese Spontaneous Speech Corpus & Phonetics Research',
        proj3Desc: 'Analyzed 40K+ interrogative and declarative sentences from Common Voice and OpenSLR. Built an automated pipeline for batch audio analysis using Python, Praat, and Montreal Forced Aligner, and applied Linear Mixed-Effects Models (LMM) for statistical analysis.',
        proj3Role: 'Project Leader · PolyU & HIT (Shenzhen) · May 2025 – Dec 2025',
        proj4Title: 'Curriculum Development Project for “Techniques in Language Science”',
        proj4Desc: 'Contributed to the development and writing of the teaching plan for Techniques in Language Science (CBS4953), offered by the LST Department. Introduced interdisciplinary topics integrating cognitive linguistics with AI.',
        proj4Role: 'Student Assistant · PolyU · May 2025 – Jun 2025',
        proj5Title: 'Intelligent Health Monitoring System (Multimodal LLMs)',
        proj5Desc: "Designed an intelligent elderly care system integrating NLP, speech recognition, speech synthesis, and computer vision. Advanced to the Hong Kong Regional Finals of the China International College Students' Innovation Competition 2024.",
        proj5Role: 'Project Member · CUHK & PolyU · May 2024 – Sep 2024',
        beyondTitle: 'Beyond Research',
        beyond1Title: 'First Flute — PolyU Orchestra',
        beyond1Desc: 'Tsinghua-PolyU joint concert soloist · HKGNA 2024 Hong Kong New Generation Music Festival',
        beyond1Role: 'First Flute · Sep 2023 – Present',
        beyond2Title: 'Teaching People to Use AI: Service Learning in Cambodia',
        beyond2Desc: 'Teaching primary school students in Cambodia AI tools & basic coding with Scratch and Google Teachable Machine',
        beyond2Role: 'Team Leader · Sep 2025 – Jan 2026',
        beyond3Title: 'Southeast University Summer Research Camp',
        beyond3Desc: 'Completed studies, field trips, and research activities on economics, history, and culture at Southeast University',
        beyond3Role: 'Participant · Jun 2024 – Jul 2024',
        footerCopy: '© 2026 Zhang Ziqi',
        footerVisits: 'visits'
    },
    zh: {
        pageTitle: '张子奇 — Zhang Ziqi',
        sidebarName: '张子奇',
        linkEmail: '邮箱',
        linkScholar: '谷歌学术',
        online: '在线',
        navAbout: '关于我',
        navEducation: '教育经历',
        navPublications: '学术论文',
        navProjects: '研究项目',
        navBeyond: '研究之外',
        navCV: '个人简历',
        aboutTitle: '关于我',
        aboutBody: '你好！我是香港理工大学（PolyU）计算语言学方向的哲学硕士（MPhil）研究生，师从 Emmanuele Chersoni 教授。结合语言学与人工智能的背景，我的研究聚焦于以人为本的大语言模型。目前，我正与 Prof. Chersoni 合作开展一项关于使用语言模型检测与评估心理疾病的研究。\n\n在学术之外，我热爱户外活动、写作和音乐演奏。我担任香港理工大学管弦乐团的长笛首席，曾参与多场音乐会和音乐节演出。\n\n如果我们有相似的兴趣，欢迎随时联系我，很高兴与你交流！',
        educationTitle: '教育经历',
        university: '香港理工大学',
        edu1Year: '2027.1 - 至今',
        edu1Sub: '<em>计算语言学与自然语言处理 哲学硕士（MPhil）</em><br><span class="edu-secondary">语言科学与技术学系 &middot; 导师：Prof. Emmanuele Chersoni</span>',
        edu2Sub: '<em>语言学与翻译 文学士（B.A.）</em><br><span class="edu-secondary">副主修：<em>人工智能与数据分析</em></span>',
        publicationsTitle: '学术论文',
        projectsTitle: '研究项目',
        proj1Title: '基于大语言模型探索健康老龄化中的预测加工机制：EEG-fMRI 研究',
        proj1Desc: '从多个大语言模型中提取实验文本的惊奇度（Surprisal）与信息熵（Entropy）特征，并将对数概率指标与时间锁定的 EEG/fMRI 神经影像数据对齐，探究计算语言学指标在全生命周期及健康老龄化人群中预测大脑预测加工机制的有效性。',
        proj1Role: '学生研究助理 · 香港大学（HKU） · 2026.4 – 至今',
        proj2Title: 'IntEx-Bench：大语言模型多维语义理解评测基准',
        proj2Desc: '设计并构建了包含 7,000+ 条目的多语言评测基准与双轨评估框架——通过零样本思维链（CoT）评估显式推理能力，利用上下文嵌入提取评估隐式表征能力；自主设计 Semantic Feature-CoT 框架与针对性监督微调（SFT）策略，提升模型对极端语义距离复合词的理解能力。',
        proj2Role: '项目负责人 · 香港理工大学（PolyU） · 2025.10 – 2026.5',
        proj3Title: '粤语自发语音语料库与语音学研究',
        proj3Desc: '分析了来自 Common Voice 与 OpenSLR 的 4 万余条疑问句与含疑问词陈述句语料，基于 Python、Praat 与 Montreal Forced Aligner 搭建了批量语音分析自动化流程，并运用线性混合效应模型（LMM）完成统计分析。',
        proj3Role: '项目负责人 · 香港理工大学 & 哈尔滨工业大学（深圳） · 2025.5 – 2025.12',
        proj4Title: '《语言科学技术》课程教案开发项目',
        proj4Desc: '作为学生助理参与香港理工大学语言科学与技术学系（LST）开设的《语言科学技术》（CBS4953）课程教案设计与编写，引入认知语言学与人工智能交叉的跨学科教学内容。',
        proj4Role: '学生助理 · 香港理工大学（PolyU） · 2025.5 – 2025.6',
        proj5Title: '基于多模态大模型的智能健康监测系统',
        proj5Desc: '设计面向独居老人的智能照护系统，融合自然语言处理、语音识别、语音合成与计算机视觉技术；项目晋级 2024 年中国国际大学生创新大赛香港赛区决赛。',
        proj5Role: '项目成员 · 香港中文大学 & 香港理工大学 · 2024.5 – 2024.9',
        beyondTitle: '研究之外',
        beyond1Title: '首席长笛 — 香港理工大学管弦乐团',
        beyond1Desc: '清华大学—香港理工大学联合音乐会独奏 · HKGNA 2024 香港新世代音乐节',
        beyond1Role: '首席长笛 · 2023.9 – 至今',
        beyond2Title: 'AI 科普服务学习项目 — 柬埔寨',
        beyond2Desc: '教授柬埔寨小学生使用 Scratch 与 Google Teachable Machine 学习 AI 工具与基础编程',
        beyond2Role: '队长 · 2025.9 – 2026.1',
        beyond3Title: '东南大学暑期研学营',
        beyond3Desc: '在东南大学完成经济、历史与文化相关的课程学习、实地调研与研究活动',
        beyond3Role: '营员 · 2024.6 – 2024.7',
        footerCopy: '© 2026 张子奇',
        footerVisits: '次访问'
    }
};

const languageToggle = document.querySelector('.language-toggle');
let currentLanguage = 'en';

function setLanguage(language) {
    currentLanguage = language;
    const dict = translations[language];
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    if (dict.pageTitle) document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (dict[key] !== undefined) element.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach(element => {
        const key = element.dataset.i18nHtml;
        if (dict[key] !== undefined) element.innerHTML = dict[key];
    });

    if (languageToggle) {
        languageToggle.innerHTML = language === 'en'
            ? '<span class="language-toggle-active">EN</span><span class="language-toggle-separator">/</span><span>中文</span>'
            : '<span>EN</span><span class="language-toggle-separator">/</span><span class="language-toggle-active">中文</span>';
        languageToggle.setAttribute('aria-pressed', String(language === 'zh'));
        languageToggle.setAttribute('aria-label', language === 'en' ? '切换为中文' : 'Switch to English');
    }

    try {
        localStorage.setItem('siteLanguage', language);
    } catch (_) {}
}

languageToggle?.addEventListener('click', () => {
    setLanguage(currentLanguage === 'en' ? 'zh' : 'en');
});

try {
    const saved = localStorage.getItem('siteLanguage');
    if (saved === 'zh' || saved === 'en') {
        setLanguage(saved);
    }
} catch (_) {}
