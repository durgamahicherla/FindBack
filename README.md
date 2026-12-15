# FindBack – Smart Lost & Found Platform

FindBack is a full-stack web application that helps people report lost and found belongings, search for reports, and reconnect people with their missing items.

## Features

- Create LOST and FOUND reports
- Upload images with file validation (JPG, PNG, WEBP, max 5MB)
- Preview images before publishing
- Browse and search reports by keyword, category, location, and type
- View complete report details with images
- Mark reports as resolved
- Store report information in MySQL
- Responsive Angular interface

## Tech Stack

**Frontend**
- Angular 18
- TypeScript
- HTML5
- CSS3

**Backend**
- Java 17
- Spring Boot 3.3.5
- Spring Data JPA
- Maven
- REST API

**Database**
- MySQL 8

## Project Structure

```text
FindBack/
├── backend/
│   ├── src/
│   ├── uploads/
│   └── pom.xml
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Run Locally

### Prerequisites
- JDK 17+
- Maven
- Node.js and npm
- Angular CLI
- MySQL 8

### 1. Create the Database

```sql
CREATE DATABASE findback_db;
```

### 2. Configure Environment Variables

Set these environment variables before starting the backend:

```text
DB_URL=jdbc:mysql://localhost:3306/findback_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
```

### 3. Start the Backend

```bash
cd backend
mvn spring-boot:run
```

Backend URL: `http://localhost:8080`

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Frontend URL: `http://localhost:4200`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/reports` | List and search reports |
| GET | `/api/reports/{id}` | Get report details |
| POST | `/api/reports` | Create a report |
| PUT | `/api/reports/{id}` | Update a report |
| PATCH | `/api/reports/{id}/status` | Update report status |
| POST | `/api/images` | Upload an image |

## Future Improvements

- User authentication and authorization
- Email notifications
- Automatic possible-match suggestions
- Pagination and report expiry
- Deployment to cloud hosting

## Security Notes

- Do not commit database credentials or secrets.
- Uploaded images and environment-specific files are excluded from Git.
- Contact details entered in reports may be visible to other users. Use test details during development.

## Author

**Durga Mahicherla**

GitHub: [durgamahicherla](https://github.com/durgamahicherla)

---


## 🌐 Live Demo

- **Frontend:** https://findback-two-alpha.vercel.app/
- **Backend API:** https://findback-api-2sq9.onrender.com
- **GitHub Repository:** https://github.com/durgamahicherla/FindBack

> Note: The backend is hosted on Render's free tier, so the first request after inactivity may take some time to respond.


*Developed as a full-stack project using Angular, Spring Boot, and MySQL.*