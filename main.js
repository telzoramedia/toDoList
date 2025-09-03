document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.getElementById("add-btn");
    const todoInput = document.getElementById("todo-input");
    const todoList = document.getElementById("todo-list");
  
    // Add task
    addBtn.addEventListener("click", () => {
      const taskText = todoInput.value.trim();
      if (taskText === "") return;
  
      const li = document.createElement("li");
      li.className = "todo-item";
  
      li.innerHTML = `
        <div class="todo-left">
          <input type="checkbox" class="checkbox">
          <span class="todo-text">${taskText}</span>
        </div>
        <div class="todo-actions">
          <button class="edit-btn">Edit</button>
          <button class="delete-btn">Delete</button>
        </div>
      `;
  
      todoList.appendChild(li);
      todoInput.value = "";
  
      // Mark as done
      const checkbox = li.querySelector(".checkbox");
      const text = li.querySelector(".todo-text");
      checkbox.addEventListener("change", () => {
        text.classList.toggle("done", checkbox.checked);
      });
  
      // Delete task
      const deleteBtn = li.querySelector(".delete-btn");
      deleteBtn.addEventListener("click", () => {
        li.remove();
      });
  
      // Edit task
      const editBtn = li.querySelector(".edit-btn");
      editBtn.addEventListener("click", () => {
        const newTask = prompt("Edit your task:", text.textContent);
        if (newTask !== null && newTask.trim() !== "") {
          text.textContent = newTask.trim();
        }
      });
    });
  });
  