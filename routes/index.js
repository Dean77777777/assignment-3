// loads express
var express = require('express');
var router = express.Router();

// Home page
router.get('/', function(req, res, next) {
    res.render('index', { title: 'Assignment Tracker' });
});

// Alternative home route
router.get('/home', function(req, res, next) {
    res.render('index', { title: 'Assignment Tracker' });
});

// Makes the routes available to the app
module.exports = router;