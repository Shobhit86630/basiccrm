# Ever® Gauzy™ Project Analysis

## 1. Project Overview

Ever® Gauzy™ is an Open Business Management Platform designed for collaborative, on-demand, and sharing economies. It integrates ERP, CRM, HRM, ATS, and Project Management into a single unified platform.

## 2. Architecture & Tech Stack

**Monorepo Strategy:**

- **Manager:** Nx & Lerna
- **Package Manager:** Yarn

**Backend:**

- **Framework:** NestJS
- **Database:** TypeORM / MikroORM (Supports PostgreSQL, SQLite, MySQL)
- **Language:** TypeScript

**Frontend:**

- **Framework:** Angular
- **UI Library:** Ngx-admin, Nebular
- **Language:** TypeScript

**Desktop:**

- **Framework:** Electron (wrapping Angular apps)

## 3. Key Applications (`apps/`)

| Application     | Description                                                                                       |
| :-------------- | :------------------------------------------------------------------------------------------------ |
| `gauzy`         | **Main Web Application**. The primary interface for users (Admin, Employees). Built with Angular. |
| `api`           | **Main Backend API**. Serves data to the web and desktop apps. Built with NestJS.                 |
| `desktop`       | **Desktop App**. The Electron-based wrapper for the platform.                                     |
| `desktop-timer` | **Time Tracker**. A specialized desktop widget for tracking time and activity.                    |
| `agent`         | **Background Agent**. Likely handles background tasks or local machine interactions.              |
| `server`        | **Server Component**. Additional server-side logic (potentially for specific deployments).        |
| `server-api`    | **Server API**. Dedicated API for server-side operations.                                         |

## 4. Key Libraries (`packages/`)

| Package                | Description                                                                                   |
| :--------------------- | :-------------------------------------------------------------------------------------------- |
| `core`                 | **Core Business Logic**. Contains the heart of the application, data models, and services.    |
| `common`               | **Shared Types & Utils**. Common code used across both frontend and backend.                  |
| `contracts`            | **API Contracts**. Interfaces defining the shape of data exchanged between client and server. |
| `ui-core`              | **Base UI Components**. Reusable Angular components and styles.                               |
| `ui-auth`              | **Auth UI**. Login, Signup, and Password Reset screens.                                       |
| `auth`                 | **Auth Logic**. Backend authentication strategies and guards.                                 |
| `config` / `ui-config` | **Configuration**. Environment and app-level configuration management.                        |

## 5. Plugins (`packages/plugins/`)

The platform is highly extensible via plugins. Key categories include:

- **Integrations:** GitHub, Jira, Hubstaff, Upwork, Zapier, Make.com.
- **Features:**
    - `job-*`: Proposal, search, matching, employee management.
    - `knowledge-base`: Internal documentation system.
    - `videos`: Video management interactions.
    - `product-reviews`: Reviews capability.
    - `camshot` / `soundshot`: Activity monitoring extensions.

## 6. Development Workflow

- **Start All:** `yarn start` (Runs API + Gauzy UI)
- **Bootstrap:** `yarn bootstrap` (Installs dependencies)
- **Build:** `yarn build` (Builds API + UI)

## 7. Configuration

- Environment variables are managed via `.env` files (`.env.local`, `.env.docker`, etc.).
- `nx.json` defines the build pipeline and task dependencies.

## 🎨 Rebranding Status (Current Work)

The platform is being rebranded from **Ever Gauzy** to **BIGTOPSOCIAL**.

### Completed Changes:

- **Index HTML:** Updated `<title>`, `<meta author>`, and `<meta description>` in `apps/gauzy/src/index.html`.
- **Manifest:** Updated `name` and `short_name` in `apps/gauzy/src/manifest.json`.
- **Translations:** Replaced "Gauzy" with "BIGTOPSOCIAL" in `packages/ui-core/i18n/assets/i18n/en.json`.
- **Logo Component:** Updated `gauzy-logo.component.html` to prioritize the SVG logo over PNG.
- **Assets:** Created a placeholder SVG logo at `assets/images/logos/logo_Gauzy.svg`.
- **Code References:** Updated default image references in `email-history.component.ts`.
