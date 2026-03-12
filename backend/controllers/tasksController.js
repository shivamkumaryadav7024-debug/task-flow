import * as tasksService from "../services/tasksService.js";

export async function listTasks(req, res, next) {
  try {
    const { rows, total, limit, offset } = await tasksService.listTasks(
      req.user.id,
      req.query,
    );
    res.json({
      success: true,
      meta: { total, limit, offset },
      data: rows,
    });
  } catch (err) {
    next(err);
  }
}

export async function createTask(req, res, next) {
  try {
    const { title, description } = req.body;
    const task = await tasksService.createTask(req.user.id, title, description);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

export async function updateStatus(req, res, next) {
  try {
    const task = await tasksService.advanceStatus(
      req.user.id,
      parseInt(req.params.id),
      req.body.status,
    );
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}
