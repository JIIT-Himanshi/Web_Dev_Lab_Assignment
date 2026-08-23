# Assignment 6 — Student Registration Form

## Course Information

- **Course:** Full Stack Development – Web Lab
- **Course Code:** 25B16CA315
- **Academic Year:** 2026–2027
- **Semester:** ODD Semester

## Objective

The objective of this assignment is to develop a React-based Student Registration Form and understand how form data can be managed using React state, event handling, validation, and conditional rendering.

## Problem Statement

Develop a React application to create a Student Registration Form containing:

- Student Name
- Roll Number
- Email
- Phone Number
- Gender
- Course
- Address

On submitting the form, the entered student information is displayed below the form.

## Features

- Student registration form
- Controlled form inputs
- Student name input
- Roll number input
- Email input
- Phone number input
- Gender selection using radio buttons
- Course selection using dropdown
- Address input using textarea
- Form submission handling
- Required field validation
- Email validation
- Phone number validation
- Success and error messages
- Display of submitted student information

## Concepts Demonstrated

- React Functional Components
- `useState`
- Controlled Components
- Form Handling
- `onChange` Event
- `onSubmit` Event
- `preventDefault()`
- Form Validation
- Conditional Rendering
- JavaScript Regular Expressions

## React State

The form values are stored in a single React state object using `useState`.

```jsx
const [formData, setFormData] = useState({
  studentName: "",
  rollNumber: "",
  email: "",
  phone: "",
  gender: "",
  course: "",
  address: "",
});