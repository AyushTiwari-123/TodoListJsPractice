const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const deletBtn = document.getElementById("deleteBtn")
const updateBtn = document.getElementById("updateBtn")
const taskList = document.getElementById("taskList")

const addTodo = ()=>{

    let todo = input.value
    // console.log(todo)
    arr.push(todo)
    console.log(arr)
    // taskList.innerHTML+= `<li>${todo}</li>`;
    const list = document.createElement("li")
    list.textContent+= todo 
    let del = deletBtn.cloneNode(true);
    let up = updateBtn.cloneNode(true);
    list.append(del);
    list.append(up);
    taskList.append(list);

}
taskList.addEventListener("click",(e)=>{
    // console.log(e.target.parentElement)
        if(e.target.id == "deleteBtn"){
            const li = e.target.parentElement
            li.remove();
        }
        if(e.target.id == "updateBtn"){
            const li = e.target.parentElement;
            const text = prompt("Update your taks :");
            if(text){
                li.childNodes[0].nodeValue = text;
                console.log(li.childNodes[0].nodeValue)
            }
        }
    })
addBtn.addEventListener("click",addTodo);
