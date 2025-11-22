let addBtn = document.querySelector(".addTask");
let input = document.querySelector(".inp");
let box = document.querySelector(".tasks");

const STORAGE_KEY = "tasks";

// Load tasks from localStorage
function loadTasks() {
    let raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

// Save tasks to localStorage
function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function renderTask() {
    box.innerHTML = "";
    const tasks = loadTasks();

    tasks.forEach((task, idx) => {
        const taskContainer = document.createElement("div");
        const taskEl = document.createElement("li");
        const doneCut = document.createElement("div");
        const done = document.createElement("button");
        const cut = document.createElement("button");

        taskEl.innerText = task.text;
        if (task.completed) {
            taskEl.classList.add("completed");
        }

        done.innerText = "✔";
        cut.innerText = "✖";

        done.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks(tasks);
            renderTask();
        });

        cut.addEventListener("click", () => {
            const updated = tasks.filter((_, i) => i !== idx);
            saveTasks(updated);
            renderTask();
        });

        doneCut.append(done, cut);
        taskContainer.appendChild(taskEl);
        taskContainer.appendChild(doneCut);
        box.append(taskContainer);
    });
}

function addTask() {
    const text = input.value.trim();
    if (!text) return;
    const tasks = loadTasks();
    tasks.push({ text: text.toUpperCase(), completed: false });
    saveTasks(tasks);
    input.value = "";
    input.focus();
    renderTask();
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", e => { if (e.key === "Enter") addTask(); });

renderTask();
input.focus();
























// let addBtn = document.querySelector(".addTask");
// let box = document.querySelector(".tasks");
// let input = document.querySelector(".inp");
// input.focus();

// addBtn.addEventListener("click", () => {
//     if (input.value.trim() === "") return;
//     let taskContainer = document.createElement("span");
//     let task = document.createElement("li");
//     let doneCut = document.createElement("div");
//     let done = document.createElement("button");
//     let cut = document.createElement("button");
//     task.innerText = input.value.toUpperCase().trim();
//     task.classList.add("taskSpan")

//     done.innerText = "✅";
//     cut.innerText = "❌";
//     doneCut.append(done, cut);
//     taskContainer.appendChild(task);
//     taskContainer.appendChild(doneCut);
//     //local storage
//     let data = localStorage.setItem("key", (taskContainer.toString));
//     console.log(localStorage.getItem(parseFloat(data)))

//     input.value = "";
//     input.focus();
//     //cut event
//     cut.addEventListener("click", () => {
//         taskContainer.remove();
//     });
//     //done event
//     done.addEventListener("click", () => {
//         task.classList.toggle("completed");
//     });

// });

// input.addEventListener("keypress", (event) => {
//     if (event.key === "Enter") {
//         addBtn.click();
//     }
// })