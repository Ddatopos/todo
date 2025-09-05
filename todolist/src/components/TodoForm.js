import React, { useState, useEffect, useRef } from "react";
import DatePicker from "react-datepicker"; //日期选择器
import "react-datepicker/dist/react-datepicker.css";
import { Button } from "antd";

//用来输入代办内容和日期的表单

function TodoForm(props) {
  const [input, setInput] = useState(props.edit ? props.edit.value : "");
  const [date, setDate] = useState(
    props.edit && props.edit.dueDate ? new Date(props.edit.dueDate) : new Date()
  ); //日期选择器
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus(); //输入后能够自动将聚焦输入框
  });

  // 将 Date 对象转换为字符串，避免前后端传递格式发生偏差，导致无法解析数据
  const formattedDate = date.toISOString().split("T")[0]; //年月日
  const handleSubmit = (e) => {
    e.preventDefault();
    props.onSubmit({
      id: props.edit?.id,
      text: input,
      dueDate: formattedDate,
      isComplete: props.edit?.isComplete ?? false,
    });
    setInput("");
    setDate(new Date());
  };
  const handleChange = (e) => {
    setInput(e.target.value); //原生表单元素得用target.value获取数据
  };

  const handleDateChange = (selectedDate) => {
    setDate(selectedDate);
  };
  return (
    //根据不同输入状态调整输入框样式--更新or新增
    <form className="todo-form" onSubmit={handleSubmit}>
      {props.edit ? (
        <>
          <input
            type="text"
            placeholder="Update a todo" //输入框提示内容
            value={input}
            name="text"
            className="todo-input edit"
            onChange={handleChange} //事件处理函数会被自动注入事件对象
            ref={inputRef}
          />

          <Button className="todo-button edit" htmlType="submit">update todo</Button>
          <DatePicker
            selected={date}
            onChange={handleDateChange}
            className="date-picker"
          />
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Add a todo"
            value={input}
            name="text"
            className="todo-input"
            onChange={handleChange}
            ref={inputRef}
          />
          <Button className="todo-button" htmlType="submit">Add todo</Button>
          <DatePicker
            selected={date}
            onChange={handleDateChange}
            className="date-picker"
          />
        </>
      )}
    </form>
  );
}

export default TodoForm;
