import { useEffect, useRef, useState } from "react"
import "./app.css"

export default function App(){
const [list,setlist]=useState([])
const[todotext,settodotext]=useState("")

useEffect(()=>{
const savedList=localStorage.getItem("todoList")
if(savedList){
  setlist(JSON.parse(savedList))
}
},[])


const  handletext=(event)=>{
settodotext(event.target.value)

}
const deletetask=(id)=>{
const filterList=list.filter(item=>item.id!==id)
setlist(filterList)
localStorage.setItem("todoList",JSON.stringify(filterList))

}
const addItem = () => {
  if (todotext.trim() === "") return;

  const newItem = { id: Date.now(), todo_text: todotext ,completed:false};
  const updatedList = [...list, newItem];

  setlist(updatedList); // Update state
  localStorage.setItem("todoList", JSON.stringify(updatedList)); // Store in localStorage

  settodotext(""); // Clear input
};
const togglecomplete=(id)=>{
const updatedList=list.filter(item=>item!==null).map((item)=>{
  return item.id===id ?{...item,completed:!item.completed}:item
})
setlist(updatedList)
localStorage.setItem("todoList",JSON.stringify(updatedList))
}

  return (
    <div className="container">
    <h1 className="newtext">todolist</h1>
    <div className="todo-input">
      <input type="text" className="todo-input-text"  placeholder="text your tasks  " value={todotext} onChange={handletext}/>
      <button onClick={addItem}disabled={todotext.trim()===""}>Add</button>
    </div>
    <div>
      <ul className="te">
        {list.filter(item=>item!==null).map((item)=>(
        <li key={item.id}> 
         <span style={{textDecoration:item.completed?"line-through":"none"}}>{item.todo_text} </span>
         <button className="complete-button"  onClick={()=>togglecomplete(item.id)}>{item.completed?"undo":"complete"} </button>
         <button className="delete-button" onClick={()=>deletetask(item.id)}>Delete</button>
        </li>
        ))}
      </ul>
    </div>


    </div>
  )
}