const asyncHandler = require("express-async-handler");
const Task = require("../models/taskModel.js");
//@desc Get all tasks
//@routes GET /api/tasks
//@access private
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({user_id: req.user.id});
  res.status(200).json(tasks);
});

//@desc Get a task
//@routes GET /api/tasks/:id
//@access private
const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  
  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  }
  res.status(200).json(task);
});

//@desc create a new task
//@routes POST /api/tasks
//@access private
const createTask = asyncHandler(async (req, res) => {

  console.log("The request body is: ", req.body);

    const {
        title,
        description,
        state,
        dueDate
    }  = req.body;
    if (!title||!description||!state||!dueDate) {
        res.status(400);
        throw new Error('All fields are required!');
    }
    const task = await Task.create({
      title,
      description,
      state,
      dueDate,
      user_id: req.user.id
    });
    res.status(201).json(task);
});

//@desc Update Tasks
//@routes PUT /api/tasks/:id
//@access private
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
   if (!task) {
    res.status(404);
    throw new Error("Task not found");
  };


  if (task.user_id.toString() != req.user.id) {
    res.status(403);
    throw new Error("User dont have permission to update other user tasks");
  }
  const updatedTask =  await Task.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true}
  );
  res.status(200).json(updatedTask);
});

//@desc DELETE a task
//@routes DELETE /api/tasks/:id
//@access private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    res.status(404);
    throw new Error("Task not found");
  };

  if (task.user_id.toString() != req.user.id) {
    res.status(403);
    throw new Error("User don't have permission to delete other user tasks");
  }
  const deletedTask = await Task.findByIdAndDelete(req.params.id);
  res.status(200).json(deletedTask);
});

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask};