# ⚡ CipherStudio — Online React IDE

**CipherStudio** is a browser-based React IDE that allows users to **create, edit, run, and manage React projects online** — similar to **CodeSandbox** or **NextLeap.js**.  
Users can create folders and files, edit them in an integrated editor, and see live React output in real-time.

---

## 🚀 Features

### 🧠 Core Functionality
- Create and manage multiple projects.
- Add, rename, and delete folders/files in a **tree-like file explorer** (VS Code style).
- Edit code directly inside the browser using **Monaco Editor** or **Sandpack Editor**.
- Run and preview React code live using **Sandpack by CodeSandbox**.
- Store project data in **MongoDB Atlas**.
- Store file contents in **AWS S3** (future enhancement).
- Modern, responsive UI similar to VS Code.

---

## 🏗️ Architecture Overview

### **Frontend**
- Built with **React (Vite)** for blazing fast performance.
- Uses **Sandpack** for real-time React preview.
- File explorer, code editor, and live preview built with a clean **VS Code–like layout**.

### **Backend**
- Built with **Node.js + Express.js (MVC structure)**.
- Connects to **MongoDB Atlas** for data storage.
- Provides **RESTful APIs** to handle CRUD operations for users, projects, and files.

### **Database Design (MongoDB)**
**Users → Projects → Files**
