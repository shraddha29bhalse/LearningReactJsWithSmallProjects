function ToDoList() {
  let taskArray = [
    {
      task: 'Buy Milk',
      date: '02/01/2025'
    },
    {
      task: 'Study',
      date: '03/01/2025'
    }
  ]
  return <div class="container text-center">
    <div class="row to-do-row">
      <div class="col-4">
        {taskArray[0]?.task}
      </div>
      <div class="col-4">
        {taskArray[0]?.date}
      </div>
      <div class="col-2">
        <button type="button" class="btn btn-danger my-btn">Delete</button>
      </div>
    </div>

     <div class="row to-do-row">
      <div class="col-4">
        {taskArray[1]?.task}
      </div>
      <div class="col-4">
        {taskArray[1]?.date}
      </div>
      <div class="col-2">
        <button type="button" class="btn btn-danger my-btn">Delete</button>
      </div>
    </div>
  </div>

}

export default ToDoList;