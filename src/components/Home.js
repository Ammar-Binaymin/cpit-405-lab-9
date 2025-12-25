import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const API_KEY = 'e4d0138ea01941a1b35e78f3e0cb7ca8';
const API_BASE_URL = 'https://api.spoonacular.com/recipes';

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) {
      return;
    }

    setLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const url = `${API_BASE_URL}/complexSearch?apiKey=${API_KEY}&query=${encodeURIComponent(searchQuery)}&number=12`;
      console.log('Fetching from:', url);
      
      const response = await fetch(url);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('API Response:', data);
      
      if (data.results && Array.isArray(data.results)) {
        setRecipes(data.results);
      } else {
        setRecipes([]);
      }
    } catch (err) {
      console.error('Search error details:', err);
      setError(err.message || 'An error occurred while searching for recipes. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <h1>Recipe Search</h1>
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          className="search-input"
          placeholder="Search for recipes (e.g., pasta, chicken, dessert)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <div className="error">Error: {error}</div>}

      {loading && <div className="loading">Loading recipes...</div>}

      {!loading && recipes.length === 0 && !error && (
        <div className="no-results">
          Enter a search term above to find delicious recipes!
        </div>
      )}

      {!loading && recipes.length > 0 && (
        <div className="recipes-grid">
          {recipes.map((recipe) => (
            <Link
              key={recipe.id}
              to={`/recipe/${recipe.id}`}
              className="recipe-card"
            >
              <img
                src={recipe.image || 'https://via.placeholder.com/300x200?text=No+Image'}
                alt={recipe.title}
                className="recipe-image"
              />
              <div className="recipe-card-content">
                <h3 className="recipe-card-title">{recipe.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;

