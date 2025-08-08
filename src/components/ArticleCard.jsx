import { useState, useRef, useEffect } from 'react';
import { FiMoreVertical } from 'react-icons/fi';

const ArticleCard = ({ article, onDelete, onEdit }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <li className="rounded-xl border border-base-300 overflow-hidden transition-transform transform hover:-translate-y-1 m-4">
      {article.imageUrl && (
        <img src={article.imageUrl} alt={article.title} className="w-full h-44 object-cover" />
      )}
      <div className="p-5 md:p-6 lg:p-7">
        <div className="flex justify-between items-start mb-3 md:mb-4">
          <div className="flex items-center">
            {article.authorImageUrl && (
              <img
                src={article.authorImageUrl}
                alt={article.author}
                className="w-9 h-9 rounded-full mr-3"
              />
            )}
            <div>
              <p className="font-semibold text-base-content text-[1rem]">{article.author}</p>
              <p className="text-sm text-base-content">
                {new Date(article.date).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-500 hover:text-gray-700 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <FiMoreVertical className="h-6 w-6" />
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-20 border">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onEdit();
                    setIsMenuOpen(false);
                  }}
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Edit
                </a>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onDelete();
                    setIsMenuOpen(false);
                  }}
                  className="block px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                >
                  Delete
                </a>
              </div>
            )}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-2 text-base-content">{article.title}</h2>

        {/* Regions */}
        {article.regions && article.regions.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {article.regions.map((region, idx) => (
              <span
                key={idx}
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {region}
              </span>
            ))}
          </div>
        )}

        {/* Tags */}
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {article.tags.map((tag, index) => (
              <span
                key={index}
                className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* RENDER RICH TEXT */}
        {article.description && (
          <div
            className="prose prose-sm max-w-none text-base-content mb-3"
            dangerouslySetInnerHTML={{ __html: article.description }}
          />
        )}
      </div>
    </li>
  );
};

export default ArticleCard;
