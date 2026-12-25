import express from "express";

import{
    getTasks,
    getTasksById,
    createTask,
    updateTask,
    deleteTask
} from "../controller/taskController.js";

const router=express.Router();

router.get("/",getTasks);
router.get("/:id",getTasksById);
router.post("/",createTask);
router.put("/:id",updateTask);
router.delete("/:id",deleteTask);

export default router;