let express = require('express');
let router = express.Router();

const Assignment = require('../models/assignment');

let mongoose = require('mongoose');

// Display all assignments
router.get('/', async (req, res, next) => {
    try {

        const AssignmentList = await Assignment.find();

        res.render('list', {
            title: 'Assignment List',
            assignmentList: AssignmentList
        });

    } catch (err) {
        console.log(err);
    }
});

// Show create page
router.get('/create', async (req, res, next) => {
    try {

        res.render('create', {
            title: 'Add Assignment'
        });

    } catch (err) {
        console.error(err);
    }
});

// Create assignment
router.post('/create', async (req, res, next) => {
    try {

        await Assignment.create({
            courseName: req.body.courseName,
            assignmentTitle: req.body.assignmentTitle,
            dueDate: req.body.dueDate,
            status: req.body.status,
            priority: req.body.priority,
            notes: req.body.notes
        });

        res.redirect('/assignments');

    } catch (err) {
        console.log(err);
    }
});

// Delete assignment
router.get('/delete/:id', async (req, res, next) => {
    try {

        let id = req.params.id;

        Assignment.deleteOne({ _id: id }).then(() => {
            res.redirect('/assignments');
        });

    } catch (err) {

        console.error(err);

        res.render('list', {
            title: 'Assignments',
            assignmentList: [],
            error: 'Error on server'
        });

    }
});

// Edit page
router.get('/edit/:id', async (req, res) => {
    try {

        const item = await Assignment.findById(req.params.id);

        res.render('edit', {
            title: 'Edit Assignment',
            item: item
        });

    } catch (err) {
        console.log(err);
    }
});

// Update assignment
router.post('/edit/:id', async (req, res) => {
    try {

        await Assignment.findByIdAndUpdate(req.params.id, {
            courseName: req.body.courseName,
            assignmentTitle: req.body.assignmentTitle,
            dueDate: req.body.dueDate,
            status: req.body.status,
            priority: req.body.priority,
            notes: req.body.notes
        });

        res.redirect('/assignments');

    } catch (err) {
        console.log(err);
    }
});

module.exports = router;
