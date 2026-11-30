let express = require('express');
let router = express.Router();

const Assignment = require('../models/assignment');

let mongoose = require('mongoose');

// Display all assignments
router.get('/', async (req, res, next) => {
    try {
        const AssignmentList = await Assignment.find();

       res.render('assignment', {
            title: 'Assignment List',
            Itemlist: AssignmentList
        });

    } catch (err) {
        console.log(err);
        next(err);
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
        next(err);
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
        next(err);
    }
});

// Delete assignment
router.get('/delete/:id', async (req, res, next) => {
    try {
        let id = req.params.id;
        await Assignment.deleteOne({ _id: id });
        res.redirect('/assignments?deleted=true');
    } catch (err) {
        console.error(err);
        res.render('assignment', {
            title: 'Assignments',
            assignmentList: [],
            error: 'Error on server'
        });
    }
});

// GET Route to perform Deletion - DELETE Operation
router.get('/delete/:id', async (req, res, next) => {
    try {
        let id = req.params.id;
        await Assignment.deleteOne({ _id: id });
        // Redirect back to the assignment list with a deleted flag
        res.redirect('/assignments?deleted=true');
    } catch (err) {
        console.error(err);
        res.render('error', { message: 'Error deleting assignment', error: err });
    }
});

// Edit page
router.get('/edit/:id', async (req, res, next) => {
    try {
        const item = await Assignment.findById(req.params.id);

        res.render('edit', {
            title: 'Edit Assignment',
            item: item
        });
    } catch (err) {
        console.log(err);
        next(err);
    }
});

// Update assignment
router.post('/edit/:id', async (req, res, next) => {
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
        next(err);
    }
});

module.exports = router;
