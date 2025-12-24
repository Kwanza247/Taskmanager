const mongoose = require ("mongoose");

const taskSchema = mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    title: {
        type: String,
        required: [true, "PLease add the tasks"]
    },
    description: {
        type: String,
        required: [true, "PLease add the description tasks"]
    },
    state: {
        type: String,
        required: [true, "PLease add the state of tasks"]
    },
    dueDate: {
        type: Date,
        required: [true, "PLease add the duedate for tasks"]
    },

}, {
    timestamps: true,
});

module.exports = mongoose.model("Task", taskSchema);