# Task API

A simple RESTful CRUD API for managing tasks, built with Express.js and documented with Swagger/OpenAPI.

## What this is

A lightweight in-memory Task management API. It supports creating, reading, updating, and deleting tasks, and ships with interactive API docs via Swagger UI at `/docs`.

## Installation & Running

```bash
npm install && node app.js
```

The server will start on `http://127.0.0.1:3000`.

Once running, visit `http://127.0.0.1:3000/docs` for the interactive Swagger documentation.

## Endpoints

| Method | Endpoint      | Description                          | Body Params                     | Success Response       |
|--------|---------------|---------------------------------------|----------------------------------|-------------------------|
| GET    | `/`           | API info (name, version, endpoints)  | —                                | `200 OK`                |
| GET    | `/health`     | Health check                         | —                                | `200 OK`                |
| GET    | `/tasks`      | Get all tasks                        | —                                | `200 OK`                |
| GET    | `/tasks/:id`  | Get a single task by ID               | —                                | `200 OK` / `404`        |
| POST   | `/tasks`      | Create a new task                    | `title` (string, required)       | `201 Created`           |
| PUT    | `/tasks/:id`  | Update a task's title and/or status  | `title` (string), `done` (bool)  | `200 OK` / `404` / `400`|
| DELETE | `/tasks/:id`  | Delete a task by ID                   | —                                | `204 No Content` / `404`|

## Example Request

```bash
curl -i http://127.0.0.1:3000/tasks
```

**Response:**

```
HTTP/1.1 200 OK
X-Powered-By: Express
Content-Type: application/json; charset=utf-8
Content-Length: 218
ETag: W/"da-qL1XRiPO/Mx9APvcbJo7mBtOOgA"
Date: Fri, 31 Jul 2026 10:00:00 GMT
Connection: keep-alive
Keep-Alive: timeout=5

[
  {
    "id": 1,
    "title": "Complete FlyRank internship assignments",
    "done": true
  },
  {
    "id": 2,
    "title": "Learn and revise backend development concepts",
    "done": false
  },
  {
    "id": 3,
    "title": "Keep my LinkedIn profile up to date",
    "done": false
  }
]
```

## Swagger Documentation

![Swagger UI Screenshot](./images/swagger-screenshot.png)

## Tech Stack

- Node.js
- Express.js
- swagger-ui-express (API documentation)