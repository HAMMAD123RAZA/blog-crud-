import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { CardUi } from './CardUi';
import { LoadingScreen } from './LoadingScreen';



const Card = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      console.log('🔄 Starting data fetch...');
      setLoading(true);
      
      try {
        const apiData = await axios.get('http://localhost:8000/blog/getAll');
        console.log('✅ API Response:', apiData.data);
        
        const fetchedData = Array.isArray(apiData.data) 
          ? apiData.data 
          : apiData.data.data || [];
        
        console.log('📦 Processed data:', fetchedData);
        console.log('📊 Data length:', fetchedData.length);
        
        setData(fetchedData);
        setError(null);
      } catch (error) {
        console.error('❌ Error fetching data:', error);
        setError(error.message);
      } finally {
        setLoading(false);
        console.log('✅ Loading complete');
      }
    };

    getData();
  }, []);

  const cardSlice = data?.slice(0, 9) || [];
  
  console.log('🎴 Cards to render:', cardSlice.length);

  if (loading) {
    console.log('⏳ Showing loading screen');
    return <LoadingScreen />;
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-10">
        <h2 className="text-2xl font-bold mb-2">Error Loading Data</h2>
        <p>{error}</p>
      </div>
    );
  }

  if (cardSlice.length === 0) {
    return (
      <div className="text-center text-white py-10">
        <h2 className="text-2xl font-bold mb-2">No Cards Available</h2>
        <p>Check the console for data structure</p>
      </div>
    );
  }

  return (
    <div className="grid px-6 md:px-4 grid-cols-1 md:grid-cols-3 my-10 gap-4">
      {cardSlice.map((card, index) => (
        <CardUi
          card={card} 
          key={card.id || index} 
          id={card._id || index} 
        />
      ))}
    </div>
  );
};

export default Card

