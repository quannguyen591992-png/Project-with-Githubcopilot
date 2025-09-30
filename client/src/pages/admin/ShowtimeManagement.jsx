import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Button, Space, message, Popconfirm, Tag, DatePicker } from 'antd';
import moment from 'moment';
import { getShowtimes, deleteShowtime } from '../../services/admin.service';

const { RangePicker } = DatePicker;

const ShowtimeManagement = () => {
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateRange, setDateRange] = useState([
    moment().startOf('day'),
    moment().add(7, 'days').endOf('day')
  ]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchShowtimes();
  }, []);

  const fetchShowtimes = async () => {
    setLoading(true);
    try {
      const response = await getShowtimes();
      setShowtimes(response.data);
    } catch (error) {
      console.error('Error fetching showtimes:', error);
      message.error('Không thể tải danh sách lịch chiếu');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteShowtime(id);
      message.success('Xóa lịch chiếu thành công');
      fetchShowtimes();
    } catch (error) {
      console.error('Error deleting showtime:', error);
      message.error('Không thể xóa lịch chiếu');
    }
  };

  const handleDateRangeChange = (dates) => {
    if (dates && dates.length === 2) {
      setDateRange(dates);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SCHEDULED':
        return 'blue';
      case 'COMPLETED':
        return 'green';
      case 'CANCELLED':
        return 'red';
      default:
        return 'default';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'SCHEDULED':
        return 'Đã lên lịch';
      case 'COMPLETED':
        return 'Đã hoàn thành';
      case 'CANCELLED':
        return 'Đã hủy';
      default:
        return status;
    }
  };

  const filteredShowtimes = showtimes.filter(showtime => {
    const startTime = moment(showtime.startTime);
    return startTime.isBetween(dateRange[0], dateRange[1], null, '[]');
  });

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'Phim',
      dataIndex: 'movieTitle',
      key: 'movieTitle',
      sorter: (a, b) => a.movieTitle.localeCompare(b.movieTitle),
    },
    {
      title: 'Rạp',
      dataIndex: 'cinemaName',
      key: 'cinemaName',
      sorter: (a, b) => a.cinemaName.localeCompare(b.cinemaName),
      filters: [...new Set(showtimes.map(showtime => showtime.cinemaName))].map(cinema => ({
        text: cinema,
        value: cinema,
      })),
      onFilter: (value, record) => record.cinemaName === value,
    },
    {
      title: 'Phòng chiếu',
      dataIndex: 'screenName',
      key: 'screenName',
    },
    {
      title: 'Thời gian bắt đầu',
      dataIndex: 'startTime',
      key: 'startTime',
      render: (startTime) => moment(startTime).format('DD/MM/YYYY HH:mm'),
      sorter: (a, b) => moment(a.startTime).valueOf() - moment(b.startTime).valueOf(),
    },
    {
      title: 'Thời gian kết thúc',
      dataIndex: 'endTime',
      key: 'endTime',
      render: (endTime) => moment(endTime).format('DD/MM/YYYY HH:mm'),
    },
    {
      title: 'Giá vé',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `${price.toLocaleString('vi-VN')} đ`,
      sorter: (a, b) => a.price - b.price,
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
        { text: 'Đã lên lịch', value: 'SCHEDULED' },
        { text: 'Đã hoàn thành', value: 'COMPLETED' },
        { text: 'Đã hủy', value: 'CANCELLED' },
      ],
      onFilter: (value, record) => record.status === value,
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="primary" onClick={() => navigate(`/admin/showtimes/edit/${record.id}`)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc muốn xóa lịch chiếu này?"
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
    <div className="showtime-management">
      <div className="page-header">
        <h1>Quản lý Lịch chiếu</h1>
        <Space>
          <RangePicker
            value={dateRange}
            onChange={handleDateRangeChange}
            format="DD/MM/YYYY"
            style={{ marginRight: 16 }}
          />
          <Button
            type="primary"
            size="large"
            onClick={() => navigate('/admin/showtimes/add')}
          >
            Thêm lịch chiếu mới
          </Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={filteredShowtimes}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default ShowtimeManagement;
