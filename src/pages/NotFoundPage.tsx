import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

const NotFoundPage = () => {
  const navigate = useNavigate();

  // Add fade-in animation on mount
  useEffect(() => {
    const container = document.getElementById('not-found-container');
    if (container) {
      container.style.opacity = '0';
      setTimeout(() => {
        container.style.transition = 'opacity 0.5s ease-in';
        container.style.opacity = '1';
      }, 100);
    }
  }, []);

  return (
    <div
      id="not-found-container"
      className="min-h-screen flex items-center justify-center bg-gray-50 px-4"
    >
      <div className="text-center space-y-6 max-w-md">
        <h1 className="text-6xl font-bold text-gray-900">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700">
          Page Not Found
        </h2>
        <p className="text-gray-500">
          Oops! It looks like the page you're looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;