import * as tasksModel from "../models/tasksModel.js";

const VALID_STATUSES = ["OPEN", "IN_PROGRESS", "DONE"];

export async function listTasks(userId, query) {
  const limit = Math.min(parseInt(query.limit) || 10, 50);
  const offset = parseInt(query.offset) || 0;
  const status = VALID_STATUSES.includes(query.status) ? query.status : null;
  const q = query.q?.trim() || null;

  const { rows, total } = await tasksModel.getTasks({
    userId,
    status,
    q,
    limit,
    offset,
  });
  return { rows, total, limit, offset };
}

export async function createTask(userId, title, description) {
  if (!title?.trim()) {
    const err = new Error("title is required");
    err.status = 400;
    throw err;
  }
  return tasksModel.createTask(userId, title.trim(), description);
}

export async function advanceStatus(userId, taskId, status) {
  if (!VALID_STATUSES.includes(status)) {
    const err = new Error(
      `status must be one of: ${VALID_STATUSES.join(", ")}`,
    );
    err.status = 400;
    throw err;
  }
  const task = await tasksModel.updateTaskStatus(taskId, userId, status);
  if (!task) {
    const err = new Error("Task not found");
    err.status = 404;
    throw err;
  }
  return task;
}
