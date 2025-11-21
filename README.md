📘 React User Manager

A simple and clean React-based User Management Application that allows adding, editing, deleting, and listing users.
This project is built with React + TypeScript and uses a dedicated API layer for backend communication.

🚀 Features

➕ Add new users

✏️ Edit existing users

❌ Delete users

📄 View all users

🧠 Centralized state using Context API

🌐 API integration using Axios

📂 Folder Structure
project-name/
│
├── public/
│
├── src/
│   ├── api/
│   │   └── api.ts
│   ├── components/
│   │   ├── UserList.tsx
│   │   └── UserForm.tsx
│   ├── context/
│   │   └── UserProvider.tsx
│   ├── App.tsx
│   └── main.tsx  (or index.tsx)
│
├── package.json
└── README.md

🛠️ Tech Stack

React

TypeScript

Axios

Context API

Vite or Create React App (CRA)

🧑‍💻 Setup Instructions
1. Clone the Repository
git clone https://github.com/khushi2302/react.git
cd react

2. Install Dependencies
npm install

3. Start the Development Server
For Create React App:
npm start

For Vite:
npm run dev

🔗 API Setup (Optional — Only if you have backend)
Install backend dependencies
npm install express cors body-parser

Start backend
node server.js

🙌 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to open a PR or issue anytime.

📄 License

This project is licensed under the MIT License.
