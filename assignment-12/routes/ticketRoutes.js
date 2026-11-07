const express = require('express');
const router = express.Router();

const validateTicket = require('../middleware/validateTicket');

let tickets = [];
let id = 1;

// POST: Create a ticket
router.post('/', validateTicket, (req, res) => {
    const { title, description, priority } = req.body;

    const ticket = {
        id: id++,
        title,
        description,
        priority,
        status: 'Open'
    };

    tickets.push(ticket);

    res.status(201).json({
        message: 'Ticket created successfully',
        ticket
    });
});

// GET: Get all tickets
router.get('/', (req, res) => {
    res.status(200).json(tickets);
});

// GET: Get ticket by ID
router.get('/:id', (req, res) => {
    const ticket = tickets.find(
        t => t.id === Number(req.params.id)
    );

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    res.status(200).json(ticket);
});

// PUT: Update ticket
router.put('/:id', validateTicket, (req, res) => {
    const ticket = tickets.find(
        t => t.id === Number(req.params.id)
    );

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    const { title, description, priority } = req.body;

    ticket.title = title;
    ticket.description = description;
    ticket.priority = priority;

    res.status(200).json({
        message: 'Ticket updated successfully',
        ticket
    });
});

// DELETE: Delete ticket
router.delete('/:id', (req, res) => {
    const ticket = tickets.find(
        t => t.id === Number(req.params.id)
    );

    if (!ticket) {
        return res.status(404).json({
            message: 'Ticket not found'
        });
    }

    tickets = tickets.filter(
        t => t.id !== Number(req.params.id)
    );

    res.status(200).json({
        message: 'Ticket deleted successfully'
    });
});

module.exports = router;