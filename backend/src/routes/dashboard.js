import express from "express";
import { authRequired } from "../middleware/auth.js";
import { prisma } from "../config/prisma.js";

const router = express.Router();

router.get("/", authRequired, async (req, res, next) => {
  try {
    const [byStatusRaw, activeAssignees, recentLogs] = await Promise.all([
      prisma.task.groupBy({ by: ["status"], _count: { status: true } }),
      prisma.task.groupBy({
        by: ["assignee"],
        where: { status: { in: ["BELUM_DIMULAI", "SEDANG_DIKERJAKAN"] } },
        _count: { assignee: true },
        orderBy: { _count: { assignee: "desc" } },
        take: 5,
      }),
      prisma.taskLog.findMany({
        orderBy: { at: "desc" },
        take: 10,
        include: { task: { select: { title: true } } },
      }),
    ]);

    const byStatus = byStatusRaw.map((r) => ({
      status: r.status,
      count: r._count.status,
    }));

    res.json({
      byStatus,
      activeAssignees: activeAssignees.map((a) => ({
        assignee: a.assignee ?? "(Unassigned)",
        count: a._count.assignee,
      })),
      recentLogs: recentLogs.map((l) => ({
        id: l.id,
        task_id: l.taskId,
        action: l.action,
        note: l.note,
        at: l.at,
        title: l.task?.title,
      })),
    });
  } catch (e) {
    next(e);
  }
});

export default router;
