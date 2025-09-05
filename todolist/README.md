# TodoList

## 项目简介
>这是一个用于创建待办事项列表的项目，同时也实现了登录、登出、注册功能。后端利用JWT的token认证进行身份验证以及权限控制。

## 项目实现方法

>**核心文件及功能**
- 1.RegisterPage.js
 注册文件，通过 Ant Design 的 Form 组件实现表单校验（非空、密码最小长度 6 位），提交时调用 /api/auth/register 接口，成功后跳转登录页，失败则提示错误。
- 2.LoginPage.js
  表单提交后调用 /api/auth/login 接口，成功后将后端返回的 token 和用户信息存入 localStorage，跳转至待办列表页；失败则提示错误。
- 3.App.js
  路由配置
- 4.TodoList.js
  组件挂载时通过 getTodosApi 接口获取当前用户的待办列表，存入 todos 状态。
  操作：提供新增（addTodo）、删除（removeTodo）、更新（updateTodo）、标记完成（completeTodo）等方法，调用对应接口与后端交互，并同步更新前端 todos 状态。
  登出：点击 “Logout” 按钮清除 localStorage 中的 token 和用户信息，跳转登录页。
- 5.Todo.js
  接收 TodoList 传递的 todos 列表和操作函数。
  点击编辑图标时，通过 edit 状态切换为编辑模式，渲染 TodoForm 组件；点击删除图标调用 removeTodo。
- 6.TodoForm.js
  新增模式：输入待办文本和日期（通过 react-datepicker 选择），提交后调用 onSubmit 传递数据给 TodoList。
  编辑模式：接收 edit 状态中的待办数据（文本、日期），回显到表单，提交后更新数据并退出编辑模式。
- 7.axios.js
  封装 axios 库，统一管理请求地址、请求头、请求方法等配置。
  



