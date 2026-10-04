# Assignment 9 - Employee Leave Management System

## Full Stack Development - Web Lab

### Topic
Express.js REST APIs

### Objective
To develop a REST API using Express.js for managing employee leave applications.

### Features
- Submit a leave application
- View all leave applications
- View a leave application by ID
- Filter leave applications by status
- Update leave details and status
- Validate required employee information
- Validate number of leave days
- Handle invalid requests using appropriate HTTP status codes

### Leave Information
Each leave application contains:
- Leave ID
- Employee Name
- Department
- Leave Type
- Number of Days
- Status

### Status Values
- Pending
- Approved
- Rejected

### Concepts Used
- Express.js
- REST APIs
- express.Router()
- express.json()
- req.body
- req.params
- req.query
- HTTP Methods
- HTTP Status Codes

### API Endpoints

- POST /leaves - Submit a leave application
- GET /leaves - View all leave applications
- GET /leaves/:id - View a leave application by ID
- GET /leaves?status=Pending - Filter applications by status
- PATCH /leaves/:id - Update leave details or status

### Testing
All API endpoints were tested using Thunder Client.