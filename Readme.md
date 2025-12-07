# 🎯 Todo App with **Node.js**
A simple backend Todo application built using pure Node.js — **no frameworks, no Express**.  
This project helps me practice core backend fundamentals like routing, manual CRUD, streaming, and file-based storage.

---

## 🧨 Features implemented so far

### ✅ **Backend**
- Serve `index.html` and other views from `/views`
- Handle POST requests to `/add_todo`
- Parse form data manually using Node streams (`req.on('data')`)
- Store todos inside `data/todos.json`
- Created `/todos` API (GET) to return all todos as JSON
- File-based storage using `fs.readFile` and `fs.writeFile`
- Static file routing for `/public/*.js` and `/public/*.css`

### ✅ **Frontend**
- Added `todos.js` in `/public`
- Fetch todos from `/todos`
- Dynamically render todos inside HTML using DOM operations

---

## 🚀 Tech Stack
- **Node.js (No Express)**
- **HTML**
- **Vanilla JS**
- **File system storage (JSON)**

---

## 📚 What I’m Learning
- How Node.js handles HTTP requests **without** any frameworks
- How to manually parse POST bodies (streams + chunks)
- How to design simple routing logic from scratch
- How to build CRUD operations step-by-step
- How backend & frontend communicate using JSON APIs

---

## 🗓️ Progress Log

### **Part 1**
- Setup basic Node.js server
- Added POST `/add_todo` route
- Implemented body parsing using chunks

### **Part 2**
- Implemented `/todos` GET API
- Served HTML page `/todosList`
- Added static file handler for JS
- Created frontend script to fetch & render todos
- Successfully displayed todos from `todos.json` in the browser

---

## ▶️ How to Run This Project

```bash
npm install
node server.js
