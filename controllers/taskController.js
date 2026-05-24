const tasks = require('../data/tasks');

const createTask = (req, res) => {
  const { title, description, status, dueDate } = req.body;

  const newTask = {
    id: Date.now(),
    title,
    description,
    status: status || 'pending',
    dueDate
  };

  tasks.push(newTask);

  res.status(201).json({
    message: 'Task created successfully',
    task: newTask
  });
};

const getAllTasks = (req, res) => {
  const { status } = req.query;

  if (status) {
    const filteredTasks = tasks.filter(
      task => task.status === status
    );

    return res.json(filteredTasks);
  }

  res.json(tasks);
};

const getSingleTask = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  res.json(task);
};

const updateTask = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  const { title, description, status, dueDate } = req.body;

  task.title = title;
  task.description = description;
  task.status = status;
  task.dueDate = dueDate;

  res.json({
    message: 'Task updated successfully',
    task
  });
};


const updateTaskStatus = (req, res) => {
  const id = Number(req.params.id);

  const task = tasks.find(task => task.id === id);

  if (!task) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  task.status = req.body.status;

  res.json({
    message: 'Task status updated',
    task
  });
};
const deleteTask = (req, res) => {
  const id = Number(req.params.id);

  const taskIndex = tasks.findIndex(task => task.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({
      message: 'Task not found'
    });
  }

  tasks.splice(taskIndex, 1);

  res.json({
    message: 'Task deleted successfully'
  });
};
const searchTask = (req, res) => {
  const { title } = req.query;

  const result = tasks.filter(task =>
    task.title.toLowerCase().includes(title.toLowerCase())
  );

  res.json(result);
};

const deleteCompletedTasks = (req, res) => {
  const remainingTasks = tasks.filter(
    task => task.status !== 'completed'
  );

  tasks.length = 0;

  tasks.push(...remainingTasks);

  res.json({
    message: 'Completed tasks deleted successfully'
  });
};

module.exports = {
  createTask,
  getAllTasks,
  getSingleTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  searchTask,
  deleteCompletedTasks
};