// ==========================================
// DOM ELEMENTS
// ==========================================

const taskInput = document.getElementById("taskInput");
const dueDate = document.getElementById("dueDate");
const priority = document.getElementById("priority");
const addTaskBtn = document.getElementById("addTask");

const searchInput = document.getElementById("searchInput");
const taskList = document.getElementById("taskList");

const filters = document.querySelectorAll(".filter");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const progressText = document.getElementById("progressText");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

const toast = document.getElementById("toast");

// ==========================================
// VARIABLES
// ==========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// ==========================================
// SAVE TASKS
// ==========================================

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

// ==========================================
// TOAST
// ==========================================

function showToast(message){

    toast.innerHTML = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

// ==========================================
// DASHBOARD
// ==========================================

function updateDashboard(){

    const total = tasks.length;

    const completed = tasks.filter(task=>task.completed).length;

    const pending = total-completed;

    const percentage = total===0 ? 0 :

    Math.round((completed/total)*100);

    totalTasks.innerHTML = total;

    completedTasks.innerHTML = completed;

    pendingTasks.innerHTML = pending;

    progressText.innerHTML = percentage + "%";

    progressPercent.innerHTML = percentage + "%";

    progressFill.style.width = percentage + "%";

}

// ==========================================
// RENDER TASKS
// ==========================================

function renderTasks(){

    taskList.innerHTML = "";

    let filtered = [...tasks];

    if(currentFilter==="completed"){

        filtered = filtered.filter(task=>task.completed);

    }

    if(currentFilter==="pending"){

        filtered = filtered.filter(task=>!task.completed);

    }

    const keyword = searchInput.value.toLowerCase();

    filtered = filtered.filter(task=>{

        return task.name.toLowerCase().includes(keyword);

    });

    if(filtered.length===0){

        taskList.innerHTML = `

        <div style="padding:60px;text-align:center;color:#94a3b8;">

        <h2>No Tasks Found</h2>

        </div>

        `;

        updateDashboard();

        return;

    }

    filtered.forEach(task=>{

        let badge = "low";

        if(task.priority==="High") badge="high";

        if(task.priority==="Medium") badge="medium";

        if(task.priority==="Low") badge="low";

        taskList.innerHTML += `

        <div class="task-card">

            <div class="task-info">

                <h3 class="${task.completed ? "completed" : ""}">

                    ${task.name}

                </h3>

                <p>

                    📅 ${task.date}

                    &nbsp;&nbsp;

                    <span class="${badge}">

                        ${task.priority}

                    </span>

                </p>

            </div>

            <div class="actions">

                <button

                class="complete-btn"

                onclick="toggleTask(${task.id})">

                <i class="fa-solid fa-check"></i>

                </button>

                <button

                class="edit-btn"

                onclick="editTask(${task.id})">

                <i class="fa-solid fa-pen"></i>

                </button>

                <button

                class="delete-btn"

                onclick="deleteTask(${task.id})">

                <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        </div>

        `;

    });

    updateDashboard();

}




// ==========================================
// ADD TASK
// ==========================================

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        addTask();

    }

});

function addTask(){

    const name = taskInput.value.trim();
    const date = dueDate.value || "No Due Date";
    const level = priority.value;

    if(name === ""){

        showToast("⚠ Please Enter Task");

        return;

    }

    tasks.push({

        id:Date.now(),

        name:name,

        date:date,

        priority:level,

        completed:false

    });

    saveTasks();

    renderTasks();

    taskInput.value="";

    dueDate.value="";

    priority.value="Medium";

    showToast("✅ Task Added Successfully");

}

// ==========================================
// COMPLETE TASK
// ==========================================

function toggleTask(id){

    tasks = tasks.map(task=>{

        if(task.id===id){

            task.completed=!task.completed;

        }

        return task;

    });

    saveTasks();

    renderTasks();

}

// ==========================================
// DELETE TASK
// ==========================================

function deleteTask(id){

    if(confirm("Delete this task?")){

        tasks = tasks.filter(task=>task.id!==id);

        saveTasks();

        renderTasks();

        showToast("🗑 Task Deleted");

    }

}

// ==========================================
// EDIT TASK
// ==========================================

function editTask(id){

    const task = tasks.find(task=>task.id===id);

    const newTask = prompt("Edit Task",task.name);

    if(newTask===null) return;

    if(newTask.trim()===""){

        showToast("⚠ Task cannot be empty");

        return;

    }

    task.name=newTask.trim();

    saveTasks();

    renderTasks();

    showToast("✏ Task Updated");

}

// ==========================================
// SEARCH
// ==========================================

searchInput.addEventListener("keyup",()=>{

    renderTasks();

});

// ==========================================
// FILTER
// ==========================================

filters.forEach(btn=>{

    btn.addEventListener("click",()=>{

        filters.forEach(button=>{

            button.classList.remove("active");

        });

        btn.classList.add("active");

        currentFilter=btn.dataset.filter;

        renderTasks();

    });

});

// ==========================================
// LIVE DATE
// ==========================================

const todayDate=document.getElementById("todayDate");

const options={

    weekday:"long",

    day:"numeric",

    month:"long",

    year:"numeric"

};

todayDate.innerHTML=new Date().toLocaleDateString("en-US",options);

// ==========================================
// DARK MODE
// ==========================================

const themeBtn=document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

});

// ==========================================
// FIRST LOAD
// ==========================================

renderTasks();