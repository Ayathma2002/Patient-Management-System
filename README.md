Patient Management System

1. Technologies Used

Frontend: React.js, HTML, CSS

Backend: Node.js, Express.js, MySQL (MariaDB), dotenv

Other Libraries:

cors (for cross-origin requests)

express-validator (for backend input validation)

nodemon (for auto-reloading backend during development)

2. Project Structure
   patient-management-system/
   ├─ backend/
   │ ├─ package.json
   │ ├─ app.js
   │ ├─ db.js
   │ ├─ .env
   │ ├─ routes/
   │ │ └─ patients.js
   │ └─ controllers/
   │ └─ patientController.js
   └─ frontend/
   ├─ package.json
   ├─ .env
   ├─ src/
   │ ├─ App.js
   │ ├─ api.js
   │ └─ components/
   │ ├─ PatientForm.js
   │ └─ PatientList.js
   └─ public/

3. Steps to Run the Project
   Backend

Navigate to the backend folder: cd backend

Install dependencies:npm install

Create a .env file in backend/ with the following content:

PORT=4000
DB_HOST=localhost
DB_USER=root
DB_PASS=
DB_NAME=patient_db
DB_PORT=3306

For XAMPP/MariaDB, leave DB_PASS blank if root has no password.

Run the backend server (development mode with auto-reload) : npm run dev

The backend will run at: http://localhost:4000

Frontend

Navigate to the frontend folder: cd frontend

Install dependencies: npm install

Create a .env file in frontend/ (optional) to define API URL:
REACT_APP_API_URL=http://localhost:4000/api

Run the frontend React app: npm start

The frontend will open at:

http://localhost:3000

4. Database Setup

Open phpMyAdmin (or MySQL CLI).

Create the database and table using this SQL:

CREATE DATABASE IF NOT EXISTS patient_db;
USE patient_db;

CREATE TABLE IF NOT EXISTS patients (
id INT AUTO_INCREMENT PRIMARY KEY,
full_name VARCHAR(150) NOT NULL,
email VARCHAR(150) NOT NULL UNIQUE,
telephone VARCHAR(15) NOT NULL,
gender ENUM('Male','Female','Other') DEFAULT 'Other',
address TEXT,
nic_passport VARCHAR(50),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

5. Features

Add new patients (Create)

View patients list with search (Read)

Edit patient details (Update)

Delete patient records with confirmation (Delete)
