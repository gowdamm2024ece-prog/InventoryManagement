import { Navigate, Route, Routes } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import AdminRoutes from './routes/AdminRoutes'
import UserRoutes from './routes/UserRoutes'

function App() {
  return (
    <div>
      <Routes>
        <Route path="/*" element={<AppRoutes />} />
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="/user/*" element={<UserRoutes />} />
      </Routes>
    </div>
  )
}

export default App