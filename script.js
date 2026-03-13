// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  // Complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.onclick = () => {
    li.classList.toggle("completed");
    saveTasks();
  };

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.onclick = () => {
    li.remove();
    saveTasks();
  };

  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);

  input.value = "";
  saveTasks();
}

// Edit button
const editBtn = document.createElement("button");
editBtn.textContent = "✏️";
editBtn.onclick = () => {
  const newText = prompt("Edit your task:", li.firstChild.textContent);
  if (newText && newText.trim() !== "") {
    li.firstChild.textContent = newText.trim();
  }
};
li.appendChild(editBtn);

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.onclick = () => {
      li.classList.toggle("completed");
      saveTasks();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.onclick = () => {
      li.remove();
      saveTasks();
    };

    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);
  });
}
 
async function addTask(){
  const input = document.getElementById("taskInput")
  const task = input.value

  await fetch("http://localhost:5000/tasks",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({task})
  })

  loadTasks()
}

async function loadTasks(){

 const res = await fetch("http://localhost:5000/tasks")
 const tasks = await res.json()

 const list = document.getElementById("taskList")
 list.innerHTML=""

 tasks.forEach((t,i)=>{
   list.innerHTML += `
   <li>
   ${t.text}
   <button onclick="deleteTask(${i})">Delete</button>
   </li>
   `
 })

}

async function deleteTask(i){

 await fetch(`http://localhost:5000/tasks/${i}`,{
   method:"DELETE"
 })

 loadTasks()

}

tasks.forEach((task,index)=>{
  list.innerHTML += `
  <li>
    <span onclick="toggleComplete(${index})">
      ${task.text}
    </span>
    <button onclick="deleteTask(${index})">Delete</button>
  </li>
  `
})

async function addTask(){
  const input = document.getElementById("taskInput")

  if(input.value.trim()===""){
    alert("Please enter a task")
    return
  }

  await fetch("http://localhost:5000/tasks",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({task:input.value})
  })

  input.value=""
  loadTasks()
}

loadTasks()

async function addTask(){

const input = document.getElementById("taskInput")

await fetch("http://localhost:5000/tasks",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
task:input.value
})
})

alert("Task Saved!")

window.location.href="tasks.html"
}