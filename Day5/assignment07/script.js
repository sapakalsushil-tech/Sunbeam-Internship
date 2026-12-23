let total = 0;
let completed = 0;

// Add Task Function
function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    // Prevent empty task
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create left section
    let left = document.createElement("div");
    left.className = "task-left";

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.innerText = task;
    span.className = "task-text";

    // Checkbox event
    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {
            span.classList.add("done");
        }
        else {
            span.classList.remove("done");
        }

        updateCount();

    });

    // Create delete button
    let deleteBtn = document.createElement("button");

    deleteBtn.innerHTML = "🗑";
    deleteBtn.className = "delete-btn";

    // Delete task
    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCount();

    });

    // Add elements
    left.appendChild(checkbox);
    left.appendChild(span);

    li.appendChild(left);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateCount();
}

// Update Task Count
function updateCount() {

    let tasks = document.querySelectorAll("#taskList li");

    total = tasks.length;

    completed = document.querySelectorAll(
        "#taskList input[type='checkbox']:checked"
    ).length;

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;

}