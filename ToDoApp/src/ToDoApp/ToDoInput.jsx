function ToDoInput() {
  return <div class="container text-center ">
    <div class="row to-do-row">
      <div class="col-4">
        <input class="form-control" type="text" placeholder="Enter Task To Do" aria-label="Todo Example"></input>
      </div>
      <div class="col-4">
        <input class="form-control" type="Date"></input>
      </div>
      <div class="col-2">
        <button type="button" class="btn btn-success my-btn">Add</button>
      </div>
    </div>
  </div>
}

export default ToDoInput;