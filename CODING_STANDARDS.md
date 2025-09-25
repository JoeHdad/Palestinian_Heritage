# Coding Standards and Conventions

This document outlines the coding standards and conventions to follow when contributing to the Palestinian Heritage Website project.

## General Principles

- Write clean, readable, and maintainable code
- Follow the principle of "Don't Repeat Yourself" (DRY)
- Use meaningful names for variables, functions, and classes
- Write self-documenting code with appropriate comments
- Keep functions and methods small and focused on a single responsibility

## Python (Backend - Django)

### Style Guide
- Follow PEP 8 (Python Enhancement Proposal 8)
- Use 4 spaces for indentation (no tabs)
- Limit lines to 79 characters for code, 72 for docstrings
- Use snake_case for variables and functions
- Use CamelCase for classes

### Best Practices
- Use type hints where possible
- Write docstrings for all public functions, classes, and methods
- Handle exceptions appropriately
- Use Django's built-in authentication and authorization
- Follow Django's project structure conventions

### Code Structure
- Organize code into logical modules
- Use Django's Model-View-Template (MVT) pattern correctly
- Keep business logic in models and services, not in views
- Use Django REST Framework conventions for API development

## JavaScript/React (Frontend)

### Style Guide
- Use ESLint and Prettier for code formatting
- Use camelCase for variables and functions
- Use PascalCase for components and classes
- Use 2 spaces for indentation
- Limit lines to 80 characters

### React Best Practices
- Use functional components with hooks
- Keep components small and reusable
- Use prop types or TypeScript for type checking
- Follow React's component lifecycle best practices
- Use Redux Toolkit for state management

### Code Structure
- Organize components by feature
- Use custom hooks for reusable logic
- Keep API calls in separate service files
- Use environment variables for configuration

## HTML/CSS

- Use semantic HTML5 elements
- Follow BEM (Block Element Modifier) methodology for CSS
- Use Tailwind CSS utility classes consistently
- Ensure responsive design with mobile-first approach
- Optimize images and assets for web performance

## Git and Version Control

- Write clear, concise commit messages
- Use branches for features and bug fixes
- Rebase before merging to keep history clean
- Follow conventional commit format: `type(scope): description`

## Testing

- Write unit tests for all new features
- Aim for good test coverage (>80%)
- Use descriptive test names
- Test both positive and negative scenarios

## Documentation

- Keep README.md up to date
- Document API endpoints
- Use comments for complex logic
- Maintain a changelog for releases

## Security

- Never commit sensitive information (API keys, passwords)
- Use environment variables for configuration
- Validate and sanitize all user inputs
- Follow OWASP guidelines for web security

## Performance

- Optimize database queries
- Use caching where appropriate
- Minimize bundle size for frontend
- Implement lazy loading for images and components

## Accessibility

- Follow WCAG 2.1 guidelines
- Ensure keyboard navigation works
- Provide alt text for images
- Use proper color contrast ratios