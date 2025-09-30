import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space, message, Popconfirm, Badge } from 'antd';
import { getCinemas, deleteCinema } from '../../services/admin.service';

const CinemaManagement = () => {
  const [cinemas, setCinemas] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCinemas();
  }, []);

  const fetchCinemas = async () => {
    setLoading(true);
    try {
      const response = await getCinemas();
      setCinemas(response.data);
    } catch (error) {
      console.error('Error fetching cinemas:', error);
      message.error('Không thể tải danh sách rạp chiếu phim');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteCinema(id);
      message.success('Xóa rạp thành công');
      fetchCinemas();
    } catch (error) {
      console.error('Error deleting cinema:', error);
      message.error('Không thể xóa rạp chiếu phim');
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Hình ảnh',
      dataIndex: 'imagePath',
      key: 'imagePath',
      render: (imagePath) => (
        <img
          src={imagePath || '/images/default-cinema.png'}
          alt="Cinema"
          style={{ width: '80px', height: '60px', objectFit: 'cover' }}
        />
      ),
    },
    {
      title: 'Tên rạp',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      key: 'address',
      ellipsis: true,
    },
    {
      title: 'Thành phố',
      dataIndex: 'city',
      key: 'city',
      filters: [...new Set(cinemas.map(cinema => cinema.city))].map(city => ({
        text: city,
        value: city,
      })),
      onFilter: (value, record) => record.city === value,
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
          <Button type="primary" onClick={() => navigate(`/admin/cinemas/edit/${record.id}`)}>
            Sửa
          </Button>
          <Button onClick={() => navigate(`/admin/cinemas/${record.id}/screens`)}>
            Phòng chiếu
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa rạp chiếu phim này?"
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
    <div className="cinema-management">
      <div className="page-header">
        <h1>Quản lý Rạp chiếu phim</h1>
        <Button
          type="primary"
          size="large"
          onClick={() => navigate('/admin/cinemas/add')}
        >
          Thêm rạp mới
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={cinemas}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default CinemaManagement;
