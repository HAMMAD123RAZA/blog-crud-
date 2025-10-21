import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../home/Navbar';
import { getCurrentUser } from '../../utils/cookie';

const DetailBlog = () => {
    const [Data, setData] = useState({});
    const { id } = useParams();
      const navigate = useNavigate();
  const user = getCurrentUser();


    const fetchBlogDetail = async () => {
        try {
            const api = await axios.get(`http://localhost:8000/blog/${id}`);
            setData(api.data.data);
            console.log("blog detail client :", api?.data?.data);
        } catch (error) {
            console.log("err fetching blog detail client:", error);
        }
    };

  useEffect(() => {
    if (!user ) {
      navigate('/login');
    }
  }, [user, navigate]);

    useEffect(() => {
        fetchBlogDetail();
    }, []);

    return (
        <>
        <Navbar/>
            <div className="min-h-screen text-white">

                <div className="w-full p-4">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-400 mb-4">
                        {Data?.title}
                    </h1>
                    <p className="text-base sm:text-lg text-gray-400 py-8">
                        Published on {new Date(Data?.date).toLocaleDateString()}
                    </p>
                </div>

                <div className="w-full p-3">
                    <p className="text-lg sm:text-xl text-gray-400 mb-8 leading-relaxed">
                        {Data?.desc}
                    </p>
                    <p>Author: {Data?.author}</p>

                </div>
            </div>
            </>
    );
};

export default DetailBlog;
