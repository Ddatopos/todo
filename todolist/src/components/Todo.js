import React, { useState } from "react";
import TodoForm from "./TodoForm";
import { RiCloseCircleLine } from "react-icons/ri";
import { TiEdit } from "react-icons/ti";

//处理待办事项显示

//接收todolist传来的函数，用来修改和更新状态

function Todo({ todos,removeTodo, updateTodo }) {
  const [edit, setEdit] = useState({
    id: null,  //默认未处于编辑状态
    value: "",
    dueDate: null,
  });

  const submitUpdate = (value) => {
    updateTodo(edit.id, value);
    setEdit({ id: null, value: "" , dueDate: null});  // 重置编辑状态
  };

  if (edit.id) {  //处于编辑模式时，渲染组件
    return <TodoForm edit={edit} onSubmit={submitUpdate} />;
  }

  const handleEdit = (todo) => {
  // 完整设置编辑状态（包含 id、value、dueDate）
  setEdit({
    id: todo.id,
    value: todo.text,
    dueDate: todo.dueDate, 
  });
};

  return todos.map((todo, index) => (
    //注意箭头函数的使用，不能直接写函数调用，不同于前面的input元素，不然会导致组件加载后就立即执行，不会在点击事件后才执行。
    <div
      className={todo.isComplete ? "todo-row completed" : "todo-row"}  //根据是否完成设置样式
      key={index}
    >
      <div key={todo.id}> 
        {todo.text}  {todo.dueDate.split('T')[0]};
      </div>  
      <div className="todo-icons">
        <RiCloseCircleLine
          onClick={() => removeTodo(todo.id)}
          className="delete-icon"
        />
        <TiEdit
          onClick={() => handleEdit(todo)}
          className="edit-icon"
        />
      </div>
    </div>
  ));
}

export default Todo;
