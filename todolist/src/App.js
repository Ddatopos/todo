import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  // 检查是否有 Token（判断登录状态）
  const hasToken = !!localStorage.getItem('token');

  return (
    <BrowserRouter>
      <Routes>
        {/* 未登录：只能访问登录/注册页；已登录：自动跳首页 */}
        <Route 
          path="/login" 
          element={hasToken ? <Navigate to="/" /> : <LoginPage />} 
        />
        <Route 
          path="/register" 
          element={hasToken ? <Navigate to="/" /> : <RegisterPage />} 
        />
        {/* 已登录：访问首页；未登录：跳登录页 */}
        <Route 
          path="/" 
          element={hasToken ? <TodoList /> : <Navigate to="/login" />} 
        />
        {/* 其他路径：默认跳登录页 */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;