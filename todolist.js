const TextBox = document.getElementById("TextBox");
const addbtn = document.getElementById("addbtn");
const taskList = document.getElementById("tasklist");

addbtn.addEventListener("click" , ()=> {
    const taskText = TextBox.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    const deletebtn = document.createElement("button");
    deletebtn.textContent = "Delete";

    deletebtn.addEventListener("click" , ()=>{
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deletebtn);

    taskList.appendChild(li);

    TextBox.value = "";
})