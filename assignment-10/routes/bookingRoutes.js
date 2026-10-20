const express = require("express");
const router = express.Router();

let bookings = [];
let nextId = 1;

// Common validation function
function validateBooking(data) {
  const {
    customerName,
    movieName,
    showDate,
    showTime,
    seats,
    ticketPrice,
  } = data;

  if (
    typeof customerName !== "string" ||
    !customerName.trim() ||
    typeof movieName !== "string" ||
    !movieName.trim()
  ) {
    return "Customer name and movie name are required";
  }

  if (!showDate || !showTime) {
    return "Show date and show time are required";
  }

  // Check date format: YYYY-MM-DD
  if (!/^\d{4}-\d{2}-\d{2}$/.test(showDate)) {
    return "Show date must be in YYYY-MM-DD format";
  }

  const date = new Date(showDate + "T00:00:00Z");

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== showDate
  ) {
    return "Enter a valid show date";
  }

  const today = new Date();
  const todayString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

  if (showDate < todayString) {
    return "Show date cannot be in the past";
  }

  if (!/^\d{2}:\d{2}$/.test(showTime)) {
    return "Show time must be in HH:MM format";
  }

  const [hours, minutes] = showTime.split(":").map(Number);

  if (hours > 23 || minutes > 59) {
    return "Enter a valid show time";
  }

  if (!Number.isInteger(seats) || seats < 1 || seats > 10) {
    return "Seats must be an integer between 1 and 10";
  }

  if (
    typeof ticketPrice !== "number" ||
    !Number.isFinite(ticketPrice) ||
    ticketPrice <= 0
  ) {
    return "Ticket price must be greater than zero";
  }

  return null;
}

// Q1. Create Booking
router.post("/", (req, res) => {
  const error = validateBooking(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  const booking = {
    id: nextId++,
    customerName: req.body.customerName.trim(),
    movieName: req.body.movieName.trim(),
    showDate: req.body.showDate,
    showTime: req.body.showTime,
    seats: req.body.seats,
    ticketPrice: req.body.ticketPrice,
    status: "Confirmed",
  };

  bookings.push(booking);
  res.status(201).json(booking);
});

// Q2. Retrieve All Bookings
router.get("/", (req, res) => {
  res.status(200).json(bookings);
});

// Q3. Retrieve One Booking
router.get("/:id", (req, res) => {
  const id = req.params.id;

  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({ message: "Invalid booking ID" });
  }

  const booking = bookings.find((b) => b.id === Number(id));

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  res.status(200).json(booking);
});

// Q4. Update Booking
router.put("/:id", (req, res) => {
  const id = req.params.id;

  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({ message: "Invalid booking ID" });
  }

  const booking = bookings.find((b) => b.id === Number(id));

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  if (booking.status === "Cancelled") {
    return res.status(400).json({
      message: "Cancelled bookings cannot be updated",
    });
  }

  const error = validateBooking(req.body);

  if (error) {
    return res.status(400).json({ message: error });
  }

  booking.customerName = req.body.customerName.trim();
  booking.movieName = req.body.movieName.trim();
  booking.showDate = req.body.showDate;
  booking.showTime = req.body.showTime;
  booking.seats = req.body.seats;
  booking.ticketPrice = req.body.ticketPrice;

  res.status(200).json(booking);
});

// Q5. Cancel Booking (soft delete)
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  if (!/^[1-9]\d*$/.test(id)) {
    return res.status(400).json({ message: "Invalid booking ID" });
  }

  const booking = bookings.find((b) => b.id === Number(id));

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  if (booking.status === "Cancelled") {
    return res.status(400).json({
      message: "Booking is already cancelled",
    });
  }

  booking.status = "Cancelled";
  res.status(200).json({
    message: "Booking cancelled successfully",
    booking,
  });
});

module.exports = router;