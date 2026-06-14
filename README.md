# UniPortal — Student Biodata Portal

A clean, responsive front-end web application that allows university students to register, log in, reset their password, and view their biodata profile on a personal dashboard.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Pages & Functionality](#pages--functionality)
- [Tech Stack](#tech-stack)
- [Design System](#design-system)
- [Getting Started](#getting-started)
- [Backend Integration](#backend-integration)
- [Form Validation Rules](#form-validation-rules)
- [Responsive Behaviour](#responsive-behaviour)
- [Known Limitations & TODOs](#known-limitations--todos)

---

## Overview

UniPortal is a static front-end prototype for a university student portal. It covers the full authentication flow — registration, login, and password reset — and presents a student's biodata on a structured dashboard after sign-in. All API calls are stubbed with `TODO` comments, making it straightforward to wire up a real backend.

---

## Features

- Student registration with full biodata collection
- Login with basic credential validation
- Forgot password flow with simulated email confirmation UI
- Personal dashboard displaying academic, personal, and contact information
- Client-side form validation with inline error messages
- Fully responsive layout (mobile → tablet → desktop)
- Accessible, semantic HTML throughout

---

## Project Structure

```
uni-portal/
├── index.html              # Login page (entry point)
├── styles.css              # Global stylesheet (shared across all pages)
├── pages/
│   ├── register.html       # Student registration form
│   ├── dashboard.html      # Student biodata dashboard
│   └── forgot.html         # Forgot / reset password page
└── js/
    ├── login.js            # Login form logic
    ├── register.js         # Registration form validation & submission
    ├── dashboard.js        # Dashboard data population
    └── forgot.js           # Forgot password form logic
```

---

## Pages & Functionality

### `index.html` — Login

- Entry point of the application.
- Collects **email** and **password**.
- Shows an inline error banner if either field is empty.
- On success, redirects to `pages/dashboard.html`.
- Includes links to the registration and forgot-password pages.
- Split-panel layout: form on the left, motivational quote panel on the right (visible on desktop).

### `pages/register.html` — Student Registration

- Collects a full biodata profile:
  - Full Name, Student ID
  - Email Address
  - Password & Confirm Password
  - Date of Birth, Gender
  - Nationality, Phone Number
  - Residential Address
  - Program / Course, Level / Year of Study
- All fields are validated client-side before submission.
- On successful validation, redirects to `pages/dashboard.html`.

### `pages/dashboard.html` — Student Dashboard

- Displays the logged-in student's biodata in three cards:
  - **Academic Details** — Student ID, Program, Level
  - **Personal Information** — Full Name, Date of Birth, Gender, Nationality
  - **Contact Information** — Email, Phone, Address
- Populated dynamically via `dashboard.js` using a `populateDashboard(user)` function.
- Sidebar contains the UniPortal brand and a **Sign Out** button that returns to `index.html`.

### `pages/forgot.html` — Forgot Password

- Accepts the student's email address.
- On submission, hides the form and displays a success message:  
  _"If an account exists for [email], you will receive a password reset email shortly."_
- A **Return to Login** button appears after the success state.

---

## Tech Stack

| Layer     | Technology                                                       |
| --------- | ---------------------------------------------------------------- |
| Markup    | HTML5 (semantic elements)                                        |
| Styling   | CSS3 (custom properties, CSS Grid, Flexbox)                      |
| Scripting | Vanilla JavaScript (ES6+)                                        |
| Fonts     | Google Fonts — Fraunces (headings), DM Sans (body)               |
| Backend   | None (stubbed — see [Backend Integration](#backend-integration)) |

No build tools, frameworks, or package managers are required.

---

## Design System

All design tokens are defined as CSS custom properties in `styles.css`:

| Token                | Value     | Usage                            |
| -------------------- | --------- | -------------------------------- |
| `--color-plum`       | `#2D1B3D` | Primary brand, headings, sidebar |
| `--color-coral`      | `#E8745C` | Accent, buttons, card borders    |
| `--color-cream`      | `#F5EDE0` | Page background                  |
| `--color-mustard`    | `#D4A24C` | Brand text, author citations     |
| `--color-soft-white` | `#FAF6EE` | Card backgrounds, inputs         |
| `--color-charcoal`   | `#1A1418` | Body text                        |
| `--color-error`      | `#d32f2f` | Validation errors                |
| `--color-success`    | `#2e7d32` | Success messages                 |
| `--font-heading`     | Fraunces  | All `h1`–`h6` elements           |
| `--font-body`        | DM Sans   | All body text and inputs         |

---

## Getting Started

No installation or build step is needed. Just open the project in a browser.

**Option 1 — Open directly:**

```
Open index.html in any modern browser.
```

**Option 2 — Serve locally (recommended to avoid path issues):**

```bash
# Using VS Code Live Server extension — right-click index.html → "Open with Live Server"

# Or using Python
python -m http.server 8080
# Then visit http://localhost:8080
```

> Note: The `pages/` directory references `../styles.css` and `../js/*.js` via relative paths, so serving from the project root is recommended.

---

## Backend Integration

All API calls are stubbed in the JavaScript files with `TODO` comments. Replace each stub with a real `fetch` call to your backend:

**Login** (`js/login.js`):

```js
// Replace the direct redirect with:
fetch("/api/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
})
  .then((res) => res.json())
  .then((data) => {
    if (data.success) window.location.href = "pages/dashboard.html";
  });
```

**Registration** (`js/register.js`):

```js
// Replace the direct redirect with:
const formData = Object.fromEntries(new FormData(this));
fetch("/api/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData),
})
  .then((res) => res.json())
  .then((data) => {
    if (data.success) window.location.href = "pages/dashboard.html";
  });
```

**Dashboard** (`js/dashboard.js`):

```js
// Replace the commented-out fetch with:
fetch("/api/student/me")
  .then((res) => res.json())
  .then((user) => populateDashboard(user));
```

**Forgot Password** (`js/forgot.js`):

```js
// Replace the stub with:
fetch("/api/forgot-password", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email }),
});
```

---

## Form Validation Rules

All validation is handled client-side in `js/register.js`. Errors are shown inline beneath each field.

| Field            | Rule                             |
| ---------------- | -------------------------------- |
| Full Name        | Required (non-empty)             |
| Student ID       | Required (non-empty)             |
| Email            | Must match standard email format |
| Password         | Minimum 6 characters             |
| Confirm Password | Must match the Password field    |
| Date of Birth    | Required                         |
| Gender           | Must select an option            |
| Nationality      | Required (non-empty)             |
| Phone Number     | Required (non-empty)             |
| Address          | Required (non-empty)             |
| Program          | Required (non-empty)             |
| Level            | Must select an option            |

Login validation (`js/login.js`) checks that both email and password fields are non-empty before submission.

---

## Responsive Behaviour

The layout adapts across three breakpoints defined in `styles.css`:

| Breakpoint | Behaviour                                                                                                                               |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `< 640px`  | Single-column form layout; stacked form rows                                                                                            |
| `≥ 640px`  | Form rows switch to two-column grid                                                                                                     |
| `≥ 768px`  | Dashboard biodata cards switch to a two-column grid                                                                                     |
| `≥ 1024px` | Auth pages show the split hero panel; dashboard sidebar becomes a fixed left column (280px, sticky); biodata grid becomes three columns |

---

## Known Limitations & TODOs

- No real authentication — login accepts any non-empty credentials.
- Dashboard data is not persisted; `populateDashboard()` must be called with real API data.
- No session management or protected routes — the dashboard is accessible directly via URL.
- Password reset does not send an actual email; the success state is purely cosmetic.
- No CSRF protection, rate limiting, or server-side validation (backend not yet implemented).
- `pages/forgot.html` and `pages/register.html` reference JS files via a relative path (`../js/`) — ensure the server serves from the project root.
