document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    addBtn.addEventListener("click", addTask);

    function addTask() {
        const taskText = input.value.trim();

        if (taskText === "") {
            alert("Introdu o sarcină validă!");
            alert("alerta de cod modificat");
            return;
        }

        const li = document.createElement("li");
        li.textContent = taskText;

        // Buton completare
        li.addEventListener("click", () => {
            li.classList.toggle("completed");
        });

        // Buton ștergere
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.style.backgroundColor = "red";
        deleteBtn.style.marginLeft = "10px";

        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            taskList.removeChild(li);
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        input.value = "";
    }    
});