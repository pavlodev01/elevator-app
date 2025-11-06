# Elevator Simulation App

A simple elevator simulation app built with **React**, **TypeScript**, and **styled-components**, featuring internationalization support with **i18next**. The app allows multiple elevators to move between floors when called, simulating a building with floors and elevators.

---

## Features

- Multiple elevators with individual positions and target floors.
- Elevator movement simulation over time.
- Floor buttons to call elevators.
- Internationalization (i18n) support for multiple languages:
  - English (`en`)
  - Ukrainian (`uk`)
  - German (`de`)
  - French (`fr`)
  - Spanish (`es`)
  - Italian (`it`)
  - Polish (`pl`)
  - Chinese (`zh`)
  - Japanese (`ja`)
  - Arabic (`ar`)
- Language switcher in the top-right corner.
- Unit tests for hooks and components using **Jest** and **React Testing Library**.

---

## Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd elevator-app

# Install dependencies
npm install
```

Scripts

```
npm run dev — start the development server (Vite).
npm run build — build the production bundle.
npm run preview — preview the production build.
npm run lint — run ESLint.
npm run format — run Prettier to format code.
npm test — run Jest unit tests.
```

Project Structure

src/
├─ components/ # React components (Building, FloorButton, Elevator, etc.)
├─ hooks/ # Custom hooks (useElevator)
├─ i18n.ts # i18next configuration
├─ types/ # TypeScript types
├─ App.tsx # Root component
└─ index.tsx # React entry point

Testing

Unit tests are written using Jest and React Testing Library.

```
npm test
```
