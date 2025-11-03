# GEMINI Project Context: saveup-backend

This document provides context for the "saveup-backend" project, an expense tracker API.

## Project Overview

This is a Node.js backend project built with TypeScript and the Express framework. The primary purpose is to serve as an API for an expense tracking application. The source code is written in TypeScript and located in the `src` directory. The project uses ES modules.

- **Main Technologies:** Node.js, TypeScript, Express
- **Package Manager:** pnpm
- **Architecture:** The main application logic is defined in `src/app.ts`, which sets up the Express application. The HTTP server itself is created and started in `src/server.ts`, which imports the Express app.

## Building and Running

The following commands are available in `package.json` and should be run with `pnpm`:

- **Development:** `pnpm dev`
  - This command starts the server in development mode using `tsx`.
  - It watches for file changes and automatically restarts the server.
  - It loads environment variables from a `.env` file.

- **Build:** `pnpm build`
  - This command compiles the TypeScript source code from the `src` directory into JavaScript in the `dist` directory.

- **Production:** `pnpm start`
  - This command runs the compiled JavaScript application from the `dist` directory.

## Development Conventions

- **TypeScript:** The project uses a strict TypeScript configuration (`strict: true` in `tsconfig.json`) to enforce type safety and code quality.
- **Modules:** The project uses ES modules (`import`/`export` syntax).
- **Code Style:** While no specific linter or formatter is explicitly defined in the `devDependencies`, the existing code follows standard TypeScript and Node.js conventions.
