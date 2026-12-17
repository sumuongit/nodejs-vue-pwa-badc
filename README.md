# SMART BADC – Bilingual Agricultural Information PWA

SMART BADC is a bilingual (Bangla and English) Progressive Web Application developed to provide a mobile-friendly interface for accessing organizational information and agricultural service-related resources of the Bangladesh Agricultural Development Corporation (BADC).

The application features structured navigation, bilingual content, organizational information, service-location mapping and a public feedback facility. It also includes a Node.js and Express.js email server using Nodemailer.

## Features

- **Bilingual Interface:** Supports Bangla and English using Vue I18n.
- **Structured Navigation:** Organizes BADC information through hierarchical menus and submenus covering agricultural services, offices, research, innovation, agricultural inputs, crop varieties and other topics.
- **Organizational Information:** Presents BADC's background, vision and mission in both languages.
- **Service Location Mapping:** Integrates Google Maps to display BADC service-location information.
- **Feedback Facility:** Provides a form for users to submit suggestions, opinions and enquiries.
- **Email Server:** Includes a separate Express.js server with Nodemailer for handling email submissions.
- **Progressive Web App:** Implements a web app manifest and service-worker-based asset caching.
- **Responsive Interface:** Uses Vuetify components to provide a mobile-friendly user experience.

*Note: The repository includes navigation categories for several agricultural information areas, although not all corresponding content pages are implemented.*

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| Vue.js 3 | Frontend application framework |
| JavaScript | Application logic |
| TypeScript | Type annotations in selected components |
| Vuetify 3 | UI components and responsive layouts |
| Vue Router 4 | Client-side routing and navigation |
| Vue I18n 9 | Bangla and English localization |
| Axios | HTTP requests |
| Vite 5 | Development server and production build |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js 4 | HTTP server and email endpoint |
| Nodemailer | SMTP-based email delivery |
| dotenv | Environment variable configuration |
| CORS | Cross-origin request configuration |
| body-parser | Request-body parsing |

### PWA and Caching

- vite-plugin-pwa
- Workbox
- Web App Manifest
- Service Worker

## Project Structure

```text
nodejs-vue-pwa-badc/
│
├── public/                  # Static assets and PWA resources
│
├── server/
│   ├── server.js            # Express email server
│   ├── package.json         # Backend dependencies and scripts
│   ├── package-lock.json
│   └── .env.example         # Environment variable template
│
├── src/
│   ├── assets/              # Images and menu configuration
│   ├── components/          # Reusable Vue components
│   ├── composables/         # Reusable composition logic
│   ├── i18n/                # Bangla and English translations
│   ├── router/              # Application routing
│   ├── views/               # Application pages
│   ├── App.vue              # Root component
│   └── main.js              # Application entry point
│
├── index.html
├── package.json             # Frontend dependencies and scripts
├── package-lock.json
├── vite.config.js
├── pwa-assets.config.js
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/sumuongit/nodejs-vue-pwa-badc.git

cd nodejs-vue-pwa-badc
```

### 2. Install Frontend Dependencies

From the repository root:

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd server

npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory using `.env.example` as a template.

Example:

```env
PORT=5003
GMAIL_USER=your-email@gmail.com
GMAIL_PASS=your-gmail-app-password
```

Replace the example values with your actual email configuration.

Do not commit the `.env` file or expose email credentials in the repository.

### 5. Run Both Applications

From the `server` directory:

```bash
npm run start
```

The command runs the following processes concurrently:

- Vue production build.
- Express email server.
- Vue development server.

The frontend development server is normally available at:

```text
http://localhost:5173
```

The Express server runs on:

```text
http://localhost:5003
```

### Alternative: Run Separately During Development

You can also run the frontend and backend independently in two terminals.

**Terminal 1 – Backend**

```bash
cd server
npm run dev
```

**Terminal 2 – Frontend**

From the repository root:

```bash
npm run dev
```

### 6. Production Build

From the repository root:

```bash
npm run build
```

The optimized frontend files will be generated in the `dist` directory.

### 7. Preview Production Build

```bash
npm run preview
```

## Progressive Web App

The application uses `vite-plugin-pwa` and Workbox to configure its Progressive Web App capabilities.

The configuration includes:

- Web App Manifest and application icons.
- Standalone display mode.
- Service worker registration and updates.
- Pre-caching of selected application assets.
- Cleanup of outdated caches.

For production deployment, the application should be served over HTTPS to support service worker functionality.

## External Integrations

- **Google Maps:** Embedded map for displaying BADC service-location information.
- **Email Service:** An Express.js endpoint using Nodemailer for SMTP-based email delivery.
- **Feedback Submission:** The frontend uses Axios to submit feedback to an external contact endpoint.

## Implementation Notes

- The frontend and Express server are maintained as separate applications within the same repository.
- The Express server provides an email endpoint, while the current frontend feedback form submits to an external contact endpoint.
- The repository does not include a database or a complete backend content-management system.
- The availability of individual agricultural information pages depends on their implementation in the frontend.

## License

No license has been specified for this repository.