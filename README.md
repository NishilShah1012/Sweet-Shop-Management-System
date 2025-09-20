# Sweet Shop Web Application

This is a full-stack web application for a sweet shop, featuring a user-facing storefront and a comprehensive admin panel for managing products, inventory, and orders.

## Features

*   **User Authentication:** Secure user registration and login functionality.
*   **Role-Based Access Control:** Differentiates between regular users and administrators, with a dedicated admin panel.
*   **Product Management:** Admins can perform full CRUD (Create, Read, Update, Delete) operations on sweets.
*   **Inventory Control:** Admins can view inventory levels and quickly restock products.
*   **Modern UI/UX:** A responsive user interface built with React and ShadCN/UI, featuring interactive elements like modals for editing and confirmation dialogs for destructive actions.
*   **Backend API:** A robust set of RESTful API endpoints built with Node.js and Express for handling application logic.

---

## Test Report

This section outlines the testing strategy for the Sweet Shop application. A combination of unit, integration, and end-to-end (E2E) tests are used to ensure the reliability and correctness of the codebase.

### Frontend Testing

The frontend, built with React, is tested using **Jest** and **React Testing Library**. These tests verify that individual components render correctly and that user interactions behave as expected.

**To run the frontend tests:**

```bash
cd frontend
npm test
```

This will launch the Jest test runner in watch mode, providing immediate feedback on your component tests.

### Backend Testing

The Node.js and Express backend is tested using **Jest** and **Supertest**. These tests focus on the API endpoints, ensuring that they correctly handle requests, perform the intended business logic, and return the expected responses and status codes.

**To run the backend tests:**

```bash
cd backend
npm test
```

This command will execute the API integration tests and provide a report on their status.

### End-to-End (E2E) Testing

E2E tests are implemented using **Cypress**. These tests simulate real user scenarios by running tests in a browser, verifying that the entire application—from the UI to the database—works together seamlessly.

**To run the E2E tests:**

1.  **Open Cypress:**

    ```bash
    cd frontend
    npx cypress open
    ```

2.  **Run Tests:**
    From the Cypress interface, you can select and run the desired E2E test files.

---

## My AI Usage

### AI Tool Used

For this project, I utilized **Gemini**, a large language model from Google, as my primary AI development assistant.

### How I Used Gemini

Gemini was deeply integrated into my development workflow for a variety of tasks, including:

*   **Authentication Flow Refactoring:** I used Gemini to debug and streamline the user authentication process. It helped identify inefficiencies in the frontend login component, refactored the backend registration and login routes to return consistent user data (`token`, `isAdmin`, `user`), and fixed a critical "cannot read properties on undefined" error that occurred post-registration.

*   **Implementing Role-Based Access Control:** Gemini was responsible for implementing the logic that differentiates between regular users and administrators. This included creating the backend logic to set an `isAdmin` flag based on environment variables and conditionally rendering the "Admin" navigation link in the site header for authorized users.

*   **UI/UX Enhancements:** I tasked Gemini with improving the user experience in the Admin Panel. It refactored the UI to replace an inline editing form with a more user-friendly pop-up modal. It also implemented an `AlertDialog` to require user confirmation before deleting a product, preventing accidental data loss.

*   **Backend Integration:** Gemini was instrumental in connecting the frontend `AdminPanel` component to the live backend API. It removed all the initial mock data and replaced it with asynchronous `axios` API calls to fetch, create, update, and delete products, as well as manage inventory restocking.

*   **Generating Documentation:** I instructed Gemini to generate this `README.md` file, including this detailed section about its own usage, based on the project requirements.

### Reflection on AI's Impact

Using Gemini as a coding partner significantly accelerated the development process and enhanced the quality of the final application. Instead of spending extensive time on boilerplate code, debugging complex state management issues, or manually wiring up API calls, I could offload those tasks to the AI. This allowed me to focus more on higher-level architectural decisions and the overall user experience.

Gemini's ability to quickly refactor components (like moving from an inline editor to a modal) and implement new features (like the delete confirmation) made the development process feel more fluid and iterative. It was not just a code generator but a problem-solving tool that helped identify issues and propose robust solutions. This collaborative workflow made development faster and resulted in a more polished and reliable application. 