# 🔐 Secure Connect & Communication Platform

A secure real-time communication and Notes Management platform built using **Node.js, Express.js, MongoDB, JWT, bcrypt, and Socket.IO**.

The project demonstrates backend authentication, password encryption, role-based access control, protected REST APIs, database integration, real-time messaging, and event-driven programming using Node.js EventEmitter.

---

## 📌 Project Overview

The Secure Connect & Communication Platform is a backend application designed to provide secure user authentication, personal note management, and real-time communication.

It combines RESTful API development with real-time communication capabilities. Users can register and log in securely, manage their notes through protected endpoints, and communicate through Socket.IO.

The application also demonstrates event-driven architecture using Node.js EventEmitter to handle application events such as user registration, login, and note operations.

---

## ✨ Key Features

### 🔑 Authentication & Security
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Token verification using JSON Web Tokens.
- Authentication middleware for protected routes.
- Cookie-based token handling.

### 👥 Role-Based Access Control (RBAC)
- Supports `user` and `admin` roles.
- Role authorization middleware.
- Restricts access to protected resources based on user roles.

### 📝 Notes Management
- Create new notes.
- Retrieve notes.
- Update existing notes.
- Delete notes.
- Associate notes with their respective owners.
- Ownership-based access control.

### 💬 Real-Time Communication
- Real-time communication using Socket.IO.
- Room-based messaging.
- Join and leave connection handling.
- System messages for room activity.
- Real-time message broadcasting.

### ⚡ Event-Driven Architecture
- Node.js EventEmitter implementation.
- User registration events.
- User login events.
- Note creation events.
- Note deletion events.
- Event-based logging.

### 🗄️ Database Integration
- MongoDB database integration.
- Mongoose ODM.
- User and Note data models.
- Database connection through environment variables.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Server-side JavaScript runtime |
| Express.js | Backend framework and API routing |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication and token verification |
| bcrypt | Password hashing |
| dotenv | Environment variable management |
| Socket.IO | Real-time bidirectional communication |
| EventEmitter | Event-driven programming |
| cookie-parser | Cookie parsing middleware |

---

## 📂 Project Structure

```text
Secure-Connect-Communication-Platform/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── notesController.js
│
├── events/
│   └── appEvents.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── rbacMiddleware.js
│
├── models/
│   ├── User.js
│   └── Note.js
│
├── routes/
│   ├── authRoutes.js
│   └── notesRoutes.js
│
├── chat-test.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/Secure-Connect-Communication-Platform.git
```

### 2. Navigate to the Project Directory

```bash
cd Secure-Connect-Communication-Platform
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/secure_connect

JWT_SECRET=replace_with_a_long_random_secret

JWT_EXPIRES_IN=24h
CHAT_TOKEN=replace_with_a_valid_jwt_for_chat_test
```

**Important:**
- Configure `MONGO_URI` according to your MongoDB setup.
- Use a strong, private JWT secret.
- Never upload your `.env` file or expose your credentials publicly.

### 5. Start the Server

```bash
npm start
```

The server will start at:

```text
http://localhost:5000
```

Make sure MongoDB is running and the database connection is configured correctly before starting the application.

---

## 🔗 API Endpoints

The application provides RESTful APIs for authentication and Notes Management.

### Authentication APIs

Base URL:

```text
/api/auth
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Notes APIs

Base URL:

```text
/api/notes
```

These routes require authentication and role authorization.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/notes` | Create a new note |
| GET | `/api/notes` | Retrieve notes |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

**Authentication:** Protected Notes APIs require a valid JWT token.

---

## 💬 Socket.IO Communication

Socket.IO is integrated into the application to enable real-time communication.

### Supported Events

| Event | Description |
|---|---|
| `connection` | Triggered when a client connects |
| `joinRoom` | Allows a client to join a chat room |
| `chatMessage` | Sends and broadcasts messages |
| `systemMessage` | Broadcasts room activity messages |
| `disconnect` | Triggered when a client disconnects |

### Communication Workflow

1. A client establishes a Socket.IO connection.
2. The server processes the connection and authentication information.
3. The client joins a communication room.
4. Messages are broadcast to clients in that room.
5. The server handles disconnection events.

The default communication room is `general`.

---

## ⚡ EventEmitter Implementation

Node.js EventEmitter is implemented through:

```text
events/appEvents.js
```

The application defines listeners for the following events:

| Event | Functionality |
|---|---|
| `user:registered` | Logs user registration |
| `user:login` | Logs successful user login |
| `note:created` | Logs note creation |
| `note:deleted` | Logs note deletion |

This demonstrates event-driven programming and separation of application event handling from the main business logic.

---

## 🔒 Security Implementation

The project demonstrates several backend security concepts:

- Passwords are hashed using bcrypt before storage.
- JWT is used for authentication.
- Protected routes use authentication middleware.
- Role-based authorization restricts access.
- Note ownership is checked during note operations.
- Environment variables are managed using dotenv.
- Sensitive configuration values are kept outside the source code.

---

## 🎯 Learning Outcomes

Through this practical project, the following concepts are demonstrated:

1. Understanding Node.js as a server-side runtime.
2. Building REST APIs using Express.js.
3. Implementing authentication using JWT.
4. Securing passwords with bcrypt.
5. Managing environment variables using dotenv.
6. Connecting applications with MongoDB using Mongoose.
7. Implementing role-based access control.
8. Developing real-time applications using Socket.IO.
9. Understanding event-driven programming with EventEmitter.
10. Organizing backend applications using MVC-inspired separation of concerns.

---

## 🎓 Course Information

| Detail | Information |
|---|---|
| Course | Web Development III |
| Assignment | Lab 4 |
| Project Title | Secure Connect and Communication Platform |
| Unit Covered | Unit 4 |
| Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB |

---

## 👨‍💻 Author

**Harmeet Bhati**

B.Tech – Computer Science and Engineering

**Roll No.: 2501010052**

---

## 📜 License

This project was developed for academic and educational purposes as part of the Web Development III course.

---