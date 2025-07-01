# BetterMail Frontend Development Plan

This document outlines the plan for developing the BetterMail application's frontend, focusing on a clean, professional, and dark-themed user interface inspired by modern email clients. We will leverage the existing `shadcn/ui` component library and Tailwind CSS to build a high-quality, responsive, and feature-rich user experience.

---

## 1. Project Setup & Architecture

- **State Management:** We will use **Zustand** for global state management. It's a lightweight, simple, and unopinionated solution perfect for managing authentication status, user information, and application-wide settings like the theme.
- **Data Fetching & Caching:** **React Query (TanStack Query)** will be used for server state management. It simplifies fetching, caching, synchronizing, and updating server data, providing a great user experience with features like automatic refetching and stale-while-revalidate.
- **Routing:** **React Router DOM** will continue to be used for all client-side routing, including protected routes for the dashboard.
- **API Service:** A dedicated API service module (`src/services/api.ts`) will be created to centralize all `fetch` or `axios` calls to the backend. This service will handle attaching the auth token to requests and standardizing error handling.

### New Directory Structure:
```
frontend/
└── src/
    ├── hooks/              # Custom hooks (e.g., useAuth, useApi)
    ├── services/           # API layer (api.ts)
    ├── store/              # Zustand state management (authStore.ts, uiStore.ts)
    ├── pages/
    │   ├── DashboardPage.tsx
    │   ├── SettingsPage.tsx
    │   └── OnboardingPage.tsx
    └── components/
        └── dashboard/        # Dashboard-specific components
            ├── layout/         # Main layout (Sidebar, Header, etc.)
            ├── email/          # Email components (List, Detail, Compose)
            ├── settings/       # Settings components (AccountForm, WebhookForm)
            └── analytics/      # Analytics widgets
```

---

## 2. Authentication Flow

The authentication flow will be simple, secure, and user-friendly.

- **Signup Page (`/signup`):**
    - **UI:** A centered card (`shadcn/ui Card`) with input fields for `name`, `email`, and `password`. Include a link to the Login page.
    - **UX:** Real-time form validation. On successful registration (API: `POST /user/register`), the user's token will be stored securely and they will be redirected to an onboarding page to add their first IMAP account.

- **Login Page (`/login`):**
    - **UI:** Similar to the signup page, but with fields for `email` and `password` only. Include a link to the Signup page.
    - **UX:** On successful login (API: `POST /user/login`), the token is stored, and the user is redirected to the main dashboard.

- **Protected Routes:**
    - A wrapper component (`<ProtectedRoute />`) will be implemented. It will check for a valid JWT from the auth store. If the token is missing or invalid, the user will be redirected to `/login`.

---

## 3. Dashboard UI/UX

The dashboard will feature a three-column layout for efficient email management, with a dark, clean aesthetic.

- **Column 1: Sidebar / Navigation Rail**
    - **Content:** Icons for major sections (Inbox, Analytics, Settings), a list of connected IMAP accounts, and a "Compose" button.
    - **UX:** Collapsible for more screen real estate. Clicking an account switches the context in the other columns.

- **Column 2: Email List**
    - **Content:** A list of emails for the selected account/folder. Each item will display sender, subject, a preview snippet, and AI-generated tags/categories.
    - **UX:** Skeleton loaders while fetching. Infinite scrolling for pagination. Multi-select for bulk actions. A prominent search bar at the top (API: `POST /email/search`).

- **Column 3: Email Detail / Content View**
    - **Content:** Displays the full content of the selected email.
    - **UX:**
        - **AI Summary:** An "AI Summary" section at the top, which can be generated on-demand (API: `POST /email/summarize`).
        - **Actions:** Buttons for Reply, Forward, Delete, etc.
        - **Smart Replies:** AI-suggested quick replies will be displayed as interactive chips.

---

## 4. Feature Implementation Plan

- **Onboarding (Add IMAP Account):**
    - **Trigger:** After the first successful signup.
    - **UI:** A full-page or modal form to add an IMAP account (API: `POST /imap/add`).
    - **UX:** Provide presets for common providers (Gmail, Outlook) to auto-fill server details. Connection status will be verified in real-time.

- **Email Sync & Listener:**
    - **UX:** An initial sync will be triggered automatically when the dashboard loads (API: `POST /email/sync`). A subtle status indicator will show the listener status (API: `POST /email/start-listener`). A manual "Sync" button will always be available.

- **Settings Page (`/settings`):**
    - **UI:** A tabbed interface.
        - **Accounts Tab:** Manage IMAP accounts (List, Edit, Delete). (API: `PUT/DELETE /imap/:id`).
        - **Webhooks Tab:** Add or remove webhook URLs for notifications (API: `POST/DELETE /user/webhook`).
        - **Profile Tab:** Update user details.

- **Analytics Page (`/analytics`):**
    - **UI:** A dashboard with data visualizations (e.g., using `Recharts`) showing email volume, response times, and productivity insights.
    - **API:** This will require new backend endpoints to provide aggregated data.

---

## 5. Styling and Component Strategy

- **Theme:** Dark mode will be the default. All components must also support a clean light mode, controlled by the `ThemeProvider`.
- **Colors:** We will use a palette of dark grays and blacks for the background, with a single vibrant accent color (e.g., electric blue or purple) for interactive elements, and semantic colors (red, green, yellow) for notifications and statuses.
- **Typography:** Use a clean, sans-serif font like Inter for readability.
- **Custom Components:** All new components will be built with responsiveness and accessibility in mind, following the patterns established by `shadcn/ui`.
