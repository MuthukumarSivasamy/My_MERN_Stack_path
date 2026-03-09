

const input = document.getElementById("input");
const ul = document.getElementById("myList");
const addTask = document.getElementById("addtask");
const completedTask = document.getElementById("completedTask");


const tasks = {
    pending:[],
    completed:[]
};

addTask.addEventListener("click", function (){
    if(input.value.trim() !== ""){
        const Li = document.createElement("li");

        const checkBox = document.createElement("input");
        checkBox.type = "checkbox";

        const delBtn = document.createElement("box-icon");

        delBtn.setAttribute("type", "solid");
        delBtn.setAttribute("name", "x-circle");
        delBtn.style.cursor = "pointer";
        delBtn.style.marginLeft = "250px";

        delBtn.addEventListener("click", function(){
            Li.remove();
        })

        const text = document.createTextNode("  "+input.value);

        Li.appendChild(checkBox);
        Li.appendChild(text);
        Li.appendChild(delBtn);

        ul.appendChild(Li);

        Li.style.margin = "10px";
        Li.style.fontSize = "x-large";

        input.value = "";
        saveData();

        checkBox.addEventListener("change", function (){
            if(this.checked){
                completedTask.appendChild(Li);
                saveData();
            } else {
                ul.appendChild(Li);
                saveData();
            }
        })
    }   
})

function saveData (){
    localStorage.setItem("pendingData", ul.innerHTML);
    localStorage.setItem("completedData", completedTask.innerHTML);
}

function showData (){
    ul.innerHTML = localStorage.getItem("pendingData");
    completedTask.innerHTML = localStorage.getItem("completedData");
}

showData ();
