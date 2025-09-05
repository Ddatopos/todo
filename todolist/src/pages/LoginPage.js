import { Form, Input, Button, message, Typography, Space } from "antd";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useState } from "react";

const { Title } = Typography;  //解构，获取Title组件

function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 表单提交：登录逻辑
  const onFinish = async (values) => {
    //接受form里面的内容，username和password
    setLoading(true); //优化：加载状态
    try {
      const { data } = await api.post("/auth/login", values);
      // 存储 Token 和用户信息
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      message.success("登录成功！");
      // console.log(!!localStorage.getItem('token'));  测试用，打印是否登录成功
      navigate("/"); // 登录后跳首页
      window.location.reload(); //强制刷新，已解决我的界面必须手动刷新的问题
    } catch (err) {
      message.error(err.response?.data?.message || "登录失败，请检查账号密码");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login">
      <Title level={2} className="login-title">
        账号登录
      </Title>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="用户名"
          name="username"
          rules={[{ required: true, message: "请输入用户名" }]} //设置为必填项，避免为空导致后续token无法获取
        >
          <Input className="login-input" placeholder="请输入用户名" />
        </Form.Item>

        <Form.Item
          label="密码"
          name="password"
          rules={[{ required: true, message: "请输入密码" }]}
        >
          <Input.Password className="login-input" placeholder="请输入密码" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"  //点击触发onFinish
            loading={loading}
            block   //按钮宽度占满，不然缩在一旁
          >
            登录
          </Button>
        </Form.Item>

        <Space className="link">
          <Link to="/register" className="reg-link">
            去注册
          </Link>
        </Space>
      </Form>
    </div>
  );
}

export default LoginPage;
