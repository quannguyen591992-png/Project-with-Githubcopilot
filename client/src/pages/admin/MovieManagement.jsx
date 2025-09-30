import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space, message, Popconfirm, Tag } from 'antd';
import { getMovies, deleteMovie } from '../../services/admin.service';

const MovieManagement = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const response = await getMovies();
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
      message.error('Không thể tải danh sách phim');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMovie(id);
      message.success('Xóa phim thành công');
      fetchMovies();
    } catch (error) {
      console.error('Error deleting movie:', error);
      message.error('Không thể xóa phim');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'NOW_SHOWING':
        return 'green';
      case 'COMING_SOON':
        return 'blue';
      case 'ENDED':
        return 'red';
      default:
        return 'default';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'NOW_SHOWING':
        return 'Đang chiếu';
      case 'COMING_SOON':
        return 'Sắp chiếu';
      case 'ENDED':
        return 'Đã kết thúc';
      default:
        return status;
    }
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Poster',
      dataIndex: 'posterPath',
      key: 'posterPath',
      render: (posterPath) => (
        <img
          src={posterPath || '/images/default-movie.png'}
          alt="Poster"
          style={{ width: '50px', height: '75px', objectFit: 'cover' }}
        />
      ),
    },
    {
      title: 'Tên phim',
      dataIndex: 'title',
      key: 'title',
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: 'Đạo diễn',
      dataIndex: 'director',
      key: 'director',
    },
    {
      title: 'Thời lượng',
      dataIndex: 'duration',
      key: 'duration',
      render: (duration) => `${duration} phút`,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)}>
          {getStatusText(status)}
        </Tag>
      ),
      filters: [
        { text: 'Đang chiếu', value: 'NOW_SHOWING' },
        { text: 'Sắp chiếu', value: 'COMING_SOON' },
        { text: 'Đã kết thúc', value: 'ENDED' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="primary" onClick={() => navigate(`/admin/movies/edit/${record.id}`)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa phim này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger>Xóa</Button>
          </Popconfirm>
          <Button onClick={() => navigate(`/admin/movies/showtimes/${record.id}`)}>
            Lịch chiếu
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="movie-management">
      <div className="page-header">
        <h1>Quản lý Phim</h1>
        <Button
          type="primary"
          size="large"
          onClick={() => navigate('/admin/movies/add')}
        >
          Thêm phim mới
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={movies}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default MovieManagement;
