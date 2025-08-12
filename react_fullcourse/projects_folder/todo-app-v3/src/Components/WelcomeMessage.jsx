import { useContext } from "react";
import { TodoItemContext } from "../Store/TodoItemContext";

function WelcomeMessage() {
  const { todoItemsArr } = useContext(TodoItemContext);
  return todoItemsArr.length == 0 && <p>welcome to todo page</p>;
}
export default WelcomeMessage;
