const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
    courseName: {
        type: String,
        required: true
    },
    assignmentTitle: {
        type: String,
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        required: true
    },
    priority: {
        type: String,
        required: true
    },
    notes: {
        type: String,
        required: false,
        default: ''
    }
});

module.exports = mongoose.model('Assignment', assignmentSchema);
