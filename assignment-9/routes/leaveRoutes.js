const express = require("express");

const router = express.Router();

let leaves = [];
let id = 1;


// POST - Submit leave application
router.post("/", (req, res) => {
  const {
    employeeName,
    department,
    leaveType,
    numberOfDays,
    status
  } = req.body;

  if (!employeeName || !department || !leaveType) {
    return res.status(400).json({
      message: "Employee name, department and leave type are required"
    });
  }

  if (numberOfDays <= 0) {
    return res.status(400).json({
      message: "Number of days must be greater than 0"
    });
  }

  const allowedStatus = ["Pending", "Approved", "Rejected"];

  if (status && !allowedStatus.includes(status)) {
    return res.status(400).json({
      message: "Invalid status"
    });
  }

  const newLeave = {
    id: id++,
    employeeName,
    department,
    leaveType,
    numberOfDays,
    status: status || "Pending"
  };

  leaves.push(newLeave);

  res.status(201).json({
    message: "Leave application submitted successfully",
    leave: newLeave
  });
});


// GET - View all leaves or filter by status
router.get("/", (req, res) => {
  const { status } = req.query;

  if (status) {
    const filteredLeaves = leaves.filter(
      (leave) =>
        leave.status.toLowerCase() === status.toLowerCase()
    );

    return res.status(200).json(filteredLeaves);
  }

  res.status(200).json(leaves);
});


// GET - View leave by ID
router.get("/:id", (req, res) => {
  const leave = leaves.find(
    (leave) => leave.id === Number(req.params.id)
  );

  if (!leave) {
    return res.status(404).json({
      message: "Leave application not found"
    });
  }

  res.status(200).json(leave);
});


// PATCH - Update leave details/status
router.patch("/:id", (req, res) => {
  const leave = leaves.find(
    (leave) => leave.id === Number(req.params.id)
  );

  if (!leave) {
    return res.status(404).json({
      message: "Leave application not found"
    });
  }

  const {
    employeeName,
    department,
    leaveType,
    numberOfDays,
    status
  } = req.body;

  if (numberOfDays !== undefined && numberOfDays <= 0) {
    return res.status(400).json({
      message: "Number of days must be greater than 0"
    });
  }

  const allowedStatus = ["Pending", "Approved", "Rejected"];

  if (status && !allowedStatus.includes(status)) {
    return res.status(400).json({
      message: "Invalid status"
    });
  }

  if (employeeName !== undefined)
    leave.employeeName = employeeName;

  if (department !== undefined)
    leave.department = department;

  if (leaveType !== undefined)
    leave.leaveType = leaveType;

  if (numberOfDays !== undefined)
    leave.numberOfDays = numberOfDays;

  if (status !== undefined)
    leave.status = status;

  res.status(200).json({
    message: "Leave application updated successfully",
    leave
  });
});

module.exports = router;