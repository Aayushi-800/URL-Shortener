# 🔗 ShortLink — Smart URL Shortener

\<p align="center">
&#x20; \<strong>Turn long URLs into short, shareable links.\</strong>
&#x20; \<br />
&#x20; A full-stack URL shortening platform with custom aliases, QR code generation, link management, and click analytics.
\</p>

\<p align="center">
&#x20; \<a href="[https://url-shortener-ten-jet.vercel.app/](https://url-shortener-ten-jet.vercel.app/)">
&#x20;   \<img src="[https://img.shields.io/badge/Live-Demo-00C853?style=for-the-badge&logo=vercel&logoColor=white](https://img.shields.io/badge/Live-Demo-00C853?style=for-the-badge\&logo=vercel\&logoColor=white)" alt="Live Demo" />
&#x20; \</a>
&#x20; \<a href="[https://github.com/Aayushi-800/URL-Shortener](https://github.com/Aayushi-800/URL-Shortener)">
&#x20;   \<img src="[https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge\&logo=github)" alt="GitHub Repository" />
&#x20; \</a>
&#x20; \<img src="[https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react&logoColor=black](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge\&logo=react\&logoColor=black)" alt="React" />
&#x20; \<img src="[https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge&logo=nodedotjs&logoColor=white](https://img.shields.io/badge/Node.js-Backend-339933?style=for-the-badge\&logo=nodedotjs\&logoColor=white)" alt="Node.js" />
&#x20; \<img src="[https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb&logoColor=white](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge\&logo=mongodb\&logoColor=white)" alt="MongoDB" />
&#x20; \<img src="[https://img.shields.io/badge/JavaScript-Language-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-Language-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript" />
\</p>

\<p align="center">
&#x20; \<a href="[https://url-shortener-ten-jet.vercel.app/](https://url-shortener-ten-jet.vercel.app/)">🚀 Visit Live Website\</a> •
&#x20; \<a href="#-features">✨ Features\</a> •
&#x20; \<a href="#-screenshots">🖥️ Screenshots\</a> •
&#x20; \<a href="#-installation">⚙️ Installation\</a>
\</p>

---

## 📌 About The Project

**ShortLink** is a full-stack URL shortener application designed to make long URLs easier to share, organize, and track.

Users can generate short URLs, create custom aliases, manage their links through a personalized dashboard, and monitor link performance using click analytics.

🌐 **Live Demo:** [https://url-shortener-ten-jet.vercel.app/](https://url-shortener-ten-jet.vercel.app/)

## ✨ Features

| Feature               | Description                                              |
| --------------------- | -------------------------------------------------------- |
| 🔗 URL Shortening     | Convert long URLs into short, shareable links.           |
| ✏️ Custom Aliases     | Create personalized short URLs using custom slugs.       |
| 🔐 Authentication     | User authentication and protected operations.            |
| 📊 Dashboard          | View total links, total clicks, and top-performing link. |
| 🔍 Search             | Search through saved URLs.                               |
| 📈 Click Analytics    | Visualize daily clicks over the last 7 days.             |
| 📱 QR Code Generation | Generate and download QR codes.                          |
| 🗑️ Link Management   | View and delete shortened URLs.                          |
| 💾 Persistent Storage | Store URL and click information in MongoDB.              |
| ↗️ URL Redirection    | Redirect short URLs to original destinations.            |

## 🖥️ Screenshots

### 📊 Dashboard



### 🔐 Login & Signup



### 🔗 URL Shortening



### 📈 Click Analytics



## 🛠️ Tech Stack

**Frontend**

- React.js
- Vite
- Tailwind CSS
- JavaScript

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose

**Tools**

- Git & GitHub
- Postman
- npm

## 🏗️ Application Architecture

```text
             ┌──────────────────────┐
             │       React UI       │
             │      Frontend        │
             └──────────┬───────────┘
                        │
                     API Calls
                        │
                        ▼
             ┌──────────────────────┐
             │    Express Server    │
             │       Backend        │
             └──────────┬───────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │ Controllers / DAO    │
             │       Models         │
             └──────────┬───────────┘
                        │
                        ▼
             ┌──────────────────────┐
             │       MongoDB        │
             │      Database        │
             └──────────────────────┘
```

## 📁 Project Structure

```text
URL-Shortener/
│
├── BACKEND/
│   ├── app.js
│   └── src/
│       ├── config/
│       ├── controller/
│       ├── dao/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── scripts/
│       ├── services/
│       └── utils/
│
├── FRONTEND/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routing/
│   │   ├── store/
│   │   └── utils/
│   └── vite.config.js
│
├── screenshots/
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Aayushi-800/URL-Shortener.git
```

### 2. Navigate to the Project

```bash
cd URL-Shortener
```

### 3. Backend Setup

```bash
cd BACKEND
npm install
```

Configure the required environment variables according to your backend configuration.

Start the backend using the start script defined in `BACKEND/package.json`.

### 4. Frontend Setup

Open another terminal:

```bash
cd FRONTEND
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 📊 Analytics Dashboard

ShortLink provides:

- Total shortened links.
- Total clicks received.
- Top-performing link.
- Daily click activity for the last seven days.

## 🧪 Testing & Build

Frontend production build:

```bash
npm run build
```

Frontend lint check:

```bash
npm run lint
```

Both commands completed successfully during project testing.

## 🔮 Future Improvements

- Advanced analytics with custom date ranges.
- Link expiration functionality.
- More detailed traffic insights.

## 👩‍💻 Author

**Aayushi**
B.Tech Computer Science & Engineering

\<p align="center">   \<a href="[https://github.com/Aayushi-800](https://github.com/Aayushi-800)">     \<img src="[https://img.shields.io/badge/GitHub-Aayushi--800-181717?style=for-the-badge&logo=github](https://img.shields.io/badge/GitHub-Aayushi--800-181717?style=for-the-badge\&logo=github)" alt="GitHub Profile" />   \</a>   \<a href="[https://github.com/Aayushi-800/URL-Shortener](https://github.com/Aayushi-800/URL-Shortener)">     \<img src="[https://img.shields.io/badge/Project-ShortLink-blue?style=for-the-badge&logo=github](https://img.shields.io/badge/Project-ShortLink-blue?style=for-the-badge\&logo=github)" alt="Project Repository" />   \</a> \</p>

---

\<p align="center">
&#x20; \<strong>Built with ❤️ using React, Node.js, Express, and MongoDB.\</strong>
\</p>
