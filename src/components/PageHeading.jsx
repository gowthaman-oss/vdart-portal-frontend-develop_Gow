import React from 'react';

const PageHeading = ({ pageData }) => {
  return (
    <div className="flex items-center gap-4 mb-2">
      <span className={`text-3xl rounded-full p-2 ${pageData.bgColor || 'bg-indigo-100'} ${pageData.textColor || 'text-indigo-600'}`}> 
        {pageData.icon}
      </span>
      <div>
        <h1 className="text-2xl font-bold">{pageData.title}</h1>
        {pageData.subtitle && (
          <div className="text-gray-500 text-sm">{pageData.subtitle}</div>
        )}
      </div>
    </div>
  );
};

export default PageHeading;
