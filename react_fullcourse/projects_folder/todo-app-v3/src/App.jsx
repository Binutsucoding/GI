/* The useReducer method is using dispatch() and create pure function outside the
 main function and that pure function takes action and on that 
 action we can get the dispatched values and we can write condition 
 according to that and return the updated value in the currValue state*/

import { useReducer, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import TodoInputFile from "./Components/TodoInputFile";
import Heading from "./Components/Heading";
import TodoItemSepration from "./Components/TodoItemSepration";
import WelcomeMessage from "./Components/WelcomeMessage";
import TodoItemsContextProvider, {
  TodoItemContext,
} from "./Store/TodoItemContext";

function App() {
  //const [todoItemsArr, setTodoItemsArr] = useState([]);

  /*This is using useState Hook but with currValue so there can be possibility of
    not geting uptodate value while multiple states are updating at time.*/

  /*  const handleNewItem = (todoName, todoDate) => {
    const newItem = { id: Date.now(), name: todoName, dueDate: todoDate };
    console.log(newItem);
    setTodoItemsArr([...todoItemsArr, newItem]);
  }; */

  // This is Using normal useState Hook method with currValue so that we get upto date value.
  /*  const addNewItem = (todoName, todoDate) => {
    setTodoItemsArr((currValue) => [
      ...currValue,
      { id: Date.now(), name: todoName, dueDate: todoDate },
    ]);
  }; */

  //This normal using useState Hook method to delete Items which is best for simple state.
  /*  const deleteItem = (todoid) => {
    setTodoItemsArr(todoItemsArr.filter((items) => items.id != todoid));
  }; */

  return (
    <TodoItemsContextProvider>
      <center>
        <Heading />
        <TodoInputFile />
        <WelcomeMessage />
        <TodoItemSepration />
      </center>
    </TodoItemsContextProvider>
  );
}

export default App;
