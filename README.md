# 🎓 Courses Management System (CMS)

[![C#](https://img.shields.io/badge/C%23-11.0-blue.svg)](https://learn.microsoft.com/en-us/dotnet/csharp/)
[![.NET Core](https://img.shields.io/badge/.NET%20Core-8.0-purple.svg)](https://dotnet.microsoft.com/)
[![SQL Server](https://img.shields.io/badge/SQL%20Server-T--SQL-red.svg)](https://www.microsoft.com/en-us/sql-server/)

## 📖 Overview
A comprehensive full-stack enterprise application tailored for academic institutions. The CMS efficiently manages courses, student enrollments, and instructor profiles. Built with a robust backend architecture, it emphasizes clean code principles, stateless API interactions, and highly optimized database querying.

## ✨ Features
- **Clean RESTful API:** Stateless endpoints designed with standard HTTP verbs and REST principles.
- **Optimized Data Layer:** Direct integration with MS SQL Server utilizing optimized T-SQL for complex relational queries, joins, and indexing.
- **Entity Management:** Full CRUD operations for Students, Courses, and Instructors.
- **Repository Pattern & Dependency Injection:** Ensures a decoupled, testable, and maintainable codebase.

## 🛠️ Tech Stack
- **Language:** C#
- **Framework:** .NET Core Web API
- **Database:** Microsoft SQL Server (T-SQL), Entity Framework Core (or Dapper)
- **Tools:** Swagger/OpenAPI for API documentation, Postman for testing

## 📂 Folder Structure
```text
├── CMS.API/                # API Controllers and Middleware
├── CMS.Core/               # Domain Models, Interfaces, and DTOs
├── CMS.Infrastructure/     # DbContext, Repositories, and Database Migrations
├── CMS.Services/           # Business Logic layer
├── CMS.Tests/              # Unit and Integration Tests
├── appsettings.json        # Database connection strings and configs
└── CMS.sln                 # .NET Solution file
```

## 🚀 Installation & How to Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Hema-fathi/courses-management-system.git
   cd courses-management-system
   ```
2. **Configure the Database:**
   - Open `appsettings.json` and update the `DefaultConnection` string with your SQL Server credentials.
3. **Apply Migrations:**
   ```bash
   dotnet ef database update --project CMS.Infrastructure --startup-project CMS.API
   ```
4. **Run the API:**
   ```bash
   dotnet run --project CMS.API
   ```
   *Navigate to `https://localhost:5001/swagger` to explore and test the endpoints.*

## 🤝 Credits
Developed by [Ibrahim Elghamri](https://github.com/Hema-fathi)
