import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Table, Button, Space, message, Popconfirm, Badge, Card, Typography } from 'antd';
import { 
  getScreensByCinema, 
  deleteScreen, 
  getCinemaById 
} from '../../services/admin.service';

const { Title, Text } = Typography;

const ScreenManagement = () => {
  const [screens, setScreens] = useState([]);
  const [cinema, setCinema] = useState(null);
  const [loading, setLoading] = useState(false);
  const { cinemaId } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCinema();
    fetchScreens();
  }, [cinemaId]);

  const fetchCinema = async () => {
    try {
      const response = await getCinemaById(cinemaId);
      setCinema(response.data);
    } catch (error) {
      console.error('Error fetching cinema:', error);
      message.error('Không thể tải thông tin rạp');
    }
  };

  const fetchScreens = async () => {
    setLoading(true);
    try {
      const response = await getScreensByCinema(cinemaId);
      setScreens(response.data);
    } catch (error) {
      console.error('Error fetching screens:', error);
      message.error('Không thể tải danh sách phòng chiếu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteScreen(id);
      message.success('Xóa phòng chiếu thành công');
      fetchScreens();
    } catch (error) {
      console.error('Error deleting screen:', error);
      message.error('Không thể xóa phòng chiếu');
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Tên phòng chiếu',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Sức chứa',
      dataIndex: 'capacity',
      key: 'capacity',
      sorter: (a, b) => a.capacity - b.capacity,
    },
    {
      title: 'Loại màn hình',
      dataIndex: 'screenType',
      key: 'screenType',
      filters: [
        { text: '2D', value: '2D' },
        { text: '3D', value: '3D' },
        { text: 'IMAX', value: 'IMAX' },
        { text: '4DX', value: '4DX' },
      ],
      onFilter: (value, record) => record.screenType === value,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Badge 
          status={status ? 'success' : 'error'} 
          text={status ? 'Hoạt động' : 'Ngừng hoạt động'} 
        />
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="primary" onClick={() => navigate(`/admin/screens/edit/${record.id}`)}>
            Sửa
          </Button>
          <Button onClick={() => navigate(`/admin/screens/${record.id}/showtimes`)}>
            Lịch chiếu
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa phòng chiếu này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="screen-management">
      {cinema && (
        <Card className="cinema-info" style={{ marginBottom: 20 }}>
          <Title level={4}>{cinema.name}</Title>
          <Text>{cinema.address}, {cinema.city}</Text>
          <div style={{ marginTop: 10 }}>
            <Text>Điện thoại: {cinema.phone || 'N/A'}</Text>
            <br />
            <Text>Email: {cinema.email || 'N/A'}</Text>
          </div>
        </Card>
      )}

      <div className="page-header">
        <h1>Quản lý Phòng chiếu</h1>
        <Button
          type="primary"
          size="large"
          onClick={() => navigate(`/admin/cinemas/${cinemaId}/screens/add`)}
        >
          Thêm phòng chiếu mới
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={screens}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <div style={{ marginTop: 20 }}>
        <Button onClick={() => navigate('/admin/cinemas')}>
          Quay lại danh sách rạp
        </Button>
      </div>
    </div>
  );
};

export default ScreenManagement;
