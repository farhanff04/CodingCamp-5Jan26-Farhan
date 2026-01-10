// Temporary Storage for Todo Items
let todos = [];

// Function to Add Todo Item
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (todoInput.value === '' || todoDate.value === '') {
        alert('Please fill in both the todo item and the date.');
    } else {
        const newTodo = {
            task: todoInput.value,
            date: todoDate.value
        };

        // Add the new todo to the todos array
        todos.push(newTodo);

        renderTodos();

        // Clear input fields
        todoInput.value = '';
        todoDate.value = '';
    }
}

/// Function to render todo items to the DOM
function renderTodos(todoItems = todos) {
    const todoList = document.getElementById('todo-list');

    // Clear existing list
    todoList.innerHTML = '';

    // Render each todo item
    todoItems.forEach((todo, _) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.task} <span class="text-sm text-gray-500">(${todo.date})</span></p>
            <hr />
        </li>`;
    });
}

// Function to Remove All Todo Items
function removeAllTodo() {
    todos = [];

    // Re-Render the empty list
    renderTodos();
}

// Function to Filter Todo Items
function filterTodo() {
    const type = document.getElementById('filter-type').value;
    const q = document.getElementById('filter-text').value.trim().toLowerCase();
    const now = new Date();
    const filtered = todos.filter(t => {
        // text filter
        if (q && !t.task.toLowerCase().includes(q)) return false;

        if (!t.date) {
            // if no date, include only for 'all'
            return type === 'all' || type === 'upcoming';
        }

        const td = new Date(t.date);
        // normalize dates (ignore time)
        const nd = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const dtd = new Date(td.getFullYear(), td.getMonth(), td.getDate());

        if (type === 'all') return true;
        if (type === 'today') return dtd.getTime() === nd.getTime();
        if (type === 'overdue') return dtd.getTime() < nd.getTime();
        if (type === 'upcoming') return dtd.getTime() > nd.getTime();
        return true;
    });

    renderTodos(filtered);
}
