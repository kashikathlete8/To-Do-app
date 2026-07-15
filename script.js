document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");
  const addTaskBtn = document.querySelector("#add_tsk_btn");
  const taskList = document.getElementById("task-list");
  const emptyImage = document.querySelector(".empty-image");
  const todocontainer=document.querySelector('.todo-container')
  const progressBar=document.querySelector("#progress")
  const progressNumbers=document.getElementById('numbers')



  const toggleEmptyState = () => {
    emptyImage.style.display =
      taskList.children.length === 0 ? "block" : "none";
      todocontainer.style.width= taskList.children.length>0?'100%' : '50%';
  };




    const updateProgress=(checkCompletion=true)=>{
        const totalTasks=taskList.children.length;
        const completedTasks=taskList.querySelectorAll('.checkbox:checked').length;

        progressBar.style.width=totalTasks?`${(completedTasks/totalTasks)*100}%`:`0%`;
        progressNumbers.textContent=`${completedTasks}/${totalTasks}`;
    };


    const saveTaskToLocalStorage=()=>{
        const tasks=Array.from(taskList.querySelectorAll('li')).map(li=>({
            text:li.querySelector('span').textContent,
            completed:li.querySelector('.checkbox').checked
        }));
        localStorage.setItem('tasks',JSON.stringify(tasks));

    }

    const loadTasksFromLocalStorage=()=>{
        const savedTasks=JSON.parse(localStorage.getItem('tasks'))||[];
        savedTasks.forEach(({text,completed})=>addTask(text,completed,false))
        toggleEmptyState();
        updateProgress();
    }



  const addTask = (text,completed=false) => {
    const taskText =text|| taskInput.value.trim();
    if (!taskText) {
      return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <input type="checkbox" class="checkbox" ${completed?'checked':''}>
        <span>${taskText} </span>
        <div class="task-buttons">
        <button class="edit-btn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pencil" viewBox="0 0 16 16">
  <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
</svg></button>
        <button class="delete-btn"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
</svg></button>
        </div>
        `;
        const checkbox=li.querySelector('.checkbox')
        const editbtn=li.querySelector('.edit-btn');
        


        if(completed){
            li.classList.add('completed');
            editbtn.disabled=true;
            editbtn.style.opacity='0.5';
            editbtn.style.pointerEvents='none';
        }


        checkbox.addEventListener('change',()=>{
            const isChecked=checkbox.checked;
            li.classList.toggle('completed',isChecked);
            editbtn.disabled=isChecked;
            editbtn.style.opacity=isChecked? '0.5':'1';
            editbtn.style.pointerEvents=isChecked?'none':'auto';
            updateProgress();
            saveTaskToLocalStorage();
        })



        //edit button
        
        editbtn.addEventListener('click',()=>{
            if(!checkbox.checked){
                taskInput.value=li.querySelector('span').textContent;
                li.remove();
                toggleEmptyState();
                updateProgress(false);
                saveTaskToLocalStorage();
            }
        })



        //delete button function
        li.querySelector('.delete-btn').addEventListener('click',()=>{
            li.remove();
            toggleEmptyState();
            updateProgress();
            saveTaskToLocalStorage();
        })

    taskList.appendChild(li);
    taskInput.value = "";
    toggleEmptyState();
    updateProgress();
    saveTaskToLocalStorage();
  };

  addTaskBtn.addEventListener("click",()=> addTask());
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
      addTask();
    }
  });
  loadTasksFromLocalStorage()
});
