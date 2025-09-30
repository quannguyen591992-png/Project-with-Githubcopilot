import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Input, Button, Switch, Card, message } from 'antd';
import { getCinemaById, createCinema, updateCinema } from '../../services/admin.service';

const CinemaForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const isEditMode = !!id;
  
  useEffect(() => {
    if (isEditMode) {
      fetchCinemaDetails();
    }
  }, [id]);
  
  const fetchCinemaDetails = async () => {
    try {
      setLoading(true);
      const response = await getCinemaById(id);
      form.setFieldsValue(response.data);
    } catch (error) {
      console.error('Error fetching cinema details:', error);
      message.error('Không thể tải thông tin rạp chiếu phim');
    } finally {
      setLoading(false);
    }
  };
  
  const handleSubmit = async (values) => {
    try {
      setLoading(true);
      if (isEditMode) {
        await updateCinema(id, values);
        message.success('Cập nhật rạp thành công');
      } else {
        await createCinema(values);
        message.success('Thêm rạp mới thành công');
      }
      navigate('/admin/cinemas');
    } catch (error) {
      console.error('Error saving cinema:', error);
      message.error('Không thể lưu thông tin rạp chiếu phim');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Card title={isEditMode ? 'Chỉnh sửa rạp chiếu phim' : 'Thêm rạp chiếu phim mới'}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={{ status: true }}
      >
        <Form.Item
          name="name"
          label="Tên rạp"
          rules={[{ required: true, message: 'Vui lòng nhập tên rạp' }]}
        >
          <Input />
        </Form.Item>
        
        <Form.Item
          name="address"
          label="Địa chỉ"
          rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
        >
          <Input />
        </Form.Item>
        
        <Form.Item
          name="city"
          label="Thành phố"
          rules={[{ required: true, message: 'Vui lòng nhập thành phố' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="phoneNumber"
          label="Số điện thoại"
          rules={[
            { required: true, message: 'Vui lòng nhập số điện thoại' },
            { pattern: /^\d{10,11}$/, message: 'Số điện thoại không hợp lệ' }
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Vui lòng nhập email' },
            { type: 'email', message: 'Email không hợp lệ' }
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="description"
          label="Mô tả"
        >
          <Input.TextArea rows={4} />
        </Form.Item>
        
        <Form.Item
          name="status"
          label="Trạng thái"
          valuePropName="checked"
        >
          <Switch checkedChildren="Hoạt động" unCheckedChildren="Ngừng hoạt động" />
        </Form.Item>
        
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading}>
            {isEditMode ? 'Cập nhật' : 'Thêm mới'}
          </Button>
          <Button style={{ marginLeft: 8 }} onClick={() => navigate('/admin/cinemas')}>
            Hủy
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default CinemaForm;
