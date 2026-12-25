# 版度 Folio · 公众号 / 今日头条极简排版编辑器

线上地址：https://folio-editor.leuonlee.workers.dev/

## 核心功能
- **4 套官方设计主题**：`01 极简留白 (Air)`、`02 财经观察 (Ledger)`、`03 科技数码 (Signal)`、`04 杂志专栏 (Atlas)`，支持实时对比预览、个人模板管理与一键撤销/重做。
- **今日头条 3 种安全发布模式**：默认「原生文字模式」（100% 保留真实文字、自动识别标准与非标准标题为原生 `<h2>`/`<h3>`、0 自动转图），另支持「混合排版模式」与「视觉还原模式」，附带发布前结构保留检查与最终输出预览。
- **微信公众号内联导出与 3x 高清转图**：自动解析主题 CSS 变量并内联输出；支持非破坏性 3x Retina 转图与等宽缩放对比预览。
- **AI 智能排版 & AI 智能配图 & 公众号封面**：
  - AI 排版：内置免费 `Qwen 2.5 32B` / `DeepSeek R1 32B` / `Llama 3.3 70B`，并支持接入 OpenRouter (`:free` 模型) 与 Gemini API，自带原文一致性保护校验。
  - 公众号封面 (`900×383` 2.35:1 + `1:1` 朋友圈方图)：支持「杂志文字封面（0 秒出图，4 套主题同源）」与「AI 画面封面」。
  - AI 正文插图：内置免费 `Leonardo Lucid Origin` / `Leonardo Phoenix 1.0` / `Flux-1-Schnell`，并支持 OpenRouter 生图模型。
- **本地多文章草稿箱**：基于浏览器 IndexedDB 持久化存储，支持文件夹、收藏、回收站、20 个自动历史版本与 JSON 备份导入/导出。

## 目录结构
- `index.html` / `style.css`：编辑器主界面与 4 套官方主题 CSS
- `themes.js`：4 套官方主题定义、个人模板、内联 CSS 导出与今日头条原生文字序列化器
- `app.js`：编辑器核心逻辑、撤销/重做、历史版本、AI 排版与发布前检查
- `p1-features.js`：三种工作模式、精细排版参数、多文章草稿箱、主题预览、AI 配图与封面生成器
- `db.js`：IndexedDB 本地草稿存储与多标签页冲突检测
- `worker.js` / `wrangler.toml`：Cloudflare Workers 服务端与 Workers AI 接口
- `logo.svg` / `favicon.svg` / `icons/`：版度 folio 纯矢量品牌图标与扩展图标

## 部署到 Cloudflare Workers
```bash
npx wrangler deploy
```
