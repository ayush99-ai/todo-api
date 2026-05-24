# To-Do List API using Express.js
## About Project
This is a simple To-Do List API project made using Express.js and Node.js.  
The project helps users manage their daily tasks by providing different API endpoints for adding, viewing, updating, searching, and deleting tasks.
This project is created to understand the basics of REST APIs and Express.js routing.

# Features

- Add new task
- View all tasks
- View single task using ID
- Update task details
- Change task status
- Delete task
- Search tasks by title
- Filter tasks by status
- Delete all completed tasks

# Technologies Used

- Node.js
- Express.js
- Nodemon


# Project Structure

project-folder/

 package.json
 server.js
 routes/
    taskRoutes.js
 controllers/
    taskController.js
 data/
    tasks.js

# Installation Steps
## Step 1: Install Node Modules
npm install
## Step 2: Install Required Packages

npm install express nodemon

# Run the Project
## Start using Nodemon
npm run dev

## Start normally
npm start
Server will run on:
http://localhost:3000




# API Endpoints

| Method | Endpoint | Work |
| POST | /api/tasks | Add new task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PUT | /api/tasks/:id | Update full task |
| PATCH | /api/tasks/:id | Update task status |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/search?title=value | Search tasks |
| GET | /api/tasks?status=completed | Filter tasks |
| DELETE | /api/tasks/completed/all | Delete completed tasks |


# HTTP Methods Used

- GET → To fetch data
- POST → To add data
- PUT → To update complete data
- PATCH → To update specific data
- DELETE → To remove data


# Author

Ayush Pardeshi