import {getAllTasks,
        getTaskById,
        createTask as insertTask
} from "../model/taskModel.js";

let tasks=[
    {
        id:1,
        title:"Belajar Backend",
        status:"todo"
    },
    {
        id:2,
        title:"Belajar Frontend",
        status:"finish"
    },
    {
        id:3,
        title:"Belajar C++",
        status:"todo"
    }
];

export const getTasks=async(req,res)=>{
    try{
        const tasks=await getAllTasks();

        res.json({
            message:"Berhasil mengambil semua data",
            data:tasks
        });
    }catch(error){
        console.error(error);

        res.status(500).json({
            message:"Terjadi kesalahan pada server"
        });
    }
};


export const getTasksById=async(req,res)=>{
    try{
        const id=Number(req.params.id);
        const task=await getTaskById(id);

        if(!task){
            return res.status(400).json({
                message:"Task tidak ditemukan"
            });
        }

        res.json({
            message:"Berhasil mengambil detail task",
            data:task
        });
    }catch(error){
        console.error(error);

        res.status(500).json({
            message:"Terjadi kesalahan pada server"
        });
    }
};

export const createTask = async (req, res) => {
    try {
        const { title, status } = req.body;

        if (!title || !status) {
            return res.status(400).json({
                message: "Title dan status wajib diisi"
            });
        }

        const newTask = await insertTask(title, status);

        res.status(201).json({
            message: "Task berhasil dibuat",
            data: newTask
        });

    } catch (error) {
        console.error("Error createTask:", error);

        res.status(500).json({
            message: "Terjadi kesalahan pada server"
        });
    }
};

export const updateTask=(req,res)=>{
    const id=Number(req.params.id);
    const taskIndex=tasks.findIndex(task=>task.id===id);

    if(taskIndex===-1){
        return res.status(404).json({
            message:"Task tidak ditemukan"
        });
    }

    if(title!==undefined){
        tasks[taskIndex].title=title
    }
    if(status!==undefined){
        tasks[taskIndex].status=status
    }
    res.json({
        message:"Task berhasil diperbarui",
        data:tasks[taskIndex]
    });
};

export const deleteTask=(req,res)=>{
    const id=Number(req.params.id);
    const taskIndex=tasks.findIndex(task=>task.id===id);

    if(taskIndex===-1){
        return res.status(404).json({
            message:"Task tidak ditemukan"
        });
    }

    const deletedTask=tasks.splice(taskIndex,1);

    res.json({
        message: "Task berhasil dihapus",
        data: deletedTask[0]
    });
}