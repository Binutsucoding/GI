import TodoItems from "./TodoItems";

const TodoItemList = ({ todoitem, ondeleteClick }) => {
  return (
    <div className="items_container">
      {todoitem.map((item) => (
        <TodoItems
          totdoName={item.name}
          totdoDate={item.dueDate}
          ondeleteClick={ondeleteClick}
        />
      ))}
    </div>
  );
};
export default TodoItemList;
