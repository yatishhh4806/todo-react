import React, {useState} from "react"
function ToDoList(){

    const [tasks, setTasks] = useState(["Eat Breakfast","Take a shower"])
    const [newTask, setNewTask] = useState("")

    function handleInputChange(event){
        setNewTask(event.target.value)
    }
    function addTask(){
        if(newTask.trim() !== ""){
            setTasks(tasks => ([...tasks, newTask]))
            setNewTask("")        
        }

    }
    function deleteTask(index){
        const updatedTasks = tasks.filter((_, index1) => index1 !== index)
        setTasks(updatedTasks)

    }
    function toMoveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]] 
            setTasks(updatedTasks)
        }
    }
    function toMoveTaskDown(index){
        if(index < tasks.length - 1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]] 
            setTasks(updatedTasks)
        }        

    }

    return(<>
        <div className="ToDoList">
            <h1>To-Do List</h1>
            <div>
                <input type="text" placeholder="Enter a Task..." value={newTask} onChange={handleInputChange}></input>
                <button className="addButton" onClick={addTask}>Add</button>
            </div>
            <ol>
                {tasks.map((task, index) => 
                <li key={index}>
                    <span className="text">{task}</span>
                    <button className="deleteButton" onClick={() => (deleteTask(index))}>Delete</button> 
                    <button className="moveButton" onClick={() => (toMoveTaskUp(index))}>👆🏻</button>
                    <button className="moveButton" onClick={() => (toMoveTaskDown(index))}>👇🏻</button>
                </li>)}
            </ol>
        </div>
    </>)
}
export default ToDoList