# LANL TOPS Data Extractor

![LANL TOPS Data Extractor Banner](docs/images/banner.png)

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/yourusername/lanl-tops-extractor)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Chrome Web Store](https://img.shields.io/badge/Chrome-Extension-yellow.svg)](https://chrome.google.com/webstore)

A Chrome extension for automatically extracting physics and chemistry material data from Los Alamos National Laboratory (LANL) website `aphysics2.lanl.gov`.

## ✨ Features

![Features Overview](docs/images/features.png)

- 🔬 **Smart Data Extraction**: Automatically identifies and extracts TOPS data from LANL web pages
- ⚛️ **Scientific Focus**: Specialized for physics and chemistry material data
- 💾 **Flexible Saving**: Choose your preferred download location with path memory
- ⌨️ **Keyboard Shortcuts**: Quick extraction with `Ctrl+Shift+L` (Mac: `Cmd+Shift+L`)
- 🎯 **Site-Specific**: Only activates on authorized LANL domains
- 🔄 **Retry Mechanism**: Automatic retry for network issues
- 📱 **Modern UI**: Clean, responsive popup interface

## 🚀 Installation

### From Chrome Web Store (Recommended)
*Coming soon...*

### Manual Installation (Developer Mode)

1. **Download the Extension**
   ```bash
   git clone https://github.com/yourusername/lanl-tops-extractor.git
   cd lanl-tops-extractor
   ```

2. **Load in Chrome**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in top-right corner)
   - Click **Load unpacked**
   - Select the project folder

3. **Verify Installation**
   - Look for the LANL Data Extractor icon in your extensions toolbar
   - Navigate to `https://aphysics2.lanl.gov/results` to test

## 📖 Usage

![Workflow Diagram](docs/images/workflow.png)

### Method 1: Extension Popup
1. Navigate to any LANL physics data page (`aphysics2.lanl.gov`)
2. Click the extension icon in your toolbar
3. Click **Extract Data** button
4. Choose save location in the dialog
5. File saves as `.tops` format

### Method 2: Keyboard Shortcut
1. On any LANL page, press `Ctrl+Shift+L` (Mac: `Cmd+Shift+L`)
2. Data automatically extracts and download dialog appears
3. Choose your preferred save location

### Supported Data Types
- **TOPS Results**: Physics simulation data
- **Material Properties**: Chemical composition data
- **Equation of State**: Thermodynamic parameters
- **Number of T**: Temperature-dependent measurements

## 🛠️ Technical Details

### File Structure
```
lanl-tops-extractor/
├── manifest.json          # Extension configuration
├── popup.html             # Extension popup interface
├── popup.js               # Popup logic and UI handling
├── content.js             # Data extraction from web pages
├── background.js          # Service worker and shortcuts
├── icon16.png             # 16x16 extension icon
├── icon48.png             # 48x48 extension icon
├── icon128.png            # 128x128 extension icon
├── README.md              # This file
├── LICENSE                # MIT license
├── CHANGELOG.md           # Version history
└── CLAUDE.md              # AI assistant instructions
```

### Data Extraction Logic
The extension uses multiple selector strategies:
1. Primary: `code.text-muted` elements
2. Fallback: `pre`, `code` tags
3. Contextual: `.results` area selectors
4. Style-based: Monospace font detection
5. Content-based: Text pattern matching

### Security Features
- ✅ Domain-restricted to `aphysics2.lanl.gov`
- ✅ No external data transmission
- ✅ Local-only data processing
- ✅ Minimal permissions (activeTab, downloads, storage)
- ✅ No user tracking or analytics

## 🔧 Development

### Prerequisites
- Chrome browser (version 88+)
- Basic knowledge of JavaScript and Chrome Extensions

### Local Development
1. Clone the repository
2. Make changes to the source files
3. Reload the extension in `chrome://extensions/`
4. Test on LANL website

### Building for Production
The extension is ready for production use as-is. No build process required.

## 🐛 Troubleshooting

### Common Issues

**No data found**
- Ensure page is fully loaded
- Check that you're on a LANL results page
- Look for "Number of T" or "TOPS results" text on the page

**Download not working**
- Check Chrome download permissions
- Verify popup blocker settings
- Try using keyboard shortcut instead

**Extension not activating**
- Confirm you're on `aphysics2.lanl.gov` domain
- Refresh the page and try again
- Check extension permissions in Chrome settings

### Debug Mode
Open Chrome DevTools (`F12`) and check the Console tab for detailed error messages.

## 🤝 Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Test on actual LANL pages
- Update documentation for new features
- Ensure backward compatibility

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/lanl-tops-extractor/issues)
- **Documentation**: [Project Wiki](https://github.com/yourusername/lanl-tops-extractor/wiki)
- **Email**: your.email@example.com

## 🏷️ Version History

See [CHANGELOG.md](CHANGELOG.md) for detailed version history.

## ⚖️ Disclaimer

This extension is designed for educational and research purposes. Users are responsible for ensuring compliance with LANL website terms of service and applicable data usage policies.

## 🙏 Acknowledgments

- Los Alamos National Laboratory for providing scientific data
- Chrome Extensions API documentation and community
- Scientific research community for feedback and testing

---

**Made with ❤️ for the scientific community**