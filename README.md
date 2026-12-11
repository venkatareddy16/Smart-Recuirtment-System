# AI-Powered Smart Recruitment & Talent Management System

## Overview

The **AI-Powered Smart Recruitment & Talent Management System** is a full-stack web application designed to simplify the recruitment process for candidates and recruiters.

The application allows recruiters to create and manage job postings, while candidates can browse jobs, maintain their profiles, upload resumes, and apply for suitable opportunities.

It also integrates **Ollama AI through Spring AI** to analyze candidate resumes against job requirements and provide AI-generated insights, including a job match score, extracted skills, missing skills, strengths, weaknesses, interview questions, and resume improvement suggestions.

This project was developed collaboratively:
- **Backend:** Java, Spring Boot, Spring Security, REST APIs and MySQL.
- **Frontend:** React.js, JavaScript, CSS and Axios.

## Features

### Candidate
- Register and log in as a candidate.
- Create and update candidate profiles.
- Browse available job openings.
- Apply for jobs by uploading PDF resumes.
- View submitted applications.
- Update or withdraw applications.
- Generate AI-powered resume analysis.
- View resume match scores and improvement suggestions.
- Receive AI-generated technical interview questions.

### Recruiter
- Register and log in as a recruiter.
- Create and manage job postings.
- View jobs posted by the recruiter.
- View candidates who applied for a job.
- Update application statuses, such as APPLIED, SHORTLISTED and REJECTED.
- View AI-generated resume analysis.

### AI-Powered Resume Analysis
The system uses Spring AI with Ollama to analyze candidate resumes against job descriptions.

The analysis provides:
1. Extracted skills from the resume.
2. Job match score between 0 and 100.
3. Missing skills compared with job requirements.
4. Candidate strengths and weaknesses.
5. Five technical interview questions.
6. Resume improvement suggestions.

## Technology Stack

### Backend
- Java 25
- Spring Boot 4.2.0
- Spring Web MVC
- Spring Data JPA
- Spring Security
- JWT Authentication
- Spring AI
- Ollama (Llama 3.2 3B)
- MySQL
- Apache PDFBox
- Maven
- Swagger UI

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- React Router
- Axios
- Lucide React
- Vite

## Project Architecture

The backend follows a layered architecture:

- **Controller Layer:** Handles incoming REST API requests.
- **Service Layer:** Implements business logic.
- **Repository Layer:** Performs database operations using Spring Data JPA.
- **Entity Layer:** Represents database tables.
- **DTO Layer:** Transfers request and response data.
- **Security Layer:** Handles JWT authentication and role-based authorization.

The React frontend communicates with the Spring Boot backend using REST APIs and Axios.

## Database Entities

The application contains the following main entities:

| Entity | Purpose |
|---|---|
| User | Stores user account details and roles. |
| Candidate | Stores candidate profile information. |
| Job | Stores job postings and requirements. |
| Application | Stores candidate job applications and statuses. |
| ResumeAnalysis | Stores AI-generated resume analysis results. |

## Main API Modules

| Module | Base URL |
|---|---|
| Authentication | `/api/auth` |
| Candidates | `/api/candidates` |
| Jobs | `/api/jobs` |
| Applications | `/api/applications` |
| Resume Analysis | `/api/resume-analysis` |

## Setup and Installation

### Prerequisites
- Java 25
- Maven
- MySQL
- Node.js and npm
- Ollama

### 1. Clone the Repository

```bash
git clone https://github.com/venkatareddy16/Smart-Recuirtment-System.git
cd Smart-Recuirtment-System
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE smart_recruitment_db;
```

Configure your MySQL username and password in the backend `application.properties` file.

### 3. Configure Ollama

Install Ollama and download the model:

```bash
ollama pull llama3.2:3b
```

Make sure the Ollama service is running locally.

The backend is configured to use:

```text
http://localhost:11434
```

### 4. Run the Backend

Navigate to the Spring Boot project directory:

```bash
cd backend/smartrecuritmentsystem/smartrecuritmentsystem
```

Run the application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

Swagger UI:

```text
http://localhost:8080/swagger-ui/index.html
```

### 5. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The React application runs at:

```text
http://localhost:5173
```

## AI Resume Analysis Workflow

1. Candidate applies for a job and uploads a PDF resume.
2. The backend processes the application and stores its details.
3. The resume analysis service retrieves the candidate and job information.
4. PDFBox extracts text from the resume.
5. Spring AI sends the resume content and job requirements to the Ollama model.
6. The AI generates the match score, skills analysis, interview questions and improvement suggestions.
7. The backend stores the analysis in MySQL.
8. The frontend displays the analysis to the candidate or recruiter.

## Future Enhancements
- Email notifications for application status updates.
- Advanced candidate-job recommendation system.
- Resume support for additional document formats.
- Deployment to a cloud platform.
- Enhanced analytics for recruiters.

## Contributors

- Backend Development: Venkata Reddy
- Frontend Development: V.Bharghav Reddy

## Repository

[GitHub - Smart Recruitment System](https://github.com/venkatareddy16/Smart-Recuirtment-System.git)
