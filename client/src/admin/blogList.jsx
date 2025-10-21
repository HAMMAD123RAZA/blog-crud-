// components/BlogList.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCurrentUser, getCookie } from '../../utils/cookie';

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = getCurrentUser();
  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await fetch('http://localhost:8000/blog/getAll');
      const data = await response.json();
      setBlogs(data.data || []);
    } catch (error) {
      setError('Failed to fetch blogs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;

    const token = getCookie('token');
    
    try {
      const response = await fetch(`http://localhost:8000/blog/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data.success) {
        setBlogs(blogs.filter(blog => blog._id !== id));
        alert('Blog deleted successfully!');
      } else {
        alert(data.message || 'Failed to delete blog');
      }
    } catch (error) {
      alert('Error deleting blog');
    }
  };

  if (loading) return <div className="text-center p-8">Loading blogs...</div>;
  if (error) return <div className="text-red-500 text-center p-8">{error}</div>;

  return (
    <div className="container mx-auto p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Welcome {isAdmin?"Admin":"User"}</h1>
        {isAdmin && (
          <Link 
            to="/blog/create" 
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Create New Blog
          </Link>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog) => (
          <div key={blog._id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>
            <p className="text-gray-600 mb-2 line-clamp-3">{blog.desc}</p>
            <p className="text-sm text-gray-500 mb-4">By: {blog.author}</p>
            
            <div className="flex gap-2">
              <Link 
                to={`/blog/${blog._id}`}
                className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
              >
                Read More
              </Link>
              
              {isAdmin && (
                <>
                  <Link 
                    to={`/blog/edit/${blog._id}`}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(blog._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {blogs.length === 0 && (
        <p className="text-center text-gray-500 mt-8">No blogs found</p>
      )}
    </div>
  );
};

export default BlogList;
