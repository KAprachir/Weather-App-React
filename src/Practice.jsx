import React from "react";
const Practice = ({ count, onClick }) => {
  return (
    <div className="flex text-center justify-center items-center gap-10">
      <h1 className="text-5xl font-bold">clicked {count} times</h1>
      <button className="btn btn-primary" onClick={onClick}>
        Click for count
      </button>
    </div>
  );
};

export default Practice;
