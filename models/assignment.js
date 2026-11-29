// lets the app know we are working with mongoose
const { default: mongoose } = require("mongoose");

let assignmentModel = mongoose.Schema(
{
    courseName: String,
    assignmentTitle: String,
    dueDate: Date,
    status: String,
    priority: String,
    notes: String
},
{
    collection: "assignments"
});

// other files can access this file
module.exports = mongoose.model('Assignment', assignmentModel);
