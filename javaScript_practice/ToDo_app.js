

const input = document.getElementById("input");
const pendingTask = document.getElementById("myList");
const addTask = document.getElementById("addtask");
const completedTask = document.getElementById("completedTask");



addTask.addEventListener("click", function (){
    if(input.value.trim() !== ""){
        const list = document.createElement("li");
        list.style.margin = "10px";
        list.style.fontSize = "x-large";

        const checkBox = document.createElement("input");
        checkBox.type = "checkbox";
        checkBox.className = "task-checkbox";

        const delBtn = document.createElement("box-icon");
        delBtn.setAttribute("type", "solid");
        delBtn.setAttribute("name", "x-circle");
        delBtn.style.cursor = "pointer";
        delBtn.style.marginLeft = "250px";
        checkBox.className = "task-delete"

        // delBtn.addEventListener("click", function(){
        //     Li.remove();
        // })

        const text = document.createTextNode("  "+input.value);

        list.appendChild(checkBox);
        list.appendChild(text);
        list.appendChild(delBtn);

        pendingTask.appendChild(list);

        

        input.value = "";
        saveData();

        // checkBox.addEventListener("change", function (){
        //     if(this.checked){
        //         completedTask.appendChild(Li);
        //         saveData();
        //     } else {
        //         ul.appendChild(Li);
        //         saveData();
        //     }
        // })
    }   
})

input.addEventListener("keydown", function(event) {
    if(event.key === "Enter"){
        event.preventDefault();
        addTask.click();
    }
});

function interactionPart(event){
    const target = event.target;
    const parentLi = target.closest("li");

    if (!parentLi) return;

    if (target.tagName.toLowerCase() === "box-icon" || target.classList.contains("task-delete")){
        parentLi.remove();
        saveData();
    }

    if (target.type === "checkbox"){
        if(target.checked){
            target.setAttribute("checked", "checked");
            completedTask.appendChild(parentLi);
        } else {
            target.removeAttribute("checked");
            pendingTask.appendChild(parentLi);
        }
        saveData();
    }        
}


pendingTask.addEventListener("click", interactionPart);
pendingTask.addEventListener("change", interactionPart);
completedTask.addEventListener("click", interactionPart);
completedTask.addEventListener("change", interactionPart);


function saveData (){
    localStorage.setItem("pendingData", pendingTask.innerHTML);
    localStorage.setItem("completedData", completedTask.innerHTML);
}

function showData (){
    pendingTask.innerHTML = localStorage.getItem("pendingData");
    completedTask.innerHTML = localStorage.getItem("completedData");
}

showData ();
