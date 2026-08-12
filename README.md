# Food Truck Vendor Application System

A secure, role-based **Food Truck Vendor Licensing and Application Management System** built with Spring Boot. The system digitizes the complete licensing workflow — from vendor registration and application submission to document verification, inspection, review, and final approval.

## 📌 Project Overview

The Food Truck Vendor Application System is designed to simplify and automate the process of obtaining and managing food truck licenses.

The system works similar to a **ticketing workflow**: a vendor submits a request (license application), the request moves through different stages of verification and review, and finally an administrator approves or rejects it.

### Workflow

```text
Vendor Registration
        ↓
License Application
        ↓
Document Submission
        ↓
Document Review
        ↓
Food Truck Inspection
        ↓
Application Approval / Rejection
        ↓
Notification
```

## ✨ Key Features

* 🔐 JWT-based authentication
* 👥 Role-based access control
* 👤 Vendor and user management
* 📝 Food truck license applications
* 📄 Application document management
* 🔍 Application review and verification
* 🚚 Food truck inspection management
* 🔔 User notifications
* 📊 Dashboard and reports
* 📚 Swagger/OpenAPI API documentation
* 🗄️ MySQL database integration
* 🔒 BCrypt password encryption
* ⚠️ Business validation and exception handling

## 👥 User Roles

The system supports multiple roles with different responsibilities:

| Role            | Responsibilities                                                                          |
| --------------- | ----------------------------------------------------------------------------------------- |
| **Vendor**      | Register, manage profile, submit applications, upload documents, track application status |
| **Reviewer**    | Review applications, verify documents, approve or reject applications                     |
| **Inspector**   | View assigned inspections, conduct inspections, submit inspection reports                 |
| **Admin**       | Manage vendors, applications, reviews, inspections and reports                            |
| **Super Admin** | Manage users, roles and higher-level administrative operations                            |

## 🏗️ Architecture

The backend follows a **3-tier architecture**:

```text
                Client / Swagger
                       │
                       ▼
                Controller Layer
                       │
                       ▼
                 Service Layer
                       │
                       ▼
               Repository Layer
                       │
                       ▼
                   MySQL
```

### Controller Layer

Handles HTTP requests and responses.

### Service Layer

Contains business logic and validation.

### Repository Layer

Communicates with the database using Spring Data JPA.

### Database

MySQL is used for persistent data storage.

## 🔐 Security

The application uses **Spring Security with JWT authentication**.

### Authentication Flow

```text
Login
  ↓
AuthenticationManager
  ↓
UserDetailsService
  ↓
Database User Verification
  ↓
BCrypt Password Verification
  ↓
JWT Generation
  ↓
JWT Returned to Client
```

For protected APIs:

```text
Client Request
      ↓
Authorization: Bearer <JWT>
      ↓
JWT Authentication Filter
      ↓
Token Validation
      ↓
User & Role Loading
      ↓
SecurityContext
      ↓
Role Authorization
      ↓
Controller
```

Role-based authorization is implemented using annotations such as:

```java
@PreAuthorize("hasAnyRole('ADMIN','SUPER_ADMIN')")
```

## 🗄️ Database

The system uses **MySQL** with **JPA/Hibernate**.

Major entities include:

* User
* FoodTruckVendor
* Application
* Document
* Review
* Inspection
* Notification

The entities are connected using relationships such as:

* One-to-One
* One-to-Many
* Many-to-One

The relationships are primarily implemented using **unidirectional navigation**, where the entity containing the foreign key references the related entity.

## 📡 REST APIs

The system provides APIs for:

### Authentication

```text
POST /register
POST /login
```

### Food Truck Vendors

```text
POST   /vendors
GET    /vendors
GET    /vendors/{id}
PUT    /vendors/{id}
DELETE /vendors/{id}
```

### Applications

```text
POST /applications
GET  /applications
GET  /applications/{id}
PUT  /applications/{id}
DELETE /applications/{id}
```

Additional application APIs support filtering by status and assigned reviewers/inspectors.

### Documents

