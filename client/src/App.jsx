import React, { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Loading from './components/Loading'; // Import directly, not lazy
import Home from './components/Home';

const Login = lazy(() => import('./components/Login'));
const Register = lazy(() => import('./components/Register'));
const DetailBlog = lazy(() => import('./components/DetailBlog'));
const Unauthorized = lazy(() => import('./components/unAuthorized'));
const CreateBlog = lazy(() => import('./admin/createBlog'));
const EditBlog = lazy(() => import('./admin/editBlog'));
const BlogList = lazy(() => import('./admin/blogList'));
const ProtectedRoute = lazy(() => import('./admin/protectedRoute'));

function App() {
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/blog/:id' element={<DetailBlog />} />
          <Route path='/blogs' element={<BlogList />} />

          <Route 
            path="/blog/create" 
            element={
              <ProtectedRoute requiredRole="admin">
                <CreateBlog />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/blog/edit/:id" 
            element={
              <ProtectedRoute requiredRole="admin">
                <EditBlog />
              </ProtectedRoute>
            } 
          />
          
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App;

