// import { Navigate } from 'react-router-dom'
// import { getCurrentUser } from '../../utils/cookie'

// export const ProtectedRoute = ({ children, requiredRole = null, requiredRoles = null }) => {
//   const user = getCurrentUser()
  
//   if (!user) {
//     return <Navigate to="/login" replace />
//   }
  
//   if (requiredRole && user.role !== requiredRole) {
//     return <Navigate to="/unauthorized" replace />
//   }
  
//   if (requiredRoles && !requiredRoles.includes(user.role)) {
//     return <Navigate to="/unauthorized" replace />
//   }
  
//   return children
// }
import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../../utils/cookie'

const ProtectedRoute = ({ children, requiredRole = null, requiredRoles = null }) => {
  const user = getCurrentUser()
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />
  }
  
  if (requiredRoles && !requiredRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />
  }
  
  return children
}

export default ProtectedRoute; 