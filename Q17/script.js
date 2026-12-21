        const taskInput = document.getElementById("taskInput");
        const addBtn = document.getElementById("addBtn");
        const taskList = document.getElementById("taskList");
        const taskCount = document.getElementById("taskCount");

        let tasks = [];
        addBtn.addEventListener("click", function(){
            //(b) read and validate
            const text = taskInput.value.trim();
            if (text === "") {
                alert("Enter a task");
                return;
            }

            //(c) store and display
            tasks.push(text);
            const li = document.createElement('li');
            li.textContent = text;
            taskList.appendChild(li);
            taskInput.value = "";

            //(d) count and toggle
            count.textContent = "Total tasks: " + tasks. length;
            li.addEventListener("click", function() {
                li.classList.toggle('done');
            });
        });
