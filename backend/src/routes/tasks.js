import express from "express";
import { authRequired } from "../middleware/auth.js";
import { prisma } from "../config/prisma.js";
import { TaskSchema } from "../validators/task.js";

const router = express.Router();

router.get("/", authRequired, async (req, res, next) => {
  try {
    const { status } = req.query;
    const where = status ? { status } : {};
    const tasks = await prisma.task.findMany({
      where,
      orderBy: { id: "desc" },
    });
    res.json(tasks);
  } catch (e) {
    next(e);
  }
});

router.post("/", authRequired, async (req, res, next) => {
  try {
    const parsed = TaskSchema.parse(req.body);
    const task = await prisma.task.create({
      data: {
        title: parsed.title,
        description: parsed.description || null,
        assignee: parsed.assignee || null,
        status: parsed.status,
        dateCreated: new Date(parsed.date_created),
        dateStart: parsed.date_start ? new Date(parsed.date_start) : null,
        dateDue: parsed.date_due ? new Date(parsed.date_due) : null,
        createdBy: req.user.id,
      },
    });

    await prisma.taskLog.create({
      data: {
        taskId: task.id,
        action: "CREATED",
        note: "Task created",
        byUser: req.user.id,
      },
    });

    res.status(201).json(task);
  } catch (e) {
    next(e);
  }
});

router.get("/:id", authRequired, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) return res.status(404).json({ message: "Not found" });
    res.json(task);
  } catch (e) {
    next(e);
  }
});

router.put("/:id", authRequired, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const parsed = TaskSchema.partial().parse(req.body);

    const updated = await prisma.task.update({
      where: { id },
      data: {
        ...(parsed.title !== undefined && { title: parsed.title }),
        ...(parsed.description !== undefined && {
          description: parsed.description || null,
        }),
        ...(parsed.assignee !== undefined && {
          assignee: parsed.assignee || null,
        }),
        ...(parsed.status !== undefined && { status: parsed.status }),
        ...(parsed.date_created !== undefined && {
          dateCreated: new Date(parsed.date_created),
        }),
        ...(parsed.date_start !== undefined && {
          dateStart: parsed.date_start ? new Date(parsed.date_start) : null,
        }),
        ...(parsed.date_due !== undefined && {
          dateDue: parsed.date_due ? new Date(parsed.date_due) : null,
        }),
        updatedAt: new Date(),
      },
    });

    const note = req.body.status
      ? `Status -> ${req.body.status}`
      : "Task updated";
    await prisma.taskLog.create({
      data: {
        taskId: updated.id,
        action: "STATUS_CHANGED",
        note,
        byUser: req.user.id,
      },
    });

    res.json(updated);
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", authRequired, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    await prisma.task.delete({ where: { id } });
    await prisma.taskLog.create({
      data: {
        taskId: id,
        action: "DELETED",
        note: "Task deleted",
        byUser: req.user.id,
      },
    });
    res.json({ ok: true });
  } catch (e) {
    next(e);
  }
});

router.get("/:id/logs", authRequired, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const logs = await prisma.taskLog.findMany({
      where: { taskId: id },
      include: { task: { select: { title: true } } },
      orderBy: { at: "desc" },
    });
    res.json(logs);
  } catch (e) {
    next(e);
  }
});

router.post("/:id/logs", authRequired, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const { action, note } = req.body;
    if (!action) return res.status(400).json({ message: "action required" });

    if (action === "STARTED") {
      await prisma.task.update({
        where: { id },
        data: {
          status: "SEDANG_DIKERJAKAN",
          dateStart: new Date(),
          updatedAt: new Date(),
        },
      });
    }
    if (action === "FINISHED") {
      await prisma.task.update({
        where: { id },
        data: { status: "SELESAI", updatedAt: new Date() },
      });
    }

    await prisma.taskLog.create({
      data: { taskId: id, action, note: note || null, byUser: req.user.id },
    });
    res.status(201).json({ ok: true });
  } catch (e) {
    next(e);
  }
});

export default router;
