import React from 'react'
import AdminHeader from './AdminHeader'
import { Outlet } from 'react-router-dom'
import AdminFooter from './AdminFooter'

export default function AdminMaster() {
  return (
    <>
    <AdminHeader />
    <Outlet />
    <AdminFooter />
    </>
  )
}
