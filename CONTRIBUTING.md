# Contributing to LANL TOPS Data Extractor

We love your input! We want to make contributing to LANL TOPS Data Extractor as easy and transparent as possible, whether it's:

- Reporting a bug
- Discussing the current state of the code
- Submitting a fix
- Proposing new features
- Becoming a maintainer

## Development Process

We use GitHub to host code, to track issues and feature requests, as well as accept pull requests.

### Pull Requests

1. Fork the repo and create your branch from `main`.
2. If you've added code that should be tested, add tests.
3. If you've changed APIs, update the documentation.
4. Ensure the test suite passes.
5. Make sure your code lints.
6. Issue that pull request!

### Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lanl-tops-extractor.git
   cd lanl-tops-extractor
   ```

2. **Load in Chrome for development**
   - Open `chrome://extensions/`
   - Enable Developer mode
   - Click "Load unpacked" and select the project folder

3. **Make your changes**
   - Edit source files as needed
   - Test on actual LANL pages
   - Check the browser console for errors

4. **Test your changes**
   - Reload the extension in Chrome
   - Test on `https://aphysics2.lanl.gov/results`
   - Verify all functionality works correctly

## Code Style

### JavaScript Guidelines

- Use ES6+ features where appropriate
- Follow consistent indentation (2 spaces)
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Example:
```javascript
// Good
async function extractDataFromPage() {
  const elements = document.querySelectorAll('code.text-muted');
  return elements.length > 0 ? elements[0].textContent : null;
}

// Bad
async function getData() {
  var x = document.querySelectorAll('code.text-muted');
  if(x.length>0)return x[0].textContent;else return null;
}
```

### HTML/CSS Guidelines

- Use semantic HTML elements
- Follow BEM methodology for CSS classes
- Ensure responsive design
- Test across different screen sizes

## Testing

### Manual Testing Checklist

- [ ] Extension loads without errors
- [ ] Icon appears in toolbar
- [ ] Popup opens correctly
- [ ] Data extraction works on LANL pages
- [ ] Download dialog appears
- [ ] Files save correctly
- [ ] Keyboard shortcut functions
- [ ] Error handling works for edge cases

### Test Data

Use these LANL pages for testing:
- `https://aphysics2.lanl.gov/results` (main results page)
- Any page containing "Number of T" or "TOPS results" data

## Bug Reports

We use GitHub issues to track public bugs. Report a bug by [opening a new issue](https://github.com/yourusername/lanl-tops-extractor/issues).

**Great Bug Reports** tend to have:

- A quick summary and/or background
- Steps to reproduce
  - Be specific!
  - Give sample data if possible
- What you expected would happen
- What actually happens
- Notes (possibly including why you think this might be happening, or stuff you tried that didn't work)

### Bug Report Template

```markdown
**Bug Description**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

**Expected Behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment**
- OS: [e.g. Windows 10, macOS Big Sur]
- Browser: [e.g. Chrome 96]
- Extension Version: [e.g. 1.0.0]

**Additional Context**
Add any other context about the problem here.
```

## Feature Requests

We use GitHub issues to track feature requests. Request a feature by [opening a new issue](https://github.com/yourusername/lanl-tops-extractor/issues) with the "enhancement" label.

**Great Feature Requests** include:

- Clear description of the feature
- Explanation of why this feature would be useful
- Possible implementation approach
- Examples or mockups if applicable

## License

By contributing, you agree that your contributions will be licensed under its MIT License.

## Code of Conduct

### Our Pledge

We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, sex characteristics, gender identity and expression, level of experience, education, socio-economic status, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards

Examples of behavior that contributes to creating a positive environment include:

- Using welcoming and inclusive language
- Being respectful of differing viewpoints and experiences
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

## Questions?

Feel free to contact the maintainers if you have any questions about contributing.