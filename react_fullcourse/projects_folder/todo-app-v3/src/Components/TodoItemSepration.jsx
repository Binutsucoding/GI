import { useContext } from "react";
import ItemList from "./ItemList";
import { TodoItemContext } from "../Store/TodoItemContext";

let TodoItemSepration = () => {
  const { todoItemsArr } = useContext(TodoItemContext);

  return (
    <div>
      {todoItemsArr.map((item) => (
        <ItemList
          key={item.id}
          todoid={item.id}
          todoName={item.name}
          todoDate={item.dueDate}
        />
      ))}
    </div>
  );
};
export default TodoItemSepration;
