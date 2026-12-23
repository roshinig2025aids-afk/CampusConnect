# CampusConnect – Student Internship & Opportunity Platform

## 1. Project Overview

CampusConnect is a web-based platform designed to help students explore internship and career opportunities in one place.

The platform provides a simple dashboard where students can browse opportunities, search and filter listings, bookmark opportunities, and track their application progress.

**Live Demo:** https://campusconnect-ten-pi.vercel.app/

**GitHub Repository:** https://github.com/roshinig2025aids-afk/CampusConnect

## 2. Objectives

- Provide a centralized platform for exploring student opportunities.
- Make opportunity searching easier through categories and filters.
- Allow students to save interesting opportunities.
- Track application progress.
- Provide a responsive and user-friendly interface.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and build tool |
| CSS | Styling and responsive design |
| Vitest | Automated testing |
| ESLint | Code quality |
| Git & GitHub | Version control |
| GitHub Actions | CI/CD automation |
| Vercel | Production deployment |
| Browser LocalStorage | Saving bookmarks and application data |

## 4. Main Features

- Student dashboard
- Explore internship opportunities
- Search opportunities
- Category-based filtering
- Bookmark opportunities
- Application tracking
- Dashboard statistics
- Responsive user interface

## 5. System Architecture

```mermaid
flowchart TD
    A[Student] --> B[CampusConnect React UI]
    B --> C[Dashboard]
    B --> D[Explore Opportunities]
    B --> E[Bookmarks]
    B --> F[Application Tracker]
    C --> G[Sample Opportunity Data]
    D --> G
    E --> H[Browser LocalStorage]
    F --> H
```

### Architecture Explanation

1. The student interacts with the React frontend.
2. React components display the dashboard and opportunity information.
3. Sample opportunity data is provided by the frontend.
4. Bookmarks and application tracking information are stored in browser LocalStorage.
5. The application is built using Vite and deployed through Vercel.

## 6. Data and API Specifications

The current version is a frontend prototype.

- No external REST API is currently connected.
- Opportunity listings use sample data stored in the frontend.
- Bookmarks and application tracking use browser LocalStorage.
- Data is stored locally in the user's browser.

### Main Data Entities

**Opportunity**
- id
- title
- company
- category
- description

**Application Tracker**
- opportunity information
- application status

**Bookmark**
- Saved opportunity information

### Storage

Browser LocalStorage is used to retain saved bookmarks and application tracking information on the same browser and device.

There is currently no backend database or cloud synchronization.

## 7. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### Clone the Repository

```bash
git clone https://github.com/roshinig2025aids-afk/CampusConnect.git
```

### Open Project Folder

```bash
cd CampusConnect
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## 8. Available Commands

| Command | Purpose |
|---|---|
| npm run dev | Start development server |
| npm run lint | Run ESLint |
| npm run typecheck | Check TypeScript |
| npm run test:run | Run automated tests |
| npm run build | Build production application |

## 9. CI/CD Pipeline

CampusConnect uses GitHub Actions for Continuous Integration and Continuous Deployment.

Workflow file:

`.github/workflows/ci.yml`

### Continuous Integration

Whenever code is pushed to the main branch or a pull request targets main, GitHub Actions performs:

1. Checkout repository.
2. Setup Node.js.
3. Install dependencies.
4. Run ESLint.
5. Run TypeScript checks.
6. Execute automated tests.
7. Build the application.

### Continuous Deployment

After successful quality checks, pushes to the main branch trigger deployment to Vercel.

Deployment steps:

1. Install Vercel CLI.
2. Retrieve Vercel project settings.
3. Build the production application.
4. Deploy the production build.

### GitHub Repository Secrets

The workflow uses these repository secrets:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

These credentials are configured in GitHub repository settings and are not stored in the source code.

## 10. Production Deployment

**Hosting Platform:** Vercel

**Production URL:** https://campusconnect-ten-pi.vercel.app/

The application is deployed using Vercel, providing a permanent HTTPS deployment URL.

GitHub Actions automates production deployment after successful checks on the main branch.

## 11. Testing

The project uses Vitest for automated tests.

Testing commands:

```bash
npm run test:run
npm run lint
npm run typecheck
npm run build
```

These checks are also included in the GitHub Actions workflow.

## 12. Security and Configuration

- Deployment credentials are stored as GitHub repository secrets.
- Sensitive tokens should never be committed to GitHub.
- Local environment files should remain excluded from version control.
- The current prototype does not implement user authentication or backend authorization.

## 13. Current Limitations

- Opportunity listings are sample data, not live vacancies.
- No external backend API is connected.
- No user authentication is implemented.
- LocalStorage data is limited to the current browser and device.
- Applications are tracked within the platform; they are not submitted to employers automatically.

## 14. Future Enhancements

- Backend integration.
- Student registration and login.
- Database integration.
- Live internship listings.
- Employer dashboard.
- Real application submission.
- Cloud-based data synchronization.

## 15. Conclusion

CampusConnect demonstrates a student opportunity platform developed using React and TypeScript, together with an automated CI/CD pipeline.

The project integrates GitHub Actions for automated quality checks and Vercel for production deployment. It demonstrates frontend development, version control, automated testing, build verification, and cloud deployment.

---

**Project:** CampusConnect  
**Category:** Student Internship & Opportunity Platform  
**Deployment:** Vercel  
**CI/CD:** GitHub Actions