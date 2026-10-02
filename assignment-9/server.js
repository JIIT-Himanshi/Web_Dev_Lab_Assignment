const express = require("express");
const leaveRoutes = require("./routes/leaveRoutes");

const app = express();

app.use(express.json());

app.use("/leaves", leaveRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});