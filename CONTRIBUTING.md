# Contributing to MERN Stack User Management

Thank you for considering contributing to this project! Here are some guidelines to help you get started.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with the following information:
- A clear description of the bug
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Your environment (OS, Node version, MongoDB version)

### Suggesting Enhancements

We welcome suggestions for new features or improvements. Please create an issue with:
- A clear description of the enhancement
- Why this enhancement would be useful
- Any potential implementation details

### Pull Requests

1. **Fork the repository** and create your branch from `main`
   ```bash
   git checkout -b feature/YourFeatureName
   ```

2. **Make your changes** and ensure:
   - Code follows the existing style
   - All tests pass (if applicable)
   - You've added tests for new functionality
   - Documentation is updated

3. **Commit your changes** with a clear commit message
   ```bash
   git commit -m "Add feature: Description of your changes"
   ```

4. **Push to your fork**
   ```bash
   git push origin feature/YourFeatureName
   ```

5. **Create a Pull Request** with:
   - Clear title and description
   - Reference to any related issues
   - Screenshots (if UI changes)

## Development Setup

1. Install dependencies:
   ```bash
   npm install
   cd client && npm install
   ```

2. Create `.env` file based on `.env.example`

3. Run development servers:
   ```bash
   # Backend
   npm run dev
   
   # Frontend (in another terminal)
   cd client && npm run dev
   ```

## Code Style

- Use meaningful variable and function names
- Add comments for complex logic
- Follow existing code formatting
- Keep functions small and focused

## Commit Message Guidelines

- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit first line to 72 characters
- Reference issues and pull requests when relevant

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Accept constructive criticism gracefully
- Focus on what's best for the community

## Questions?

Feel free to open an issue for any questions or concerns.

Thank you for contributing! 🎉
