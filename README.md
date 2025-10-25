# 📝 To-Do List App (Node.js + Express + MongoDB + EJS)

A simple **To-Do List web application** built using **Node.js**, **Express**, **MongoDB**, and **EJS templates**.  
This app allows users to **add**, **view**, **update**, and **delete** tasks — both individually and in bulk.

---

## 🚀 Features

- ✅ Add new tasks with a title and description  
- 🧾 View all tasks in a neatly formatted list  
- ✏️ Update existing tasks (prefilled form for editing)  
- ❌ Delete individual tasks  
- 🗑️ Delete multiple selected tasks at once  
- 💾 Data persistence using **MongoDB**  
- 🎨 Basic styling with external CSS

---

## 🏗️ Tech Stack

| Layer | Technology |
|:------|:------------|
| Backend | Node.js, Express.js |
| Frontend | EJS (Embedded JavaScript Templates) |
| Database | MongoDB (local instance) |
| Styling | CSS |
| Server | Express static middleware |

---

## 📂 Project Structure

```
todo-app/
│
├── public/
│   └── styles.css           # All static assets (CSS)
│
├── views/
│   ├── add.ejs              # Page to add new task
│   ├── list.ejs             # Page to view all tasks
│   ├── update.ejs           # Page to update existing task
│   └── navbar.ejs           # Common navbar partial
│
├── app.js                   # Main Express server file
└── package.json
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start MongoDB
Ensure MongoDB is running locally on default port (27017).  
If using MongoDB Compass, make sure the database name is **todoapp**.

### 4. Run the server
```bash
node app.js
```

### 5. Visit the app
Open your browser and go to:
```
http://localhost:3000
```

---

## 🔑 Core Routes

| Method | Route | Description |
|:-------|:------|:-------------|
| `GET` | `/` | Display all tasks |
| `GET` | `/add` | Render add task form |
| `POST` | `/add` | Add new task |
| `GET` | `/delete/:id` | Delete a specific task |
| `GET` | `/update/:id` | Render update form with task details |
| `POST` | `/update/:id` | Update a specific task |
| `POST` | `/multi-delete` | Delete multiple selected tasks |

---

## 🧠 MongoDB Schema Example

```json
{
  "_id": "ObjectId",
  "title": "Complete project report",
  "description": "Finish the pending documentation and submit by Friday."
}
```

---

## 🧰 Dependencies

- **express** — Web framework for Node.js  
- **mongodb** — Official MongoDB driver for Node.js  
- **ejs** — Template engine for rendering views  
- **path** — Node.js utility for file and directory paths  

Install them manually if needed:
```bash
npm install express mongodb ejs
```

---

## 🧹 Future Improvements

- Add task completion status (✅ / ⏳)
- Add search and filter options  
- Use Mongoose ODM  
- Implement user authentication  
- Deploy to Render or Railway with MongoDB Atlas

---

## 👨‍💻 Author

**Your Name**  
📧 your.email@example.com  
💼 [LinkedIn Profile](https://www.linkedin.com/in/deepak-singh-1b8590257/)  
🌐 [GitHub](https://github.com/deepak2k03)

---

### 🎯 Summary

A clean, beginner-friendly CRUD project demonstrating how to build a full-stack app using **Node.js**, **Express**, and **MongoDB** with **EJS templating**.
