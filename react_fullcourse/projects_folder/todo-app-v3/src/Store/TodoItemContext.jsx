import { createContext, useReducer } from "react";

export const TodoItemContext = createContext({
  todoItemsArr: [],
  addNewItem: () => {},
  deleteItem: () => {},
});

const todoItemReducer = (currValue, action) => {
  if (action.type === "NEW_ITEM") {
    return [
      ...currValue,
      {
        id: action.payload.id,
        name: action.payload.name,
        dueDate: action.payload.dueDate,
      },
    ];
  } else if (action.type === "DELETE_ITEM") {
    return currValue.filter((item) => item.id !== action.payload.id);
  }
  return currValue;
};

const TodoItemsContextProvider = ({ children }) => {
  const [todoItemsArr, dispatchTodoItems] = useReducer(todoItemReducer, []);

  // This is using UseReducer Hook Method.
  const addNewItem = (todoName, todoDate) => {
    const newItemAction = {
      type: "NEW_ITEM",
      payload: { id: Date.now(), name: todoName, dueDate: todoDate },
    };
    dispatchTodoItems(newItemAction);
  };

  //This is using useReducer Hook method to delete the items best for complex and multiple handling conditions.
  const deleteItem = (todoid) => {
    dispatchTodoItems({
      type: "DELETE_ITEM",
      payload: { id: todoid },
    });
  };

  return (
    <TodoItemContext.Provider value={{ todoItemsArr, addNewItem, deleteItem }}>
      {children}
    </TodoItemContext.Provider>
  );
};

export default TodoItemsContextProvider;
