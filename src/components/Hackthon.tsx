import React, { useState } from 'react';
import { Card, Typography, Form, Input, InputNumber, Checkbox, Button, Table, Tag, Space } from 'antd';

const { Title } = Typography;

interface Product {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
}

function Hackathon() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: 'Laptop Dell XPS 13', price: 29990000, inStock: true },
    { id: 2, name: 'Chuột Logitech MX Master 3S', price: 2490000, inStock: false },
    { id: 3, name: 'Bàn phím Keychron K6', price: 2190000, inStock: true },
  ]);

  const [nextId, setNextId] = useState(4);
  const [name, setName] = useState('');
  const [price, setPrice] = useState<number | null>(null);
  const [inStock, setInStock] = useState(true);

  const handleAddProduct = (name: string, price: number, inStock: boolean) => {
    setProducts([...products, { id: nextId, name, price, inStock }]);
    setNextId(nextId + 1);
    setName('');
    setPrice(null);
    setInStock(true);
  };

  const handleToggleStock = (id: number) => {
    setProducts(products.map(p => p.id === id ? { ...p, inStock: !p.inStock } : p));
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleSubmit = () => {
    if (name && price !== null) {
      handleAddProduct(name, price, inStock);
    }
  };

  const columns = [
   {
     title: 'Tên sản phẩm',
     dataIndex: 'name',
     key: 'name',
     render: (_: string, record: Product) => (
        <span className={`product-name ${!record.inStock ? 'out-of-stock' : ''}`}>
        {record.name}
        </span>
     ),
    },
    {
      title: 'Giá',
      dataIndex: 'price',
      key: 'price',
      render: (price: number) => `${price.toLocaleString('vi-VN')} đ`,
    },
    {
      title: 'Trạng thái',
      key: 'inStock',
      render: (_: any, record: Product) => (
        <Tag color={record.inStock ? 'green' : 'red'}>
          {record.inStock ? 'Còn hàng' : 'Hết hàng'}
        </Tag>
      ),
    },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_: any, record: Product) => (
        <Space>
          <Button type="primary" onClick={() => handleToggleStock(record.id)}>
            Đánh dấu
          </Button>
          <Button danger onClick={() => handleDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="app-container">
      <div className="header">
        <img width={30} src="https://cdn-icons-png.flaticon.com/512/679/679821.png" alt="" />
        <Title level={2} className="header-title">Quản lý Sản phẩm</Title>
      </div>
      <Card className="add-product-card">
        <div className='add-product-text'>
        <Title level={4} style={{marginBottom:15,marginTop:0,color:'1890ff'}}>
            <img width={15} src="https://cdn-icons-png.flaticon.com/512/10613/10613702.png" alt="" /> Thêm sản phẩm mới
        </Title>
        </div>
        <Form layout="inline" className="add-form">
          <Form.Item>
            <Input
              placeholder="Tên sản phẩm"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </Form.Item>
          <Form.Item>
            <InputNumber
              placeholder="Giá (đ)"
              value={price}
              onChange={value => setPrice(value)}
              formatter={value => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
              parser={value => value!.replace(/\./g, '') as unknown as number}
            />
          </Form.Item>
          <Form.Item>
            <Checkbox checked={inStock} onChange={e => setInStock(e.target.checked)}>
              Còn hàng
            </Checkbox>
          </Form.Item>
          <Form.Item>
            <Button type="primary" onClick={handleSubmit}>
              Thêm
            </Button>
          </Form.Item>
        </Form>
      </Card>
      <Card className="product-list-card">
        <Title style={{textAlign:"center"}} level={3}> <img width={15} src="https://images.icon-icons.com/3179/PNG/512/noted_note_pen_notebook_write_icon_193949.png" alt="" /> Danh sách sản phẩm</Title>
        <Table columns={columns} dataSource={products} rowKey="id" pagination={{ pageSize: 3 }} />
      </Card>
      </div>
  );
  
}

export default Hackathon