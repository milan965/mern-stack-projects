import React from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Signup from './pages/Signup';
import Verify from './pages/Verify';
import VerifyEmail from './pages/VerifyEmail';
import Login from './pages/Login';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Dashboard from './pages/Dashboard';
import AdminSales from './pages/admin/AdminSales';
import AddProduct from './pages/admin/AddProduct';
import AdminProduct from './pages/admin/AdminProduct';
import AdminOrders from './pages/admin/AdminOrders';
import ShowUserOrder from './pages/admin/ShowUserOrder';
import AdminUsers from './pages/admin/AdminUsers';
import UserInfo from './pages/admin/UserInfo';
import ProtectedRoute from './components/ProtectedRoute';
import SingleProduct from './pages/SingleProduct';
import EditProduct from './pages/admin/EditProduct';

const App = () => {
  return (
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
          <Route path='/verify' element={<Verify/>}/>
          <Route path='/verify/:token' element={<VerifyEmail/>}/>
          <Route path='/profile/:userId' element={
            <ProtectedRoute>
              <Profile/>
            </ProtectedRoute>
          }/>  
          <Route path='/products' element={<Product/>}/>
          <Route path='/products/:id' element={<SingleProduct/>}/>

          <Route path='/cart' element={
            <ProtectedRoute>
              <Cart/>
            </ProtectedRoute>
          }/>
          <Route path='/dashboard' element={
            <ProtectedRoute adminOnly={true}>
              <Dashboard/>
            </ProtectedRoute>
          }>
              <Route path='sales' element={<AdminSales/>}/>
              <Route path='add-product' element={<AddProduct/>}/>
              <Route path='edit-product/:id' element={<EditProduct/>}/>
              <Route path='products' element={<AdminProduct/>}/>
              <Route path='orders' element={<AdminOrders/>}/>
              <Route path='users/orders/:userId' element={<ShowUserOrder/>}/>
              <Route path='users' element={<AdminUsers/>}/>
              <Route path='users/:id' element={<UserInfo/>}/>
          </Route>       
        </Routes>
      </BrowserRouter>
  )
}

export default App
