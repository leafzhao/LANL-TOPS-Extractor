# GitHub 发布指南 - LANL TOPS Data Extractor v1.0.0

本指南将逐步指导你将项目发布到GitHub并创建正式的v1.0.0版本。

## 📋 发布前检查清单

在开始之前，确保以下文件已准备完毕：

- [x] `manifest.json` (版本1.0.0)
- [x] 所有核心代码文件 (`popup.js`, `content.js`, `background.js`)
- [x] 图标文件 (`icon16.png`, `icon48.png`, `icon128.png`)
- [x] `README.md` (包含演示图片)
- [x] `LICENSE` (MIT许可证)
- [x] `CHANGELOG.md` (版本历史)
- [x] `CONTRIBUTING.md` (贡献指南)
- [x] `.gitignore` (Git忽略文件)
- [x] 演示图片 (`docs/images/`)

## 🚀 第一步：创建GitHub仓库

### 1.1 在GitHub网站创建新仓库

1. 登录 [GitHub.com](https://github.com)
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `lanl-tops-extractor`
   - **Description**: `Chrome extension for extracting physics and chemistry data from LANL website`
   - **Visibility**: Public (推荐，便于开源分享)
   - **不要** 勾选 "Add a README file"（我们已经有了）
   - **不要** 勾选 "Add .gitignore"（我们已经有了）
   - **不要** 选择 License（我们已经有了）

4. 点击 "Create repository"

### 1.2 记录仓库URL

创建完成后，记录下仓库的URL，格式如下：
```
https://github.com/你的用户名/lanl-tops-extractor
```

## 💻 第二步：本地Git设置

### 2.1 打开终端/命令行

导航到项目文件夹：
```bash
cd "/Users/zhaoxu/Library/CloudStorage/GoogleDrive-xu.zhao@york.ac.uk/My Drive/1.1- Project/LANL-TOPS-Extractor"
```

### 2.2 初始化Git仓库

```bash
# 初始化Git仓库
git init

# 配置用户信息（如果之前没配置过）
git config user.name "你的GitHub用户名"
git config user.email "你的GitHub邮箱"
```

### 2.3 添加文件到Git

```bash
# 添加所有文件
git add .

# 检查将要提交的文件
git status
```

你应该看到类似这样的输出：
```
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
        new file:   .gitignore
        new file:   CHANGELOG.md
        new file:   CLAUDE.md
        new file:   CONTRIBUTING.md
        new file:   LICENSE
        new file:   README.md
        new file:   background.js
        new file:   content.js
        new file:   docs/images/banner.png
        new file:   docs/images/features.png
        new file:   docs/images/workflow.png
        new file:   icon128.png
        new file:   icon16.png
        new file:   icon48.png
        new file:   installation_guide.md
        new file:   manifest.json
        new file:   popup.html
        new file:   popup.js
```

### 2.4 创建初始提交

```bash
# 创建初始提交
git commit -m "🎉 Initial release v1.0.0

- Add core Chrome extension functionality
- Implement smart data extraction from LANL website  
- Add flexible save location with path memory
- Include keyboard shortcut support (Ctrl+Shift+L)
- Add comprehensive documentation and demo images
- Include MIT license and contributing guidelines"
```

## 🔗 第三步：连接到GitHub仓库

### 3.1 添加远程仓库

```bash
# 添加远程仓库（替换为你的实际URL）
git remote add origin https://github.com/你的用户名/lanl-tops-extractor.git

# 验证远程仓库设置
git remote -v
```

### 3.2 推送代码到GitHub

```bash
# 推送主分支到GitHub
git push -u origin main
```

如果遇到认证问题，GitHub可能会提示你：
- 使用Personal Access Token (推荐)
- 或者通过浏览器登录

## 🏷️ 第四步：创建版本标签

### 4.1 创建v1.0.0标签

```bash
# 创建标注标签
git tag -a v1.0.0 -m "Release version 1.0.0

🎉 First stable release of LANL TOPS Data Extractor

Features:
- Smart data extraction from LANL website
- Flexible save location with path memory  
- Keyboard shortcut support
- Cross-platform compatibility
- Comprehensive error handling
- Modern UI design"

# 推送标签到GitHub
git push origin v1.0.0
```

### 4.2 验证标签创建

访问你的GitHub仓库页面，点击 "tags" 标签，应该能看到 v1.0.0 标签。

## 📦 第五步：创建GitHub Release

### 5.1 创建新的Release

1. 在GitHub仓库页面，点击右侧的 "Releases"
2. 点击 "Create a new release"
3. 填写以下信息：

**Choose a tag**: `v1.0.0` (选择刚创建的标签)

**Release title**: `LANL TOPS Data Extractor v1.0.0 - Initial Release`

**Describe this release**: 复制粘贴以下内容：

```markdown
# 🎉 LANL TOPS Data Extractor v1.0.0 - Initial Release

We're excited to announce the first stable release of LANL TOPS Data Extractor! This Chrome extension makes it easy to extract physics and chemistry material data from Los Alamos National Laboratory website.

## ✨ What's New

### 🔬 Core Features
- **Smart Data Extraction**: Automatically identifies and extracts TOPS data from LANL web pages
- **Flexible Saving**: Choose your preferred download location with intelligent path memory
- **Keyboard Shortcuts**: Quick extraction with `Ctrl+Shift+L` (Mac: `Cmd+Shift+L`)
- **Scientific Focus**: Specialized for physics and chemistry material data
- **Site-Specific Security**: Only activates on authorized LANL domains

### 🛠️ Technical Highlights
- **Robust Extraction Logic**: 8 fallback selectors ensure reliable data detection
- **Cross-Platform Support**: Works seamlessly on Windows, macOS, and Linux
- **Modern Architecture**: Built with Manifest V3 for optimal security and performance
- **Error Handling**: Comprehensive retry mechanism with user feedback
- **Professional UI**: Clean, responsive popup interface with status indicators

### 📁 Installation Methods

#### Method 1: Manual Installation (Developer Mode)
1. Download the latest release ZIP file
2. Extract to your preferred location
3. Open Chrome and navigate to `chrome://extensions/`
4. Enable "Developer mode" (toggle in top-right corner)
5. Click "Load unpacked" and select the extracted folder
6. Navigate to `https://aphysics2.lanl.gov/results` to test

#### Method 2: Direct Download
Download the extension files and load them directly in Chrome Developer mode.

### 🔒 Security & Privacy
- ✅ Domain-restricted to `aphysics2.lanl.gov` only
- ✅ No external data transmission
- ✅ Local-only data processing
- ✅ Minimal permissions required
- ✅ No user tracking or analytics

### 📊 Supported Data Types
- **TOPS Results**: Physics simulation data
- **Material Properties**: Chemical composition data  
- **Equation of State**: Thermodynamic parameters
- **Number of T**: Temperature-dependent measurements

### 🐛 Known Issues
None at this time. Please report any issues in the [Issues section](https://github.com/你的用户名/lanl-tops-extractor/issues).

### 🤝 Contributing
We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Full Changelog**: [v1.0.0 CHANGELOG](CHANGELOG.md)
**Installation Guide**: [INSTALLATION.md](installation_guide.md)
**Documentation**: [README.md](README.md)
```

### 5.2 添加发布文件

在 "Attach binaries" 部分：

1. 创建发布ZIP文件：
```bash
# 在项目根目录执行
zip -r lanl-tops-extractor-v1.0.0.zip . -x "*.git*" "docs/screenshots/*" "GITHUB_RELEASE_GUIDE.md"
```

2. 拖拽ZIP文件到GitHub Release页面的附件区域

### 5.3 发布设置

- ✅ 勾选 "Set as the latest release"
- ✅ 勾选 "Create a discussion for this release" (可选)
- 不要勾选 "Set as a pre-release" (这是正式版本)

### 5.4 发布Release

点击 "Publish release" 按钮完成发布。

## 🔍 第六步：验证发布结果

### 6.1 检查仓库页面

访问你的GitHub仓库，确认：
- [x] 所有文件都已上传
- [x] README.md正确显示（包含图片）
- [x] Release页面显示v1.0.0版本
- [x] 下载链接可用

### 6.2 测试下载安装

1. 从GitHub Release下载ZIP文件
2. 解压并在Chrome中测试安装
3. 验证功能正常工作

## 📈 第七步：后续维护

### 7.1 设置GitHub Pages (可选)

如果想要项目网站：
1. 在仓库 Settings > Pages
2. 选择 "Deploy from a branch"
3. 选择 "main" 分支和 "/ (root)" 目录
4. 保存设置

### 7.2 配置Issue模板

创建 `.github/ISSUE_TEMPLATE/` 目录，添加bug报告和功能请求模板。

### 7.3 添加GitHub Actions (可选)

设置自动化测试和发布流程。

## 🎯 发布后的推广

### 7.1 更新README中的链接

确保README.md中的GitHub链接都指向正确的仓库地址：
- 将 `yourusername` 替换为你的实际GitHub用户名

### 7.2 社交媒体分享

分享到相关的开发者社区：
- Reddit (r/chrome_extensions, r/webdev)
- Twitter/X
- LinkedIn
- 相关的科学计算社区

### 7.3 提交到Chrome Web Store (未来)

为了让更多用户使用，可以考虑提交到Chrome Web Store：
1. 注册Chrome开发者账户 ($5一次性费用)
2. 准备商店列表图片和描述
3. 提交审核

## ❓ 常见问题解决

### Git认证问题
如果推送时遇到认证问题：
```bash
# 设置Personal Access Token
git config --global credential.helper store
# 然后在推送时输入用户名和token
```

### 文件太大问题
如果某些文件太大无法上传：
```bash
# 检查文件大小
find . -size +50M -type f

# 将大文件添加到.gitignore
echo "大文件名" >> .gitignore
```

### 图片不显示问题
确保图片路径使用相对路径，格式为：
```markdown
![描述](docs/images/图片名.png)
```

## 🎉 恭喜！

你已经成功将LANL TOPS Data Extractor发布到GitHub！

项目现在是：
- ✅ 完全开源
- ✅ 有完整文档
- ✅ 包含专业的Release
- ✅ 准备好接受贡献
- ✅ 可以推广给更多用户

---

**需要帮助？** 如果在发布过程中遇到任何问题，请随时联系项目维护者或在仓库中创建Issue。