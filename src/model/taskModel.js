import pool from "../config/db.js";

export const createTask=async(title, status)=>{
    const result=await pool.query(
        `INSERT INTO tasks (title, status)
        VALUES ($1, $2)
        RETURNING *`,
        [title, status]
    );
    return result.rows[0];
}

export const getAllTasks=async()=>{
    const result=await pool.query(
        "SELECT * FROM tasks ORDER BY id ASC"
    );
    return result.rows;
};

export const getTaskById=async(id)=>{
    const result=await pool.query(
        "SELECT * FROM tasks WHERE id=$1",
        [id]
    );
    return result.rows[0];
};

