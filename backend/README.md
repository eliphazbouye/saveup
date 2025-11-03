# saveup-backend

## Project Overview

This is the backend API for the `saveup` expense tracker application. It is built with Node.js, TypeScript, and Express.

## Setup Instructions

### Installation

To install the project dependencies, navigate to the project root and run:

```bash
pnpm install
```

### Environment Variables

This project uses environment variables, which are loaded from a `.env` file. Create a `.env` file in the root of the project with the following variables:

```
PORT=8000
# Add any other environment variables here
```

## Running the Project

### Development Mode

To run the server in development mode with hot-reloading:

```bash
pnpm dev
```

### Production Mode

First, build the project (see below), then start the server:

```bash
pnpm start
```

## Building the Project

To compile the TypeScript code to JavaScript:

```bash
pnpm build
```

## Linting and Formatting

*(Note: You may need to add `lint` and `format` scripts to `package.json` to use these commands directly.)*

- **Linting:** To check for linting errors:
  ```bash
pnpm lint
  ```
- **Linting (Fix):** To automatically fix linting errors:
  ```bash
pnpm lint:fix
  ```
- **Formatting:** To format the code with Prettier:
  ```bash
pnpm format
  ```

## Testing

*(Note: You may need to add `test` scripts to `package.json` to use these commands directly.)*

This project includes Jest and Vitest for testing. You can run your tests using the appropriate commands once configured in `package.json`.
