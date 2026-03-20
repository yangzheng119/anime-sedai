# anime-sedai

一个列出历年知名动漫的项目，供用户选择看过的动漫，并导出为图片。

## 功能特点

- 📅 按年份展示动漫列表
- ✅ 支持选择看过的动漫
- 🌐 多语言支持（中文/英文）
- 🖼️ 导出为图片功能
- 📋 生成包含观看记录的提示文本
- 🎨 响应式设计，适配不同设备
<img width="1872" height="926" alt="image" src="https://github.com/user-attachments/assets/37a5aead-91a2-4d69-9e31-13f22ee2af4d" />

## 技术栈

- React
- TypeScript
- Vite
- Tailwind CSS
- sonner (toast 通知)
- modern-screenshot (图片导出)

## 快速开始

### 安装依赖

```bash
bun install
```

### 运行开发服务器

```bash
bun dev
```

### 构建生产版本

```bash
bun run build
```

## 项目结构

```
├── src/
│   ├── app.tsx          # 主应用组件
│   ├── i18n.ts          # 国际化配置
│   ├── i18n-context.tsx # 国际化上下文
│   ├── hooks.ts         # 自定义钩子
│   ├── LanguageToggle.tsx # 语言切换组件
│   ├── main.tsx         # 应用入口
│   └── index.css        # 全局样式
├── anime-data.ts        # 动漫数据
├── package.json         # 项目配置
├── tsconfig.json        # TypeScript 配置
└── vite.config.ts       # Vite 配置
```

## 如何使用

1. 在页面上选择你看过的动漫（点击动漫标题即可）
2. 使用顶部的按钮进行操作：
   - **全选**：选择所有动漫
   - **清除**：清除所有选择
   - **复制图片**：将结果复制到剪贴板
   - **下载图片**：下载结果为图片文件
3. 下方的提示文本区域会自动生成包含你观看记录的文本，可用于分享或其他用途

## 数据说明

- 动漫数据存储在 `anime-data.ts` 文件中
- 包含从 2006 年到 2025 年的知名动漫
- 每个动漫包含中文、英文和日文标题，以及评分

## 贡献

欢迎提交 Issue 和 Pull Request 来帮助改进这个项目！

## 许可证

MIT
