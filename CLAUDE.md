# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个Chrome扩展程序，专门用于从洛斯阿拉莫斯国家实验室(LANL)网站 `aphysics2.lanl.gov` 自动提取物理化学材料数据。该扩展程序使用Manifest V3格式，通过智能DOM解析提取数据并保存为.TOP格式文件。

## 核心架构组件

### 1. 扩展清单 (manifest.json)
- **权限**: `activeTab`, `downloads`
- **主机权限**: 仅限 `aphysics2.lanl.gov` 域名
- **快捷键**: Ctrl+Shift+E (Mac: Cmd+Shift+E) 用于快速数据提取

### 2. 内容脚本 (content.js)
- **主要功能**: 在LANL网站页面中运行，负责DOM解析和数据提取
- **核心逻辑**: 
  - 优先查找 `code.text-muted` 元素
  - 包含8个备选选择器策略
  - 文本标准化功能（处理不间断空格等特殊字符）
  - 重试机制和错误处理
- **关键函数**: `normalizeText()` - 标准化提取的文本数据

### 3. 后台服务工作者 (background.js)
- **功能**: 处理快捷键命令和标签页监听
- **快捷键处理**: 监听 `extract-data` 命令，自动触发数据提取和下载
- **文件命名**: 默认保存为 `untitled.TOP`

### 4. 弹窗界面 (popup.html/popup.js)
- **UI设计**: 现代化渐变背景，响应式设计
- **功能**: 单按钮操作，状态显示，重试机制
- **错误处理**: 包含超时检测和网络错误重试逻辑

## 开发和测试

### 加载扩展
```bash
# 在Chrome中加载开发版本
1. 打开 chrome://extensions/
2. 开启"开发者模式"
3. 点击"加载已解压的扩展程序"
4. 选择项目文件夹
```

### 测试功能
- **目标网站**: https://aphysics2.lanl.gov/results
- **测试数据**: 包含 "Number of T" 和 "TOPS results" 的页面
- **调试**: 在浏览器控制台中调用 `window.testLANLExtractor()`

### 文件结构要求
确保所有必需文件存在：
- `manifest.json` - 扩展配置
- `content.js` - 内容脚本
- `background.js` - 后台脚本  
- `popup.html` - 弹窗界面
- `popup.js` - 弹窗逻辑
- `icon16.png`, `icon48.png`, `icon128.png` - 图标文件

## 数据提取逻辑

### 选择器优先级
1. `code.text-muted` (主选择器)
2. `pre`, `code` (通用代码元素)
3. `.results pre`, `.results code` (结果区域)
4. 样式匹配: `div[style*="font-family: monospace"]`
5. 文本内容匹配: 包含 "Number of T" 和 "TOPS results"

### 文本处理
- 不间断空格 (U+00A0) → 普通空格 (U+0020)
- 其他Unicode空白字符标准化
- 保持原始数据格式和缩进

## 修改指南

### 添加新选择器
在 `content.js` 的 `alternatives` 数组中添加：
```javascript
const alternatives = [
  'your-new-selector',
  // ... existing selectors
];
```

### 修改文件格式
在 `popup.js` 和 `background.js` 中更改：
```javascript
filename: 'your-filename.ext'  // 替换 'untitled.TOP'
```

### 扩展到其他网站
1. 修改 `manifest.json` 中的 `host_permissions`
2. 更新 `content_scripts` 的 `matches` 模式
3. 调整 `content.js` 中的元素选择器

## 安全考量

- 仅在指定域名 `aphysics2.lanl.gov` 下运行
- 不收集用户个人信息
- 所有数据处理在本地完成
- 下载权限仅用于保存提取的数据

## 错误处理模式

- **重试机制**: 网络问题自动重试3次
- **超时控制**: 10秒请求超时
- **降级策略**: 主选择器失效时使用备选方案
- **用户反馈**: 详细的状态提示和错误信息