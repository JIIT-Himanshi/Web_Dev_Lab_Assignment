# Assignment 10 - Movie Booking Management System

A REST API built using Express.js to manage movie bookings.

## Features
- Create and view bookings
- Retrieve a booking by ID
- Update booking details
- Cancel bookings without deleting records
- Validate booking details and handle errors

## Technologies Used
- Node.js
- Express.js
- Thunder Client

## Run the Project

```bash
npm install
node server.js
```

The API runs at `http://localhost:3000`.

## API Routes

- POST `/bookings` - Create a booking
- GET `/bookings` - View all bookings
- GET `/bookings/:id` - View a booking
- PUT `/bookings/:id` - Update a booking
- DELETE `/bookings/:id` - Cancel a booking

Bookings are stored in an array, so data resets when the server restarts.