# 🎓 Athary: Courses Management System (CMS)

[![C#](https://img.shields.io/badge/C%23-11.0-blue.svg)](https://learn.microsoft.com/en-us/dotnet/csharp/)
[![.NET Core](https://img.shields.io/badge/.NET%20Core-8.0-purple.svg)](https://dotnet.microsoft.com/)
[![React](https://img.shields.io/badge/React-TypeScript-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-Frontend%20Tooling-yellow.svg)](https://vitejs.dev/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED.svg)](https://www.docker.com/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-T--SQL-red.svg)](https://www.microsoft.com/en-us/sql-server/)

## 📖 Overview
**Athary** is a comprehensive, full-stack enterprise application tailored for managing courses, student enrollments, and instructor profiles. Built with a highly robust architecture, it features a modern **React + Vite** frontend and a highly scalable **C# .NET Core** backend, all containerized seamlessly with **Docker**.

## ✨ Key Features
- **Clean RESTful API:** Stateless endpoints designed with standard HTTP verbs and REST principles.
- **Advanced Authentication:** Secure JWT-based identity management and authorization (`IDENTITY_JWT_SETUP`).
- **Real-time Capabilities:** Implements SignalR (Hubs) for real-time web functionality.
- **Optimized Data Layer:** Direct integration with MS SQL Server using Entity Framework Core (Code-First Migrations).
- **Containerized Environment:** A single `docker-compose.yml` file spins up the Frontend, Backend, and Database simultaneously with hot-reloading support.
- **Type-Safe Frontend:** Built with React and TypeScript for maximum maintainability.

## 🛠️ Tech Stack
- **Frontend:** React, TypeScript, Vite
- **Backend:** C# .NET Core Web API, SignalR
- **Database:** Microsoft SQL Server 2022
- **Infrastructure & Deployment:** Docker, Docker Compose

## 📂 Project Structure
```text
├── Athary-Frontend-Pro-001-Test/    # React (Vite/TS) Frontend Application
├── FinalProject_BackEnd-initgation/ # .NET Core Web API Backend
│   ├── Controllers/                 # API Endpoints
│   ├── DTOs/                        # Data Transfer Objects
│   ├── Hubs/                        # SignalR Hubs for real-time features
│   ├── Migrations/                  # EF Core Database Migrations
│   └── models/ & services/          # Domain Logic & Data Access
├── docker-compose.yml               # Multi-container orchestration
└── seed_category.ps1                # PowerShell script for DB seeding
```

## 🚀 Installation & How to Run

### Using Docker (Recommended)
The easiest way to run the entire stack (Database, Backend, and Frontend) is via Docker.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Hema-fathi/Courses-Management-System.git
   cd Courses-Management-System
   ```
2. **Start the containers:**
   ```bash
   docker-compose up --build
   ```
3. **Access the Application:**
   - **Frontend UI:** `http://localhost:3000`
   - **Backend API:** `http://localhost:5193`
   - **Database:** Mapped to port `1433` (Username: `sa`, Password: `YourStrong!Passw0rd`)

### Manual Setup (Local Development)
1. **Database:** Ensure SQL Server is running locally or via the provided docker container.
2. **Backend:**
   ```bash
   cd FinalProject_BackEnd-initgation/FinalProject_BackEnd-initgation/backend_project
   dotnet ef database update
   dotnet run
   ```
3. **Frontend:**
   ```bash
   cd Athary-Frontend-Pro-001-Test/Athary-Frontend-Pro-001-Test
   npm install
   npm run dev
   ```

## 🤝 Credits
Developed by [Ibrahim Elghamri](https://github.com/Hema-fathi)
