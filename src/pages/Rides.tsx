import { Card, Row, Col, Avatar, Tag, Button, Space } from 'antd'
import { UserOutlined } from '@ant-design/icons'

const riders = [
  {
    id: 1,
    name: 'Nguyen Van A',
    phone: '0901234567',
    status: 'active',
  },
  {
    id: 2,
    name: 'Tran Van B',
    phone: '0912345678',
    status: 'inactive',
  },
  {
    id: 3,
    name: 'Le Van C',
    phone: '0987654321',
    status: 'active',
  },
  {
    id: 4,
    name: 'Pham Van D',
    phone: '0978123456',
    status: 'active',
  },
]

export default function Riders() {
  return (
    <Row gutter={[16, 16]}>
      {riders.map((rider) => (
        <Col
          key={rider.id}
          xs={24}
          sm={12}
          md={8}
          lg={6}
        >
          <Card
            hoverable
            style={{ height: '100%' }}
          >
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {/* Header */}
              <Space>
                <Avatar size={48} icon={<UserOutlined />} />
                <div>
                  <div style={{ fontWeight: 600 }}>{rider.name}</div>
                  <div style={{ color: '#888' }}>{rider.phone}</div>
                </div>
              </Space>

              {/* Status */}
              <div>
                {rider.status === 'active' ? (
                  <Tag color="green">ACTIVE</Tag>
                ) : (
                  <Tag color="red">INACTIVE</Tag>
                )}
              </div>

              {/* Actions */}
              <Space>
                <Button type="primary" size="small">
                  View
                </Button>
                <Button size="small">
                  Edit
                </Button>
              </Space>
            </Space>
          </Card>
        </Col>
      ))}
    </Row>
  )
}
