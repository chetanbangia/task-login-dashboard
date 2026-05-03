# Team Task Manager

A full-stack web application for managing tasks, assigning responsibilities, and tracking progress with role-based access control.

## Repository

https://github.com/your-username/team-task-manager

---

## Features

* User authentication (signup and login using JWT)
* Role-based access (admin and member)
* Task creation and assignment
* Task status management (todo, in-progress, done)
* Dashboard with task insights:

  * Total tasks
  * Completed tasks
  * Overdue tasks
* Responsive and minimal user interface

---

## Tech Stack

Frontend:

* Next.js (App Router)
* Tailwind CSS

Backend:

* Next.js API routes
* Node.js

Database:

* MongoDB Atlas

Authentication:

* JSON Web Tokens (JWT)
* bcrypt for password hashing

---

## Project Structure

```
team-task-manager/
├── app/
│   ├── login/
│   ├── signup/
│   ├── dashboard/
│   ├── tasks/
│   └── api/
├── components/
├── lib/
├── models/
├── styles/
└── README.md
```

---

## Environment Variables

Create a `.env.local` file in the root directory:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## Getting Started

1. Clone the repository

```
git clone https://github.com/your-username/team-task-manager.git
cd team-task-manager
```

2. Install dependencies

```
npm install
```

3. Start the development server

```
npm run dev
```

The application will be available at:
http://localhost:3000

---

## API Endpoints

Authentication:

* POST /api/auth/signup
* POST /api/auth/login

Tasks:

* GET /api/tasks
* POST /api/tasks
* PATCH /api/tasks/:id

---

## Demo Video

Add a short demonstration video (2–5 minutes) showing:

* User signup and login
* Task creation
* Task status updates
* Dashboard overview

---

## Assumptions and Notes

* Role is selected during signup (admin or member)
* Basic validation is implemented to prioritize functionality
* The application focuses on core features within limited time constraints

---

## Future Improvements

* Project and team management
* Enhanced UI/UX and accessibility
* Role-based route protection
* Real-time updates and notifications
* Advanced filtering and search

---

## License

This project is created for assessment purposes.
