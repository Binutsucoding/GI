function TodoItems({ totdoName, totdoDate, ondeleteClick }) {
  return (
    <div className="container">
      <div className="row us-row">
        <div className="col-6">{totdoName}</div>
        <div className="col-4">{totdoDate}</div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-danger us-button"
            onClick={() => ondeleteClick(totdoName)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItems;
