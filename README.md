# MindMesh KnowledgeGraph

MindMesh is a web application for creating and exploring visual knowledge graphs. It brings concepts, relationships, collaboration, activity, search, and discovery into one workspace.

## Features

- Create and manage knowledge graphs, concepts, and relationships.
- Visualize and explore graphs in an interactive canvas.
- Sign in and manage user accounts.
- Collaborate on shared knowledge.
- Review activity, metrics, search, and discovery views.

## Technology

- **Frontend:** React, Redux Toolkit, React Router, Axios
- **Backend:** Java 17, Spring Boot, Spring Data JPA, Spring Security
- **Database:** MySQL
- **Build tools:** npm and Maven

## Repository layout

```text
backend/     Spring Boot API and application configuration
frontend/    React application and static assets
```

## Prerequisites

- Java 17 or newer
- Maven 3.8 or newer
- Node.js and npm
- A MySQL server

## Run locally

### Configure the backend

Review `backend/src/main/resources/application.properties` and configure the MySQL connection and JWT signing secret for your local environment. Start MySQL before launching the API.

> **Security:** The current backend configuration contains hard-coded credentials and a signing secret. Rotate them and replace them with secure local configuration before publishing or deploying this project. Never commit real credentials or secrets.

### Start the backend

From the repository root:

```bash
cd backend
mvn spring-boot:run
```

The API uses port `8080` by default.

### Start the frontend

In a second terminal, from the repository root:

```bash
cd frontend
npm ci
npm start
```

The frontend is served at `http://localhost:3000` and connects to the API at `http://localhost:8080/api`.

## Build and test

Build the frontend production bundle:

```bash
cd frontend
npm run build
```

Run the frontend test script:

```bash
cd frontend
npm test
```

Compile and run the backend test lifecycle:

```bash
cd backend
mvn test
```

## Configuration and data

The backend's datasource and application settings are in `backend/src/main/resources/application.properties`. No separate SQL scripts are currently included in this repository.
