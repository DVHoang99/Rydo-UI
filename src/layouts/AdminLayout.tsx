import { Layout, Menu } from 'antd'
import {
  DashboardOutlined,
  CarOutlined,
  UserOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'

const { Header, Sider, Content } = Layout

export default function AdminLayout() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div
          style={{
            height: 64,
            color: 'white',
            fontSize: 20,
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          🚗 Rydo
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          onClick={(e) => navigate(e.key)}
          items={[
            { key: '/', icon: <DashboardOutlined />, label: 'Dashboard' },
            { key: '/rides', icon: <CarOutlined />, label: 'Rides' },
            { key: '/users', icon: <UserOutlined />, label: 'Users' },
            { key: '/settings', icon: <SettingOutlined />, label: 'Settings' },
            {
                key: '/vehicles',
                icon: <CarOutlined />,
                label: 'Vehicles',
              }
          ]}
        />
      </Sider>

      <Layout
        style={{
          width: '100%',
          background: '#f5f5f5', // nền xám toàn bộ main
          minHeight: '100vh',
        }}
      >
        <Header
          style={{
            background: '#fff',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            fontWeight: 500,
          }}
        >
          Rydo Admin Panel
        </Header>

        <Content
          style={{
            background: '#f5f5f5',
            padding: 24,
            width: '100%',
            minHeight: '100vh',
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
