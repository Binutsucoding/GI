import { useContext } from "react";
import { TodoItemContext } from "../Store/TodoItemContext";

function ItemList({ todoid, todoName, todoDate }) {
  const { deleteItem } = useContext(TodoItemContext);
  return (
    <div className="Items_container">
      <div className="row us-row">
        <div className="col-6">{todoName}</div>
        <div className="col-4">{todoDate}</div>
        <div className="col-2">
          <button className="btn btn-danger" onClick={() => deleteItem(todoid)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
export default ItemList;
