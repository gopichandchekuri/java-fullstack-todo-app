# Java Full Stack Todo App

A full-stack Todo Management application built with **Java, Spring Boot, Spring Security, JWT, Angular, and MySQL**. This project demonstrates modern full-stack development practices, including secure authentication, RESTful APIs, and a responsive Angular frontend.

---

## 🚀 Features

### Authentication & Authorization

* User Registration
* User Login
* JWT-based Authentication
* Spring Security Integration
* Password Encryption (BCrypt)
* Role-Based Access Control (USER, ADMIN)

### Task Management

* Create Tasks
* View Tasks
* Update Tasks
* Delete Tasks
* Mark Tasks as Completed
* Set Task Priority
* Set Due Dates

### Backend

* RESTful API Design
* Spring Boot
* Spring Data JPA
* Hibernate ORM
* Global Exception Handling
* Request Validation
* MySQL Database Integration

### Frontend

* Angular
* Responsive User Interface
* Route Guards
* HTTP Interceptor for JWT
* Reactive Forms

---

## 🛠️ Tech Stack

### Backend

* Java
* Spring Boot
* Spring Security
* JWT
* Spring Data JPA
* Hibernate
* Maven

### Frontend

* Angular
* TypeScript
* HTML
* CSS

### Database

* MySQL

### Tools

* Git
* GitHub
* Postman
* IntelliJ IDEA / Eclipse
* Visual Studio Code

---

## 📂 Project Structure

```text
java-fullstack-todo-app/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
│
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

* Java 17 or later
* Maven
* Node.js
* Angular CLI
* MySQL



## 🔐 Authentication Flow

1. Register a new account.
2. Login using your credentials.
3. Receive a JWT token.
4. Angular stores the token.
5. The token is automatically attached to protected API requests.
6. Spring Security validates the token before granting access.

---


## 📌 Future Enhancements

* Email Notifications
* Task Categories
* Search & Filtering
* Pagination
* Dark Mode
* Docker Support
* Unit & Integration Tests
* GitHub Actions CI/CD
* Deployment to Cloud

