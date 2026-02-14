inputbox = document.getElementById("taskInput")
addbtn = document.getElementById("addTaskBtn")
display = document.getElementById("taskList")


addbtn.addEventListener("click", function () {
    if (inputbox.value.length === 0)
        alert("enter a task!")
    else {
        let li = document.createElement("li")
        li.textContent = inputbox.value
        localStorage.setItem("task", inputbox.value)
        let del = document.createElement("button")
        del.textContent = "Delete"
        del.className = "deleteBtn"
        display.appendChild(li)
        li.appendChild(del)
        inputbox.value = ""
        del.addEventListener("click", function () {
            this.parentElement.remove()
        });

    }

})

