import * as taskService from "../services/task-service.js";

export const getTasks = async (req, res) => {
  const tasks = await taskService.getAllTasks();
  return res.json({
    message: "Success get tasks",
    data: tasks,
  });
};

export const createTask = async (req, res) => {
  const task = await taskService.createTask(req.body);
  return res.status(201).json({
    message: "Task created",
    data: task,
  });
};

export const updateTask = async (req, res) => {
  const id = Number(req.params.id);
  const task = await taskService.updateTaskById(id, req.body);

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json({
    message: "Task updated",
    data: task,
  });
};

export const deleteTask = async (req, res) => {
  const id = Number(req.params.id);
  const deleted = await taskService.deleteTaskById(id);

  if (!deleted) {
    return res.status(404).json({ message: "Task not found" });
  }

  return res.json({ message: "Task deleted" });
};
