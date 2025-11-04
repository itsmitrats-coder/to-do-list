const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMsg = document.getElementById("emptyMsg");
function addTask() 
{
  const text = taskInput.value.trim(); 
  if (text === "") return; 
  const li = document.createElement("li");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  const span = document.createElement("span");
  span.textContent = text;
  const delBtn = document.createElement("button");
  delBtn.textContent = "Del";
  delBtn.className = "del-btn";
  checkbox.onclick = function () 
  {
    if (checkbox.checked) 
    {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    } 
    else 
    {
      span.style.textDecoration = "none";
      span.style.color = "black";
    }
  };
  delBtn.onclick = function () 
  {
    li.remove();
    checkEmpty();
  };
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(delBtn);
  taskList.appendChild(li);
  taskInput.value = "";

  checkEmpty();
}
function checkEmpty() 
{
  if (taskList.children.length === 0) {
    emptyMsg.style.display = "block";
  } else {
    emptyMsg.style.display = "none";
  }
}
checkEmpty();
