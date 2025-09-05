import React, { useState, useEffect } from "react";
import TodoForm from "./TodoForm";
import Todo from "./Todo";
//import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useNavigate } from "react-router-dom";
import {
  addTodoApi,
  getTodoApi,
  deleteTodoApi,
  updateTodoApi,
} from "../api/axios";
import { Button, message } from "antd";
function TodoList() {
  const [todos, setTodos] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTodos = async () => {
      if (token) {
        try {
          // 用封装的 api 调用（自动携带 Token），而非原生 fetch
          const response = await getTodoApi();
          setTodos(response.data); // 加载数据库中的所有待办
          console.log("加载待办成功：", response.data); //测试用
        } catch (err) {
          console.error("加载待办失败：", err);
          message.error("加载待办列表失败，请刷新页面");
        }
      }
    };

    fetchTodos(); // 组件挂载时立即执行
  }, [token]);  //依赖数组为token，当token变化时，重新执行useEffect

  const addTodo = async (todo) => {
    //用于空格输入忽略
    if (!todo.text || /^\s*$/.test(todo.text)) {
      return;
    }

    // console.log(todo.dueDate);  //测试用
    // console.log(todo.id);   //测试用
    // const userStr = localStorage.getItem("user"); // 获取存储的用户信息
    // if (userStr) {
    //   const user = JSON.parse(userStr); // 解析为对象
    //   console.log("当前登录用户：", user.username); // 打印用户名
    // } else {
    //   console.log("未获取到用户信息");
    // }
    try {
      // 先调用后端接口
      const response = await addTodoApi(todo);
      // 接口成功返回后，再更新前端状态
      setTodos([response.data, ...todos]);
      message.success("新增成功");
    } catch (error) {
      console.error("新增失败：", error);
      message.error("新增失败，请重试");
    }
  };

  const removeTodo = async (id) => {
    try {
      // 先调用后端删除接口
      await deleteTodoApi(id);
      // 接口成功后，从前端列表中移除（减少一次再次请求数据库，直接根据id删除）
      const updatedTodos = todos.filter((todo) => todo.id !== id);
      setTodos(updatedTodos);
      message.success("删除成功");
    } catch (err) {
      message.error("删除失败，请重试");
    }
  };
  const updateTodo = async (todoId, newValue) => {
    //用于空格输入忽略
    if (!newValue.text || /^\s*$/.test(newValue.text)) {
      return;
    }

    try {
      await updateTodoApi(todoId, newValue);
      //  接口调用成功后，更新前端状态
      setTodos((prev) =>
        prev.map((item) =>
          item.id === todoId ? { ...item, ...newValue } : item
        )
      ); //将对应id的数据进行修改

      message.success("修改成功");
    } catch (err) {
      // 打印错误日志
      console.error("修改失败：", err);
      message.error("修改失败，请重试");
    }
  };


  const navigate = useNavigate();

  //登出logout函数
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    message.success("Logout success");
    window.location.reload(); //强制刷新，解决页面停留的问题
  };
  return (
    <div>
      <h1>Todo List</h1>
      <h2>What's your plan for today?</h2>
      <Button className="logout-button" onClick={handleLogout}>
        Logout
      </Button>
      <TodoForm onSubmit={addTodo} />
      <Todo
        todos={todos}
        removeTodo={removeTodo}
        updateTodo={updateTodo}
      />
    </div>
  );
}

export default TodoList;
