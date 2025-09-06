# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Project Structure (Atomic Design)

This project follows the Atomic Design methodology to organize components, promoting reusability and maintainability.

-   **`src/components/atoms`**: Basic HTML elements like buttons, inputs, text, etc.
-   **`src/components/molecules`**: Groups of atoms functioning as a unit (e.g., a search bar with an input and a button).
-   **`src/components/organisms`**: Groups of molecules and/or atoms forming a distinct section of an interface (e.g., a header with navigation and a logo).
-   **`src/components/templates`**: Page-level objects that place components into a layout, without any final content.
-   **`src/pages`**: Instances of templates with real content, representing the final UI.
-   **`src/hooks`**: Custom React hooks for reusable logic (e.g., `useToggle`).
-   **`src/utils`**: Utility functions and helpers (e.g., `formatDate`).
-   **`src/services`**: Logic for API calls and external service integrations (e.g., `postService` for fetching data).
-   **`src/store`**: Centralized state management using Redux (e.g., `counterReducer`, `postsReducer`).
-   **`src/styles`**: Global styles, themes, and CSS variables (e.g., `global.css`).
-   **Routing**: Implemented using `react-router-dom` for declarative navigation.

## Testing

This project uses Vitest and React Testing Library for unit and integration testing. Test files are located in the `tests/` directory.

-   **Vitest**: A blazing fast unit-test framework powered by Vite.
-   **React Testing Library**: A set of utilities that help you test React components in a user-centric way.

To run tests, refer to the official Vitest documentation for detailed setup instructions.