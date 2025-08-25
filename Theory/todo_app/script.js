document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("todo-input");
    const addBtn = document.getElementById("add-btn");
    const todoList = document.getElementById("todo-list");

    function addTodo() {
        const task = input.value.trim();
        if (task === "") return;

        const li = document.createElement("li");
        li.textContent = task;

        // Toggle completed class on click
        li.addEventListener("click", () => {
            li.classList.toggle("completed");
        });

        // Create delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "delete-btn";
        delBtn.addEventListener("click", (e) => {
            e.stopPropagation(); // prevent li click
            todoList.removeChild(li);
        });
        li.appendChild(delBtn);

        todoList.appendChild(li);
        input.value = "";
        input.focus();
    }

    addBtn.addEventListener("click", addTodo);
    input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            addTodo();
        }
    });
});
