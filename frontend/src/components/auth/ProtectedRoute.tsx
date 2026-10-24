import { Navigate, Outlet } from 'react-router-dom'
import { getAccessToken } from '@/lib/auth'
import { activateDemoMode, isDemoMode } from '@/lib/mockDemoData'

export function ProtectedRoute() {
  if (isDemoMode() && !getAccessToken()) {
    activateDemoMode()
  }
  return getAccessToken() ? <Outlet /> : <Navigate to="/login" replace />
}
