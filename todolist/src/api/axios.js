import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api", // 后端接口
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 请求拦截器：自动携带 Token进行检查
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器：处理通用错误
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // 401 未授权：清除 Token 并跳转登录页
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

//添加待办事项接口
export const addTodoApi = (todoData) => {
  return api.post("/todos", todoData);
};

//获取历史列表
export const getTodoApi = () => {
  return api.get("/todos");
};

//删除列表
export const deleteTodoApi = (id) => {
  return api.delete(`/todos/${id}`); // 对应后端 DELETE /api/todos/{id} 接口
};

export const updateTodoApi=(id,todoData)=>{
    return api.put(`/todos/${id}`, todoData);
}

export default api;