```text
POST /documents
GET  /documents
GET  /documents/{id}
PUT  /documents/{id}
DELETE /documents/{id}
```

### Reviews

```text
POST /reviews
GET  /reviews
GET  /reviews/{id}
PUT  /reviews/{id}
DELETE /reviews/{id}
```

Additional APIs support approving, rejecting, and filtering reviews.

### Inspections

```text
POST /inspections
GET  /inspections
GET  /inspections/{id}
PUT  /inspections/{id}
DELETE /inspections/{id}
```

Additional APIs support marking inspections as passed or failed.

### Notifications

```text
POST /notifications
GET  /notifications
GET  /notifications/{id}
PUT  /notifications/{id}
DELETE /notifications/{id}
```

### Dashboard & Reports

```text
GET /dashboard
GET /reports/summary
GET /reports/status
GET /reports/reviews
GET /reports/inspections
GET /reports/documents
GET /reports/applications
```

## 📖 API Documentation

Swagger/OpenAPI is integrated into the project for interactive API documentation and testing.

After starting the application, Swagger UI can be accessed through:

```text
http://localhost:8080/swagger-ui/index.html
```

## 🛠️ Technology Stack

### Backend

* Java
* Spring Boot
* Spring Security
* Spring Data JPA
* Hibernate
* Maven

### Database

* MySQL

### Authentication & Security

* JWT
* BCrypt
* Role-Based Access Control

### API Documentation

* Swagger / OpenAPI

### Development Tools

* IntelliJ IDEA / Eclipse
* MySQL Workbench
* Git & GitHub
* Postman / Swagger UI

## 📁 Project Structure

```text
backend/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/backend/
│       │       │
│       │       ├── controller/
│       │       ├── service/
│       │       ├── repository/
│       │       ├── model/
│       │       ├── dto/
│       │       ├── security/
│       │       ├── util/
│       │       └── exception/
│       │
│       └── resources/
│           └── application.properties
│
└── pom.xml
```

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

* Java JDK
* Maven
* MySQL
* Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <project-directory>
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE foodtruckdb;
```

Update the database configuration in:

```text
src/main/resources/application.properties
```

Example:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/foodtruckdb
spring.datasource.username=root
spring.datasource.password=your_password
```

### 3. Build the Project

```bash
mvn clean install
```

### 4. Run the Application

```bash
mvn spring-boot:run
```

The backend will run on:

```text
http://localhost:8080
```

## 🧪 Testing

The REST APIs can be tested using:

* Swagger UI
* Postman
* Automated Spring Boot tests

Example build/test command:

```bash
mvn clean test
```

To build without executing tests:

```bash
mvn clean package -DskipTests
```

## 🔄 Application Workflow

```text
                ┌──────────────┐
                │    Vendor    │
                └──────┬───────┘
                       │
                       ▼
              Submit Application
                       │
                       ▼
              Upload Documents
                       │
                       ▼
              ┌────────────────┐
              │    Reviewer    │
              └───────┬────────┘
                      │
                 Verify Docs
                      │
                      ▼
              ┌────────────────┐
              │   Inspector    │
              └───────┬────────┘
                      │
                 Inspection
                      │
                      ▼
              ┌────────────────┐
              │ Admin / Super  │
              │     Admin      │
              └───────┬────────┘
                      │
                Final Decision
                 /           \
                ▼             ▼
           APPROVED        REJECTED
```

## 🔮 Future Enhancements

The system can be extended with:

* Frontend application
* Email and SMS notifications
* Online payment integration
* AI-based document verification
* Multi-city support
* Advanced analytics dashboard
* Enhanced reporting
* Digital document upload and management

## 🎯 Project Objective

The main goal of this project is to replace a manual food truck licensing workflow with a **centralized, secure, and trackable digital system** that improves efficiency, transparency, and coordination between vendors and government authorities.

## 👨‍💻 Author

**Puveesh Keshav M**

III CSE – C
BE. Computer Science and Engineering

---

> **Food Truck Vendor Application System — Digitizing the journey from license application to approval.**
