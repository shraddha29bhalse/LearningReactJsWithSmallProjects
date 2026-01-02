import ToDoList from "./ToDoList";
import ToDoInput from "./ToDoInput";
import "./ToDoApp.css";

function ToDoApp() {
  return <center class="to-do-container">
    <div class="row to-do-app">
      <h1>Todo App</h1>
      <ToDoInput></ToDoInput>
      <ToDoList></ToDoList>
    </div>
  </center>
}

export default ToDoApp;