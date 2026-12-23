# Assignment 2: Personal Portfolio Management System (Express.js)

**Name:** Maksat Nauanuly  
**Group:** SE-2512  

## Objective
Develop a backend REST API using Node.js and Express.js for managing personal portfolio information. The main focus is applying **MVC architecture**, modular routing (`express.Router()`), custom middleware (request logging and input validation), and centralized error handling.

## Project Setup
1. Initialize the project and install Express:
   ```bash
   npm init -y
   npm install express
   ```
2. Run the server:
   ```bash
   node app.js
   ```
   The server runs on `http://localhost:3000`.

## Project Structure (MVC)
```text
portfolio-api/
├── app.js
├── package.json
├── README.md
├── models/
│   └── profileModel.js
├── controllers/
│   └── profileController.js
├── routes/
│   └── profileRoutes.js
└── middleware/
    ├── logger.js
    ├── validateProfile.js
    └── errorHandler.js
```

- `app.js` — server entry point, middleware setup, modular route mounting, 404 & error handlers.
- `models/profileModel.js` — manages portfolio profile data using an in-memory JavaScript array.
- `controllers/profileController.js` — handles request/response logic, ID parsing, and HTTP status codes.
- `routes/profileRoutes.js` — defines modular endpoints using `express.Router()`.
- `middleware/logger.js` — logs incoming HTTP requests with timestamps.
- `middleware/validateProfile.js` — validates required fields and email format (`400 Bad Request`).
- `middleware/errorHandler.js` — centralized error handler (`500 Internal Server Error`).

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profiles` | Retrieve all profiles |
| GET | `/api/profiles/:id` | Retrieve a specific profile by ID |
| POST | `/api/profiles` | Create a new profile |
| PUT | `/api/profiles/:id` | Update an existing profile |
| DELETE | `/api/profiles/:id` | Delete a profile |

## Step-by-Step Implementation & Testing (Postman)

### 1. GET `/api/profiles` (200 OK)
Retrieved all existing profiles from the server.
*(Attach your Postman screenshot here)*

### 2. POST `/api/profiles` (201 Created)
Created a new profile by sending valid JSON data (`name`, `email`, `title`, `bio`) in the request body.
*(Attach your Postman screenshot here)*

### 3. Validation Error (400 Bad Request)
Tested creating/updating a profile without a required field (`email`), returning a structured JSON validation error.
*(Attach your Postman screenshot here)*

### 4. GET `/api/profiles/1` (200 OK)
Retrieved a specific profile by its ID.
*(Attach your Postman screenshot here)*

### 5. GET `/api/profiles/999` (404 Not Found)
Requested a nonexistent profile ID to verify 404 error handling.
*(Attach your Postman screenshot here)*

### 6. PUT `/api/profiles/1` (200 OK)
Updated an existing profile with new valid JSON data.
*(Attach your Postman screenshot here)*

### 7. DELETE `/api/profiles/2` (200 OK)
Deleted a profile by its ID.
*(Attach your Postman screenshot here)*

### 8. Unknown Route `/api/unknown` (404 Not Found)
Tested an undefined route to verify the global 404 handler.
*(Attach your Postman screenshot here)*

### 9. Server Request Logs (`logger` Middleware)
Verified that all incoming HTTP requests were logged with timestamps in the VS Code terminal.
*(Attach your terminal screenshot here)*

## Summary / Reflection
During this assignment, I built a RESTful backend API using Node.js and Express.js following the MVC pattern. Separating data management (`models`), business logic (`controllers`), routing (`routes`), and middleware made the codebase clean, modular, and easy to maintain. I also learned how to validate incoming JSON payloads, handle 400/404/500 errors cleanly with structured JSON responses, and test all endpoints thoroughly using Postman.

## AI Usage
During this assignment, I used AI (Gemini) as a learning assistant. Whenever I encountered something I did not understand, I asked for step-by-step explanations of the concepts and code. I also used it to help debug errors (such as PowerShell commands, Express `req.body` issues, and Postman testing) and to get guidance on parts where I got stuck. All final implementation, testing, and verification were completed by me.
