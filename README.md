# 🌐 Task Sync Backend (Express)

A lightweight REST API built with Express.js to support an **offline-first Flutter task manager app**.

---

## 🚀 Features

* 📥 Receive new tasks from client
* 🔄 Update existing tasks
* ❌ Delete tasks
* 📤 Provide all tasks for synchronization
* ⚡ Simple in-memory data storage

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* CORS

---

## 📂 Project Structure

```
backend/
│
├── server.js
└── package.json
```

---

## ⚙️ Setup Instructions

1. Clone the repository

```bash
git clone <your-backend-repo-url>
cd <project-folder>
```

2. Install dependencies

```bash
npm install
```

3. Start the server

```bash
node server.js
```

Server runs on:

```
http://localhost:3000
```

---

## 📡 API Endpoints

### 🔹 Get All Tasks

```
GET /tasks
```

---

### 🔹 Add Task

```
POST /task/sync
```

**Body:**

```json
{
  "unsyncTask": {
    "taskId": 1,
    "category": "Work",
    "task": "Complete report",
    "description": "Finish by evening"
  }
}
```

---

### 🔹 Update Task

```
PUT /task/sync-update/:id
```

---

### 🔹 Delete Task

```
DELETE /task/sync-delete/:id
```

---

## 🧠 How It Works

* Stores tasks in memory (`myTasks[]`)
* Prevents duplicate task insertion
* Updates tasks based on `taskId`
* Deletes tasks by ID
* Sends full task list for client sync

---

## 🔗 Integration

This backend is designed to work with the Flutter app:

* Handles sync requests
* Provides latest task state
* Ensures data consistency

---

## 👨‍💻 Author

Built as a learning backend for:

* REST API design
* Client-server synchronization
* Offline-first application support

---
