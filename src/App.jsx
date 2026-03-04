import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './User/Home'
import Master from './Layout/User/Master'
import About from './User/About'
import Blog from './User/Blog'
import Categories from './User/Categories'
import Contact from './User/Contact'
import AdminMaster from './Layout/Admin/AdminMaster'
import AdminDashboard from './Admin/AdminDashboard'
import SellerRegister from './Authentication/SellerRegister'
import { ToastContainer } from 'react-toastify'
import UserRegister from './Authentication/UserRegister'
import Login from './Authentication/Login'
import SellerMaster from './Layout/Seller/SellerMaster'
import ViewSellers from './Admin/ViewSellers'
import AddCategory from './Admin/AddCategory'
import ManageCategory from './Admin/ManageCategory'
import SellerDashboard from './Seller/SellerDashboard'
import AddBook from './Seller/AddBook'
import UpdateCategory from './Admin/UpdateCategory'
import ManageBooks from './Seller/ManageBooks'
import UpdateBook from './Seller/UpdateBook'
import ViewCategoryBooks from './User/ViewCategoryBooks'
import ViewCart from './User/ViewCart'
import ViewCartDetails from './User/ViewCartDetails'
import ViewOrders from './User/ViewOrders'
import AddExchangeRequest from './User/AddExchangeRequest'
import ViewExchangeRequest from './User/ViewExchangeRequest'
import ManageExchangeRequests from './Seller/ManageExchangeRequests'
import AddOfferedPrice from './Seller/AddOfferedPrice'
import AddReview from './User/AddReview'
import MyRatings from './User/MyRatings'
import ViewReviews from './Seller/ViewReviews'
import ViewBooks from './Admin/ViewBooks'
import AdminViewReviews from './Admin/AdminViewReviews'
import AdminViewExchangeRequests from './Admin/AdminViewExchangeRequest'
import Books from './User/Books'
import ManageQueries from './Admin/ManageQueries'
import SellerViewOrders from './Seller/SellerViewOrders'
import TrackOrder from './User/TrackOrder'
import Profile from './Seller/Profile'
import EditSellerProfile from './Seller/EditSellerProfile'
import MyWishlist from './User/MyWishlist'
import TrackExchangeStatus from './User/TrackExchangeStatus'
import BooksReviews from './User/BooksReview'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter >
        <Routes>
          <Route path='/' element={<Master />}>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/blog' element={<Blog />} />\
            <Route path='/categories' element={<Categories />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/seller-register' element={<SellerRegister />} />
            <Route path='/register' element={<UserRegister />} />
            <Route path='/login' element={<Login />} />
            <Route path='/categories-books/:id' element={<ViewCategoryBooks />} />
            <Route path='/view-cart' element={<ViewCart />} />
            <Route path='/view-orders' element={<ViewOrders />} />
            <Route path='/view-cart-details/:id' element={<ViewCartDetails />} />
            <Route path='/add-exchange/:id' element={<AddExchangeRequest />} />
             <Route path='/view-exchange' element={<ViewExchangeRequest />} />
             <Route path='/review-add/:id' element={<AddReview />} />
             <Route path='/view-reviews' element={<MyRatings />} />
             <Route path='/books' element={<Books />} />
             <Route path="/track-order/:id" element={<TrackOrder />} />
             <Route path="/mywishlist" element={<MyWishlist />} />
             <Route path="/exchange/order/:id" element={<TrackExchangeStatus />} />
             <Route path="/bookreviews/:id" element={<BooksReviews />} />
          </Route>

          <Route path='/admin' element={<AdminMaster />}>
            <Route path='/admin' element={<AdminDashboard />} />
            <Route path='/admin/view-sellers' element={<ViewSellers />} />
            <Route path='/admin/add-category' element={<AddCategory />} />
            <Route path='/admin/manage-category' element={<ManageCategory />} />
            <Route path='/admin/update-category/:id' element={<UpdateCategory />} />
            <Route path='/admin/view-books' element={<ViewBooks />} />
            <Route path='/admin/view-reviews' element={<AdminViewReviews />} />
             <Route path='/admin/view-exchange-request' element={<AdminViewExchangeRequests />} />
              <Route path='/admin/manage-queries' element={<ManageQueries />} />
          </Route>

          <Route path='/seller' element={<SellerMaster />}>
            <Route path='/seller' element={<SellerDashboard />} />
            <Route path='/seller/add-book' element={<AddBook />} />
            <Route path='/seller/manage-book' element={<ManageBooks />} />
            <Route path='/seller/update-book/:id' element={<UpdateBook />} />
            <Route path='/seller/manage-exchange' element={<ManageExchangeRequests />} />
             <Route path='/seller/add-offered-price/:id' element={<AddOfferedPrice/>} />
             <Route path='/seller/view-reviews' element={<ViewReviews />} />
             <Route path='/seller/view-orders' element={<SellerViewOrders />} />
              <Route path='/seller/profile' element={<Profile />} />
              <Route path='/seller/edit-profile' element={<EditSellerProfile />} />
          </Route>
        </Routes>

      </BrowserRouter>
      <ToastContainer />
    </>
  )
}

export default App
