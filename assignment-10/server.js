const express = require("express");
const app = express();

const bookingRoutes = require("./routes/bookingRoutes");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Movie Booking API is running");
});

app.use("/bookings", bookingRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
