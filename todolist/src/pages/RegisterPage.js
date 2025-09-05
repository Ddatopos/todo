import { Form, Input, Button, message, Typography, Space } from 'antd';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useState } from 'react';

const { Title } = Typography;
const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,20}$/; //密码正则表达式,8-20位，含大小写字母、数字

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 表单提交：注册逻辑
  const onFinish = async (values) => {
    setLoading(true);
    const { password } = values;

    // 密码校验
    if (!passwordRegex.test(password)) {
      message.error("密码需8-20位,含大小写字母、数字");
      setLoading(false);
      return;
    }
    try {
      await api.post('/auth/register', values);
      message.success('注册成功！请登录');
      navigate('/login'); // 注册后跳登录页
      window.location.reload();  //强制刷新，已解决我的界面必须手动刷新的问题
    } catch (err) {
      message.error(err.response?.data?.message || '注册失败，用户名可能已存在');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='login'>
      <Title level={2} className='login-title'>
        账号注册
      </Title>
      <Form layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="用户名"
          name="username"
          rules={[{ required: true, message: '请输入用户名' }]}
        >
          <Input className='login-input'placeholder="请设置用户名" />
        </Form.Item>

        <Form.Item
          label="密码"
          name="password"
          rules={[
            { required: true, message: '请输入密码' },
            { min: 6, message: '密码至少6位' }
          ]}
        >
          <Input.Password className='login-input' placeholder="请设置密码" />
        </Form.Item>

        <Form.Item>
          <Button 
            type="primary" 
            htmlType="submit" 
            loading={loading} 
            block 
          >
            注册
          </Button>
        </Form.Item>

        <Space className='link'>
          <span>已有账号？</span>
          <Link to="/login" className='reg-link'>
            去登录
          </Link>
        </Space>
      </Form>
    </div>
  );
}