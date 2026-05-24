// =========================
// LẤY DOM
// =========================

const openFormBtn =
    document.getElementById("openFormBtn");

const closePopupBtn =
    document.getElementById("closePopupBtn");

const taskPopup =
    document.getElementById("taskPopup");

const taskForm =
    document.getElementById("taskForm");

const taskList =
    document.getElementById("taskList");

const title =
    document.getElementById("title");

const description =
    document.getElementById("description");

const deadline =
    document.getElementById("deadline");

const priority =
    document.getElementById("priority");

const totalTasks =
    document.getElementById("totalTasks");

const completedTasks =
    document.getElementById("completedTasks");

const pendingTasks =
    document.getElementById("pendingTasks");

const message =
    document.getElementById("message");



// =========================
// DATA
// =========================

let tasks = [];

let editId = null;



// =========================
// LOCAL STORAGE
// =========================

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function loadTasks(){

    const data =
        localStorage.getItem("tasks");

    if(data){

        tasks = JSON.parse(data);

    }

}



// =========================
// RENDER
// =========================

function renderTasks(){

    taskList.innerHTML = "";

    if(tasks.length === 0){

        taskList.innerHTML =
            "<p>Chưa có công việc</p>";

        return;
    }

    tasks.forEach(task => {

        const taskItem =
            document.createElement("div");

        taskItem.className = "task-card";

        if(task.completed){

            taskItem.classList.add("completed");

        }

        taskItem.innerHTML = `

            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p>
                Deadline:
                ${task.deadline}
            </p>

            <p>
                Ưu tiên:
                ${task.priority}
            </p>

            <label>

                <input
                    type="checkbox"
                    class="toggle-status"
                    data-id="${task.id}"
                    ${task.completed ? "checked" : ""}
                >

                Hoàn thành

            </label>

            <br>

            <button
                class="edit-btn"
                data-id="${task.id}"
            >
                Sửa
            </button>

            <button
                class="delete-btn"
                data-id="${task.id}"
            >
                Xóa
            </button>

        `;

        taskList.appendChild(taskItem);

    });

}



// =========================
// THỐNG KÊ
// =========================

function updateTaskSummary(){

    const total =
        tasks.length;

    const completed =
        tasks.filter(task =>
            task.completed
        ).length;

    const pending =
        total - completed;

    totalTasks.innerText = total;

    completedTasks.innerText = completed;

    pendingTasks.innerText = pending;

}



// =========================
// MESSAGE
// =========================

function showMessage(text){

    message.innerText = text;

    setTimeout(() => {

        message.innerText = "";

    },2000);

}



// =========================
// MỞ POPUP
// =========================

openFormBtn.addEventListener(
    "click",
    function(){

        taskPopup.classList.remove("hidden");

    }
);



// =========================
// ĐÓNG POPUP
// =========================

closePopupBtn.addEventListener(
    "click",
    function(){

        taskPopup.classList.add("hidden");

        taskForm.reset();

        editId = null;

    }
);



// =========================
// THÊM / SỬA
// =========================

taskForm.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        // ===== SỬA =====

        if(editId){

            const task =
                tasks.find(
                    task => task.id === editId
                );

            task.title =
                title.value;

            task.description =
                description.value;

            task.deadline =
                deadline.value;

            task.priority =
                priority.value;

            showMessage(
                "Cập nhật thành công"
            );

            editId = null;

        }

        // ===== THÊM =====

        else{

            const newTask = {

                id: Date.now(),

                title: title.value,

                description:
                    description.value,

                deadline:
                    deadline.value,

                priority:
                    priority.value,

                completed: false

            };

            tasks.push(newTask);

            showMessage(
                "Thêm công việc thành công"
            );

        }

        saveTasks();

        renderTasks();

        updateTaskSummary();

        taskPopup.classList.add("hidden");

        taskForm.reset();

    }
);



// =========================
// EVENT DELEGATION
// =========================

taskList.addEventListener(
    "click",
    function(e){

        // ===== XÓA =====

        if(
            e.target.classList.contains(
                "delete-btn"
            )
        ){

            const id =
                Number(
                    e.target.dataset.id
                );

            const confirmDelete =
                confirm(
                    "Bạn có chắc muốn xóa?"
                );

            if(confirmDelete){

                tasks = tasks.filter(
                    task => task.id !== id
                );

                saveTasks();

                renderTasks();

                updateTaskSummary();

                showMessage(
                    "Xóa thành công"
                );

            }

        }



        // ===== SỬA =====

        if(
            e.target.classList.contains(
                "edit-btn"
            )
        ){

            const id =
                Number(
                    e.target.dataset.id
                );

            const task =
                tasks.find(
                    task => task.id === id
                );

            editId = id;

            title.value =
                task.title;

            description.value =
                task.description;

            deadline.value =
                task.deadline;

            priority.value =
                task.priority;

            taskPopup.classList.remove(
                "hidden"
            );

        }

    }
);



// =========================
// ĐỔI TRẠNG THÁI
// =========================

taskList.addEventListener(
    "change",
    function(e){

        if(
            e.target.classList.contains(
                "toggle-status"
            )
        ){

            const id =
                Number(
                    e.target.dataset.id
                );

            const task =
                tasks.find(
                    task => task.id === id
                );

            task.completed =
                e.target.checked;

            saveTasks();

            renderTasks();

            updateTaskSummary();

        }

    }
);



// =========================
// LOAD KHI MỞ WEB
// =========================

loadTasks();

renderTasks();

updateTaskSummary();