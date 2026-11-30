let express = require('express');
let router = express.Router();

const Assignment = require('../models/assignment');
const ensureAuthenticated = require('../middleware/auth');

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
router.get('/create', ensureAuthenticated, async (req, res, next) => {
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
router.post('/create', ensureAuthenticated, async (req, res, next) => {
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
router.get('/delete/:id', ensureAuthenticated, async (req, res, next) => {
    try {
        let id = req.params.id;

        await Assignment.deleteOne({ _id: id });

        res.redirect('/assignments?deleted=true');
    } catch (err) {
        console.error(err);
        next(err);
    }
});

// Edit page 
router.get('/edit/:id', ensureAuthenticated, async (req, res, next) => {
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
router.post('/edit/:id', ensureAuthenticated, async (req, res, next) => {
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
