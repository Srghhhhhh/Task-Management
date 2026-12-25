import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();
const app=express();

app.use(cors());
app.use(express.json());
app.use("/api/tasks",taskRoutes);

app.get("/",(req,res)=>{
    res.send('API on running');
});

const PORT=process.env.PORT || 5000;

app.use("/test",(req,res)=>{
    res.json({
        message:"Data berhasil diambil",
        data:[]
    });
});

app.get("/api/db-check", async(req,res)=>{
    try{
        const result=await pool.query("SELECT NOW()");

        res.json({
            message:"Database berhasil terhubung!",
            time: result.rows[0]
        });
        
    }catch(error){
        console.error(error);
        res.status(500).json({
            message:"Database gagal terhubung"
        });
    }
})

app.listen(PORT,()=>{
    console.log(`Server sedang berjalan di http://localhost:${PORT}`);
});