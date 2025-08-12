import { useState } from "react";

function AddTodo({ onNewItems }) {
  const [addName, setAddName] = useState("");
  const [addNewDate, setAddNewDate] = useState("");

  let handleNameChange = (event) => {
    setAddName(event.target.value);
  };
  let handleDateChange = (event) => {
    setAddNewDate(event.target.value);
  };

  let handlebuttonclicked = () => {
    onNewItems(addName, addNewDate);
    setAddName("");
    setAddNewDate("");
  };
  return (
    <div class="container">
      <div class="row us-row">
        <div class="col-6">
          <input
            type="text"
            placeholder="Enter todo here..."
            value={addName}
            onChange={handleNameChange}
          />
        </div>
        <div class="col-4">
          <input type="date" value={addNewDate} onChange={handleDateChange} />
        </div>
        <div class="col-1">
          <button
            type="button"
            class="btn btn-success us-button"
            onClick={handlebuttonclicked}
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddTodo;
