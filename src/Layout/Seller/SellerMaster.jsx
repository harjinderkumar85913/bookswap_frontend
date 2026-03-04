import React from 'react'
import SellerHeader from './SellerHeader'
import { Outlet } from 'react-router-dom'
import SellerFooter from './SellerFooter'

export default function SellerMaster() {
  return (
    <>
    <SellerHeader/>
    <Outlet />
    <SellerFooter />
    </>
  )
}
