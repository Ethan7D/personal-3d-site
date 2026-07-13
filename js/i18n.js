/* ========================================
   i18n - Bilingual (zh / en) Switch System
   ======================================== */

const I18N = {
  currentLang: localStorage.getItem('site-lang') || 'zh',

  translations: {
    /* ---- Nav ---- */
    'nav.home':     { zh: '首页',   en: 'HOME' },
    'nav.about':    { zh: '关于',   en: 'ABOUT' },
    'nav.projects': { zh: '项目',   en: 'PROJECTS' },
    'nav.stack':    { zh: '技术栈', en: 'STACK' },
    'nav.blog':     { zh: '博客',   en: 'BLOG' },
    'nav.contact':  { zh: '联系',   en: 'CONTACT' },

    /* ---- Common ---- */
    'common.viewProjects': { zh: '查看项目',     en: 'View Projects' },
    'common.getTouch':     { zh: '联系我',       en: 'Get in Touch' },
    'common.viewAll':      { zh: '查看全部项目 →', en: 'View All Projects →' },
    'common.fullStack':    { zh: '完整技术栈 →',   en: 'Full Tech Stack →' },
    'common.scroll':       { zh: '向下滚动',     en: 'SCROLL' },
    'common.footer':       { zh: '用 ♥ 和 Three.js 构建', en: 'Built with ♥ and Three.js' },
    'common.demo':         { zh: '演示',   en: 'Demo' },
    'common.code':         { zh: '代码',   en: 'Code' },

    /* ---- Index ---- */
    'index.stats':       { zh: '数据速览',   en: 'QUICK STATS' },
    'index.statsSub':    { zh: '// 大致讲述故事的数据', en: '// numbers that (roughly) tell the story' },
    'index.featured':    { zh: '精选作品',   en: 'FEATURED WORK' },
    'index.featuredSub': { zh: '// 我引以为豪的项目',   en: '// selected projects I\'m proud of' },
    'index.arsenal':     { zh: '技术武器库', en: 'TECH ARSENAL' },
    'index.arsenalSub':  { zh: '// 我用来构建东西的工具', en: '// tools I use to build things' },
    'index.languages':   { zh: '编程语言',   en: 'LANGUAGES' },
    'index.frameworks':  { zh: '框架',       en: 'FRAMEWORKS' },

    /* ---- About ---- */
    'about.title':     { zh: '关于我',     en: 'ABOUT ME' },
    'about.sub':       { zh: '// 我是谁，为什么写代码', en: '// who am I and why do I code' },
    'about.profile':   { zh: '个人资料',   en: 'PROFILE' },
    'about.hobbies':   { zh: '爱好',       en: 'HOBBIES' },
    'about.journey':   { zh: '历程',       en: 'JOURNEY' },
    'about.journeySub':{ zh: '// 我走过的路', en: '// my path so far' },
    'about.numbers':   { zh: '数据说话',   en: 'BY THE NUMBERS' },

    /* ---- About info labels ---- */
    'info.name':       { zh: '姓名',     en: 'Name' },
    'info.major':      { zh: '专业',     en: 'Major' },
    'info.university': { zh: '学校',     en: 'University' },
    'info.grade':      { zh: '年级',     en: 'Grade' },
    'info.location':   { zh: '所在地',   en: 'Location' },
    'info.email':      { zh: '邮箱',     en: 'Email' },

    /* ---- Projects ---- */
    'projects.title':    { zh: '项目',     en: 'PROJECTS' },
    'projects.sub':      { zh: '// 我构建过、从中学习的东西', en: '// things I\'ve built and learned from' },
    'projects.all':      { zh: '全部',     en: 'ALL' },
    'projects.course':   { zh: '课程项目', en: 'Course' },
    'projects.contest':  { zh: '竞赛',     en: 'Contest' },
    'projects.intern':   { zh: '实习',     en: 'Intern' },
    'projects.open':     { zh: '开源',     en: 'Open Source' },
    'projects.empty':    { zh: '项目即将上线，敬请期待', en: 'Projects coming soon, stay tuned' },

    /* ---- Stack ---- */
    'stack.title':      { zh: '技术栈',         en: 'TECH STACK' },
    'stack.sub':        { zh: '// 我的武器库',   en: '// weapons in my arsenal' },
    'stack.learning':   { zh: '正在学习',       en: 'CURRENTLY LEARNING' },
    'stack.cats.langs': { zh: '编程语言',       en: 'Languages' },
    'stack.cats.frontend': { zh: '前端开发',    en: 'Frontend' },
    'stack.cats.backend':  { zh: '后端开发',    en: 'Backend' },
    'stack.cats.tools': { zh: '工具 & 领域',    en: 'Tools & Domains' },

    /* ---- Blog ---- */
    'blog.title': { zh: '博客', en: 'BLOG' },
    'blog.sub':   { zh: '// 思考、教程与经验教训', en: '// thoughts, tutorials, and lessons learned' },
    'blog.empty': { zh: '文章即将上线，敬请期待', en: 'Articles coming soon, stay tuned' },

    /* ---- Contact ---- */
    'contact.title':    { zh: '联系我',     en: 'GET IN TOUCH' },
    'contact.sub':      { zh: '一起做点什么', en: 'let\'s build something together' },
    'contact.connect':  { zh: '社交',       en: 'CONNECT' },
    'contact.sendMsg':  { zh: '发送消息',   en: 'SEND A MESSAGE' },
    'contact.yourName': { zh: '你的名字',   en: 'YOUR NAME' },
    'contact.yourEmail':{ zh: '你的邮箱',   en: 'YOUR EMAIL' },
    'contact.subject':  { zh: '主题',       en: 'SUBJECT' },
    'contact.message':  { zh: '消息',       en: 'MESSAGE' },
    'contact.send':     { zh: '⚡ 发送消息', en: '⚡ Send Message' },
    'contact.flipHint': { zh: '[ 点击翻转 ]',     en: '[ CLICK TO FLIP ]' },
    'contact.flipBack': { zh: '[ 点击翻回 ]',     en: '[ CLICK TO FLIP BACK ]' },
    'contact.cardDesc': { zh: '点击翻转 →<br>找实习 / 合作 / 聊技术', en: 'Click to flip →<br>Internship / Collaboration / Tech Chat' },
    'contact.sentMsg':  { zh: '✓ 消息已发送！我会尽快回复你。', en: '✓ Message sent! I\'ll get back to you soon.' },
    'contact.ph.name':  { zh: '张三',       en: 'John Doe' },
    'contact.ph.email': { zh: 'john@example.com', en: 'john@example.com' },
    'contact.ph.subject':{ zh: '让我们一起合作……', en: 'Let\'s collaborate on...' },
    'contact.ph.message':{ zh: '告诉我你的项目、想法，或者只是打个招呼……', en: 'Tell me about your project, idea, or just say hi...' }
  },

  /* Translate a key string */
  t(key) {
    const tr = this.translations[key];
    if (!tr) return key;
    return tr[this.currentLang] || tr.en || key;
  },

  /* Translate a bilingual data object {zh, en} */
  tr(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[this.currentLang] || obj.en || '';
  },

  /* Apply translations to all [data-i18n] elements */
  apply() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      if (key) el.textContent = this.t(key);
    });
    // Elements with data-i18n-html (allow HTML)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.dataset.i18nHtml;
      if (key) el.innerHTML = this.t(key);
    });
    // Update html lang
    document.documentElement.lang = this.currentLang === 'zh' ? 'zh-CN' : 'en';
    // Update toggle button
    const btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = this.currentLang === 'zh' ? 'EN' : '中';
    }
  },

  /* Toggle language */
  toggle() {
    this.currentLang = this.currentLang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('site-lang', this.currentLang);
    this.apply();
    window.dispatchEvent(new CustomEvent('langchange', { detail: { lang: this.currentLang } }));
  },

  /* Init on page load */
  init() {
    this.apply();
  }
};

/* Run before DOMContentLoaded to avoid flash */
I18N.init();
document.addEventListener('DOMContentLoaded', () => I18N.apply());
