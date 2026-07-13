# 🎨 Dilyar·k — 沉浸式 3D / WebGL 个人网站

基于 Three.js + 原生 HTML/CSS/JS 构建的赛博朋克霓虹风个人主页。

## ✨ 特性

- **Three.js 粒子星海背景** — 自定义 GLSL 着色器发光 + 星座连线，全站固定背景
- **3D 倾斜卡片** — 鼠标跟随 rotateX/Y + 光泽扫过
- **3D 翻转名片** — 联系页正反面翻转
- **旋转渐变头像环** — 关于页 conic-gradient 动画
- **自定义磁吸光标** — 青点 + 洋红环，hover 放大
- **滚动渐显** — IntersectionObserver 驱动
- **中英文双语一键切换** — localStorage 持久化，全站实时切换
- **移动端响应式** — 自动降级粒子数、汉堡菜单

## 🛠 技术栈

- Three.js r137（CDN）
- 原生 HTML / CSS / JS（零构建依赖）
- Google Fonts（Orbitron / Rajdhani / Share Tech Mono）

## 📁 项目结构

```
personal-3d-site/
├── index.html          # 首页 — 3D 粒子星海 Hero
├── about.html          # 关于 — 头像环 + 个人资料
├── projects.html       # 项目 — 3D 倾斜卡片 + 标签筛选
├── blog.html           # 博客 — 文章卡片
├── contact.html        # 联系 — 3D 翻转名片 + 表单
├── css/
│   └── main.css        # 全局暗色霓虹样式
├── js/
│   ├── shared.js       # 导航 / 光标 / 滚动渐显 / 3D 倾斜
│   ├── three-bg.js     # Three.js 粒子星海背景
│   └── i18n.js         # 中英文双语引擎
└── data/
    ├── profile.js      # 个人信息（姓名 / 邮箱 / GitHub 等）
    ├── projects.js     # 项目数据
    ├── skills.js       # 技能数据
    └── posts.js        # 博客文章数据
```

## 🚀 本地运行

无需安装任何依赖，两种方式任选：

```bash
# 方式一：Python 本地服务器
python -m http.server 8080

# 方式二：直接双击 index.html
```

浏览器打开 `http://localhost:8080` 即可。

## ✏️ 自定义内容

所有文字内容都在 `data/` 文件夹下的 4 个 `.js` 文件中，**不用碰 HTML/CSS**：

| 文件 | 改什么 |
|------|--------|
| `data/profile.js` | 姓名 / 邮箱 / GitHub / 位置 |
| `data/projects.js` | 项目列表（增删改） |
| `data/skills.js` | 技能数据 |
| `data/posts.js` | 博客文章 |

双语字段格式：`{ zh: '中文', en: 'English' }`

## 📦 部署

### GitHub Pages
1. 推送到 GitHub 仓库
2. Settings → Pages → Branch: `main` / `(root)` → Save
3. 访问 `https://<用户名>.github.io/<仓库名>/`

### Vercel / Netlify
直接导入 GitHub 仓库，零配置自动部署。

## 📄 License

MIT License — 自由使用、修改、分发。
