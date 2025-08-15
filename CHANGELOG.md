# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-15

### 🎉 Initial Release

#### Added
- **Core Data Extraction**: Smart extraction of TOPS data from LANL website
- **Multiple Extraction Methods**: 
  - Extension popup interface
  - Keyboard shortcut (`Ctrl+Shift+L`)
- **Intelligent Path Memory**: Remembers last download location and filename
- **Robust Selector Strategy**: 8 fallback selectors for reliable data detection
- **Cross-Platform Support**: Works on Windows, macOS, and Linux
- **Professional UI**: Modern gradient design with status indicators
- **Error Handling**: Comprehensive retry mechanism and user feedback
- **Security**: Domain-restricted operation on LANL websites only

#### Features
- **Smart Selectors**: 
  - Primary: `code.text-muted` elements
  - Fallback: `pre`, `code`, `.results` area selectors
  - Style-based: Monospace font detection
  - Content-based: Text pattern matching for "Number of T" and "TOPS results"
- **File Management**:
  - Saves as `.tops` format
  - User-selectable download location
  - Automatic conflict resolution with unique filenames
  - Path memory across sessions
- **User Experience**:
  - Real-time status updates
  - Data preview in success messages
  - Auto-retry on network issues (up to 3 attempts)
  - 10-second request timeout protection
- **Technical**:
  - Manifest V3 compliance
  - Chrome Web Store ready
  - Minimal permissions: `activeTab`, `downloads`, `storage`
  - Host permissions limited to `aphysics2.lanl.gov`

#### Security
- ✅ No external data transmission
- ✅ Local-only data processing  
- ✅ Domain-restricted operation
- ✅ No user tracking or analytics
- ✅ Secure file handling

#### Browser Compatibility
- Chrome 88+ (Manifest V3 support required)
- Chromium-based browsers with extension support

### Development Notes
- Built with vanilla JavaScript for optimal performance
- Uses Chrome Extensions API for file downloads and storage
- Implements Chrome's service worker architecture
- Responsive design tested on various screen sizes

---

## Versioning Guidelines

This project follows [Semantic Versioning](https://semver.org/):

- **MAJOR** version for incompatible API changes
- **MINOR** version for backward-compatible functionality additions  
- **PATCH** version for backward-compatible bug fixes

## Release Process

1. Update version in `manifest.json`
2. Update this `CHANGELOG.md` with new changes
3. Create git tag: `git tag v1.0.0`
4. Push changes: `git push origin main --tags`
5. Create GitHub release with changelog notes

## Contribution Guidelines

See [README.md](README.md) for contribution guidelines and development setup instructions.