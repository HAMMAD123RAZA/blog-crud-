import React from 'react';

export const CardUi = ({ card, id }) => {
  const { desc, title, date, description, author } = card;
  
  return (
    <a href={`/blog/${id}`} className="block group">
      <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white hover:shadow-2xl transition-all duration-300 ease-in-out transform group-hover:-translate-y-2 border border-gray-100">
        <div className="bg-linear-to-r from-gray-500 to-gray-800 px-6 py-4">
          <h3 className="font-bold text-xl text-white line-clamp-2 group-hover:text-gray-100 transition-colors duration-200">
            {title}
          </h3>
        </div>
        
        <div className="px-6 py-4">
          <p className="text-gray-600 text-base leading-relaxed line-clamp-3">
            {description?.substring(0, 134)}...
          </p>
        </div>
        
        <div className="px-6 pt-2 pb-4">
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="inline-block bg-gray-100 text-gray-800 rounded-full px-3 py-1 text-xs font-semibold hover:bg-gray-200 transition-colors duration-200">
              {desc}
            </span>
          </div>
          
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-linear-to-r from-gray-400 to-gray-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                {author?.charAt(0)?.toUpperCase() || 'A'}
              </div>
              <span className="ml-2 text-sm text-gray-600 font-medium">
                {author}
              </span>
            </div>
            <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
              {new Date(date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
        </div>
        
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600 font-semibold group-hover:text-gray-800 transition-colors duration-200">
              Read more
            </span>
            <svg 
              className="w-4 h-4 text-gray-500 transform group-hover:translate-x-1 transition-transform duration-200" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </a>
  );
};
