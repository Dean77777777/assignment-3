var express = require('express');
var router = express.Router();

const Assignment = require('../models/assignment');

// Display all assignments
router.get('/', async (req, res) => {

    const AssignmentList = await Assignment.find();

    res.render('assignments/list', {
        title: 'Assignment List',
        AssignmentList
    });

});

// Show Create Form
router.get('/create', (req, res) => {

    res.render('assignments/create', {
        title: 'Add Assignment'
    });

});

// Create Assignment
router.post('/create', async (req, res) => {

    await Assignment.create(req.body);

    res.redirect('/assignments');

});

module.exports = router;