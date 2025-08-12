import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import "./App.css";
import TodoItems from "./components/TodoItems";
import TodoItemList from "./components/TodoItemList";
import { useState } from "react";
import WelcomeMessage from "./components/WelcomeMessage";

function App(params) {
  const [todoItems, setTodoItems] = useState([]);

  const handleNewItem = (name, dueDate) => {
    // console.log(`new items added ${name} ${dueDate}`);
    setTodoItems([...todoItems, { name: name, dueDate: dueDate }]);
  };

  const handleDeleteItems = (totdoName) => {
    setTodoItems(todoItems.filter((items) => items.name !== totdoName));
  };
  return (
    <center className="todo_container">
      <AppName />
      <AddTodo onNewItems={handleNewItem} />
      {TodoItems.length === 0 && <WelcomeMessage />}
      <TodoItemList todoitem={todoItems} ondeleteClick={handleDeleteItems} />
    </center>
  );
}
export default App;
