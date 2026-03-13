const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

let tasks = []

// get tasks
app.get("/tasks", (req,res)=>{
  res.json(tasks)
})

// add task
app.post("/tasks",(req,res)=>{
  const task = req.body.task
  tasks.push({text:task,completed:false})
  res.json(tasks)
})

// delete task
app.delete("/tasks/:index",(req,res)=>{
  const index = req.params.index
  tasks.splice(index,1)
  res.json(tasks)
})

app.listen(5000,()=>{
  console.log("Server running on port 5000")
})