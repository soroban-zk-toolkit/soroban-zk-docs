---
sidebar_position: 4
title: Contributor Guide
---

# Contributing to Soroban ZK Docs

Welcome! We are excited that you want to contribute to the Soroban ZK Toolkit documentation. Whether you're fixing a typo, improving a guide, or adding new content, your help is invaluable.

## Getting Started

### 1. Fork the Repository
Start by forking the [soroban-zk-docs](https://github.com/soroban-zk-toolkit/soroban-zk-docs) repository to your own GitHub account.

### 2. Clone Locally
Clone your fork to your local machine:

```bash
git clone https://github.com/YOUR_USERNAME/soroban-zk-docs.git
cd soroban-zk-docs
```

### 3. Install Dependencies
We recommend using `npm` or `pnpm`:

```bash
npm install
```

### 4. Run the Development Server
Start the local development server to preview your changes in real-time:

```bash
npm start
```
The site will be available at `http://localhost:3000`.

## Writing Content

### Folder Structure
- `docs/`: All documentation files (Markdown/MDX).
- `static/`: Images and other static assets.
- `docusaurus.config.ts`: Main configuration file.

### Markdown Guidelines
- Use clear, concise language.
- Follow the existing document structure (frontmatter headers).
- Use code blocks with appropriate language tags for examples.
- Ensure all links are functional.

## Submitting Your Changes

1. **Create a Branch**: Create a feature branch for your changes.
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. **Commit and Push**: Write clear commit messages.
   ```bash
   git add .
   git commit -m "docs: add guide for X"
   git push origin feat/your-feature-name
   ```
3. **Open a Pull Request**: Submit your PR to the `main` branch of the original repository. Provide a clear description of what you've changed.

## Testing and Quality Assurance

Before submitting a PR, please ensure:
- The site builds without errors: `npm run build`.
- There are no broken links (Docusaurus will warn during build).
- Code examples are accurate and formatted.

Thank you for contributing to the Soroban ZK ecosystem!
