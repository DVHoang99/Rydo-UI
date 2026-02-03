import { createBrowserRouter } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import RequireAuth from '../components/RequireAuth'
import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'
import Rides from '../pages/Rides'
import Users from '../pages/Users'
import Vehicles from '../pages/Vehicles'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: (
      <RequireAuth>
        <AdminLayout />
      </RequireAuth>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: 'rides',
        element: <Rides />,
      },
      {
        path: 'users',
        element: <Users />,
      },
      {
        path: 'vehicles',
        element: <Vehicles />,
      },
    ],
  },
])
