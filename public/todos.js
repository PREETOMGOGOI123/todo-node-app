console.log("JS file loaded");

async function loadTodos() {
    try {
        const response = await fetch("/todos");
        const todos = await response.json();

        const list = document.getElementById("todo_list");
        list.innerHTML = ""; // Clear existing items

        todos.forEach(todo => {
            const li = document.createElement("li");
            li.textContent = todo.text;
            list.appendChild(li);
        });

    } catch (error) {
        console.error("Error loading todos:", error);
    }
}

loadTodos();