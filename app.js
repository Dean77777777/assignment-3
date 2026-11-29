// require .env configuration
require('dotenv').config();

const mongoose = require('mongoose');

// Connect to MongoDB Atlas
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on('connected', () => {
    console.log('MongoDB Connected');
});

mongoose.connection.on('error', (err) => {
    console.log('MongoDB Error:', err);
});

var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var assignmentRouter = require('./routes/assignments');

var app = express();

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Public folder
app.use(express.static(path.join(__dirname, 'public')));

// Bootstrap
app.use(express.static(path.join(__dirname, 'node_modules')));

// Routes
app.use('/', indexRouter);
app.use('/assignments', assignmentRouter);

// Catch 404 and forward to error handler
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error =
        req.app.get('env') === 'development'
            ? err
            : {};

    res.status(err.status || 500);
    res.render('error');
});

router.get('/', async (req, res) => {
  try {
    const AssignmentList = await Assignment.find();
    res.render('assignments', { 
      title: 'Assignment List',
      AssignmentList
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
