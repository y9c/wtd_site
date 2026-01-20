# 梧桐岛生命科学研究院网站克隆

这是一个完全复刻 [srils.ac.cn](https://srils.ac.cn/) 的前后端分离网站项目，支持中英文国际化。

## 项目架构

本项目采用前后端分离架构：

- **前端 (Frontend)**: React + Vite + React Router + i18next
- **后端 (Backend)**: Node.js + Express

### 目录结构

```
wtd_site/
├── backend/              # 后端服务
│   ├── index.js         # Express 服务器主文件
│   └── package.json     # 后端依赖配置
├── frontend/            # 前端应用
│   ├── src/
│   │   ├── components/  # React 组件
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── LanguageSwitcher.jsx
│   │   ├── pages/       # 页面组件
│   │   ├── services/    # API 服务
│   │   ├── i18n/        # 国际化配置
│   │   │   ├── config.js
│   │   │   └── locales/
│   │   │       ├── zh.json  # 中文翻译
│   │   │       └── en.json  # 英文翻译
│   │   └── App.jsx      # 主应用组件
│   ├── public/
│   │   └── images/      # 图片资源
│   └── package.json     # 前端依赖配置
├── scripts/             # 工具脚本
│   └── download_images.sh  # 图片下载脚本
└── README.md            # 项目说明文档
```

## 功能特性

- ✅ **完全复刻**: 所有文字和图片内容都从原始网站提取
- ✅ **国际化支持**: 支持中文/英文切换
- ✅ **响应式设计**: 支持移动端和桌面端
- ✅ **前后端完全分离**: 通过 RESTful API 通信
- ✅ **模块化组件设计**: 易于维护和扩展

## 快速开始

### 前置要求

- Node.js (v16 或更高版本)
- npm 或 yarn

### 安装依赖

#### 后端依赖

```bash
cd backend
npm install
```

#### 前端依赖

```bash
cd frontend
npm install
```

### 下载图片资源

运行图片下载脚本（可选，图片已包含在项目中）：

```bash
./scripts/download_images.sh
```

### 运行项目

#### 1. 启动后端服务

在 `backend` 目录下运行：

```bash
npm start
```

后端服务将在 `http://localhost:4000` 启动。

#### 2. 启动前端开发服务器

在 `frontend` 目录下运行：

```bash
npm run dev
```

前端应用将在 `http://localhost:5173` 启动（Vite 默认端口）。

### 语言切换

在页面右上角的 Header 区域，点击"中文"或"English"按钮即可切换语言。

## API 端点

后端提供以下 API 端点：

- `GET /api/navigation` - 获取导航菜单数据
- `GET /api/home` - 获取首页内容
- `GET /api/footer` - 获取页脚信息

## 国际化 (i18n)

项目使用 `react-i18next` 实现国际化：

- **默认语言**: 中文 (zh)
- **支持语言**: 中文 (zh), 英文 (en)
- **翻译文件**: `frontend/src/i18n/locales/`
- **语言检测**: 自动检测浏览器语言

### 添加新语言

1. 在 `frontend/src/i18n/locales/` 创建新的翻译文件（如 `ja.json`）
2. 在 `frontend/src/i18n/config.js` 中添加新语言资源
3. 在 `LanguageSwitcher.jsx` 中添加语言切换按钮

### 使用翻译

在组件中使用 `useTranslation` hook：

```jsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  return <h1>{t('home.title')}</h1>;
}
```

## 技术栈

### 前端
- **React 19** - UI 框架
- **Vite** - 构建工具和开发服务器
- **React Router** - 路由管理
- **react-i18next** - 国际化
- **Axios** - HTTP 客户端
- **CSS3** - 样式设计

### 后端
- **Node.js** - 运行时环境
- **Express** - Web 框架
- **CORS** - 跨域资源共享支持

## 构建生产版本

#### 构建前端

```bash
cd frontend
npm run build
```

构建产物将输出到 `frontend/dist` 目录。

#### 运行生产预览

```bash
cd frontend
npm run preview
```

## 开发说明

### 前后端分离架构

本项目严格遵循前后端分离原则：

1. **前端** (`frontend/`) 负责：
   - 用户界面渲染
   - 用户交互处理
   - 通过 HTTP 请求与后端通信
   - 路由管理和页面导航
   - 国际化处理

2. **后端** (`backend/`) 负责：
   - 提供 RESTful API
   - 数据管理和业务逻辑
   - 跨域资源共享配置

### 添加新页面

1. 在 `frontend/src/pages/` 创建新的页面组件
2. 在 `frontend/src/App.jsx` 中添加路由
3. 在 `frontend/src/i18n/locales/` 中添加翻译
4. 如需后端数据，在 `backend/index.js` 中添加对应的 API 端点
5. 在 `frontend/src/services/api.js` 中添加 API 调用函数

### 环境变量

前端使用 `.env` 文件配置 API 地址：

```
VITE_API_URL=http://localhost:4000
```

## 图片资源

所有图片资源存储在 `frontend/public/images/` 目录下：

- `58047374.png` - Logo
- `58058755.png` - Banner图片1
- `58053663.png` - Banner图片2
- `58324932.png` - Banner图片3

## 许可证

ISC

## 贡献

欢迎提交 Issue 和 Pull Request！
