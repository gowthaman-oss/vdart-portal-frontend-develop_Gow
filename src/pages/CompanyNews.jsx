import React, { useState, useEffect } from 'react';
import { FiFileText } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

// Assuming you have these components
import ArticleCard from '../components/ArticleCard';
import PageHeading from '../components/PageHeading';
const initialArticles = [
  {
    title: 'New Partnership with Acme Corp',
    description: 'We are thrilled to announce our new partnership with Acme Corp, a leader in the industry. This collaboration will bring exciting new opportunities for both companies.',
    link: '#',
    author: 'John Doe',
    date: '2024-07-28T10:00:00Z',
    imageUrl: 'https://placehold.co/600x400',
    authorImageUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    tags: ['partnership', 'business', 'growth']
  },
  {
    title: 'Q2 2025 Earnings Report',
    description: 'Our Q2 2025 earnings report is now available. We have exceeded our financial goals for the quarter, thanks to the hard work and dedication of our team.',
    link: '#',
    author: 'Jane Smith',
    date: '2024-07-27T15:30:00Z',
    imageUrl: 'https://placehold.co/600x400',
    authorImageUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    tags: ['finance', 'earnings', 'report']
  },
  {
    title: 'Annual Company Picnic',
    description: 'Join us for our annual company picnic on August 15th at Central Park. There will be food, games, and fun for the whole family. Please RSVP by August 1st.',
    link: '#',
    author: 'Community Team',
    date: '2024-07-26T12:00:00Z',
    imageUrl: 'https://placehold.co/600x400',
    authorImageUrl: 'https://randomuser.me/api/portraits/lego/5.jpg',
    tags: ['event', 'team', 'fun']
  },
];

const CompanyNews = () => {
  const [articles, setArticles] = useState(initialArticles);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch posts from localStorage and combine with initial articles
    const storedPosts = JSON.parse(localStorage.getItem('newsPosts') || '[]');
    setArticles([...storedPosts, ...initialArticles]);
  }, []); // The empty dependency array ensures this runs only once when the component mounts

  // This function is no longer needed since we are navigating to a new page
  // and the data is handled by localStorage
  // const addArticle = (article) => { ... };

  // Note: Your delete logic needs to be updated to also remove from localStorage
  const deleteArticle = (index) => {
    const updatedArticles = articles.filter((_, i) => i !== index);
    setArticles(updatedArticles);
    // You should also update localStorage here
    const savedArticles = JSON.parse(localStorage.getItem('newsPosts') || '[]');
    const articlesToSave = updatedArticles.filter(
      (article) => !initialArticles.includes(article)
    );
    localStorage.setItem('newsPosts', JSON.stringify(articlesToSave));
  };
  
  // You need to find the correct article based on a unique ID,
  // not just the title, to handle edits properly.
  // For now, we will remove this functionality.
  // const handleEdit = (article) => { ... }

  const filteredArticles = articles.filter(article =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    article.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pageData = {
    icon: <FiFileText size={32} />,
    title: 'Company News & Announcements',
    subtitle: 'Stay up to date with the latest company news, updates, and tips.',
    bgColor: 'bg-indigo-100',
    textColor: 'text-indigo-600',
  };
  
  const handleCreatePost = () => {
    navigate('/createpost'); // Navigate to the CreatePost page
  };

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex justify-between items-center">
            <PageHeading pageData={pageData} />
            <button
              onClick={handleCreatePost} // Use the new navigation handler
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              Create New Post
            </button>
          </div>
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full px-4 py-2 border border-base-300 rounded-lg"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article, index) => (
                <ArticleCard
                  key={index}
                  article={article}
                  onDelete={() => deleteArticle(index)}
                  // onEdit is not supported with this simple localStorage implementation
                />
              ))
            ) : (
              <p className="text-center text-base-content col-span-full">No articles found.</p>
            )}
          </ul>
        </div>
      </main>
    </div>
  );
};

export default CompanyNews;

 