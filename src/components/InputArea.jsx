import React from "react";

function InputArea(props) {
  return (
    <div className="form">
      <input onChange={props.Change} type="text" value={props.valText} />
      <button onClick={props.AddIt}>
        <span>Add</span>
      </button>
    </div>
  );
}

export default InputArea;
