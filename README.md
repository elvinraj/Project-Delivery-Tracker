# 🚀 Project Delivery Tracker

A modern **Project Management Web App** to track project progress, stages, deliverables, and risks — built with a scalable architecture using **Vite + React (TypeScript)** and a **GraphQL backend**, and deployed on Azure using Docker.

## ✨ Features

- 📁 Create & manage projects
- 🧩 Structured stage-based workflow tracking
- ✅ Deliverables management (Pending / Completed)
- ⚠️ Risk tracking with severity & status
- 📊 Dashboard with real-time insights
- 🎯 Clean, responsive, and intuitive UI

---

## 🛠️ Tech Stack

### 💻 Frontend

- Vite + React.js + **TypeScript**
- Redux Toolkit
- Material UI (MUI)
- SASS (SCSS)

### ⚙️ Backend

- Node.js
- Express.js
- **GraphQL API**

### 🗄️ Database

- MongoDB

### ☁️ Deployment & DevOps

- Docker (Containerized Application)
- Azure App Service (Container Deployment)

---

## 📸 Preview](image-1.png)

## ![alt text](image-2.png)

## ⚡ Getting Started

### 1. Clone the repo

```bash
git clone <your-repo-url>
cd project-delivery-tracker
```

### 2. Install dependencies

```bash
# Backend
cd backend
npm install

# Frontend (Vite)
cd ../frontend
npm install
```

### 3. Run the app

```bash
# Start backend (GraphQL server)
cd backend
npm start

# Start frontend (Vite dev server)
cd ../frontend
npm run dev
```

---

## 🐳 Docker Setup (Optional)

```bash
# Build Docker image
docker build -t project-delivery-tracker .

# Run container
docker run -p 5713:5713 project-delivery-tracker
```

---

## ☁️ Deployment

The application is deployed using **Docker containers on Azure App Service**, providing:

- Scalable and reliable hosting
- Container-based consistency
- Easy CI/CD integration

---

## 🔑 Environment Variables

Create a `.env` file in the backend:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

## 📌 Future Improvements

- 🔐 Authentication & role-based access
- 📅 Notifications & alerts
- 📌 Drag-and-drop Kanban board
- 📎 File uploads for deliverables
- 📈 Advanced analytics dashboard

---

## 👨‍💻 Author

**Elvin Rajkumar**

---

## ⭐ Support

If you find this project useful, consider giving it a ⭐ on GitHub!
