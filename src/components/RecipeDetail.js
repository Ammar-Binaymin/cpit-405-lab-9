import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

const API_KEY = 'e4d0138ea01941a1b35e78f3e0cb7ca8';
const API_BASE_URL = 'https://api.spoonacular.com/recipes';

function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      setLoading(true);
      setError(null);

      try {
        const url = `${API_BASE_URL}/${id}/information?apiKey=${API_KEY}`;
        console.log('Fetching recipe from:', url);
        
        const response = await fetch(url);

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('Recipe data received:', data);
        setRecipe(data);
      } catch (err) {
        console.error('Recipe fetch error details:', err);
        setError(err.message || 'An error occurred while fetching recipe details. Please check your API key and try again.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchRecipe();
    }
  }, [id]);

  if (loading) {
    return <div className="loading">Loading recipe details...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!recipe) {
    return <div className="no-results">Recipe not found</div>;
  }

  // Format the description with bold text for key information
  const formatDescription = (text) => {
    if (!text) return '';
    
    // Extract key metrics if available
    const calories = recipe.nutrition?.nutrients?.find(n => n.name === 'Calories')?.amount || recipe.nutrition?.calories;
    const protein = recipe.nutrition?.nutrients?.find(n => n.name === 'Protein')?.amount;
    const fat = recipe.nutrition?.nutrients?.find(n => n.name === 'Fat')?.amount;
    
    // If we have nutrition data, enhance the description
    let enhancedText = text;
    
    if (calories || protein || fat) {
      const nutritionInfo = [];
      if (calories) nutritionInfo.push(`${Math.round(calories)} calories`);
      if (protein) nutritionInfo.push(`${Math.round(protein)}g of protein`);
      if (fat) nutritionInfo.push(`${Math.round(fat)}g of fat`);
      
      if (nutritionInfo.length > 0) {
        enhancedText = `One serving contains **${nutritionInfo.join(', ')}.** ` + text;
      }
    }
    
    // Replace markdown-style bold with HTML
    return enhancedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  };

  return (
    <div className="recipe-detail">
      <h1 className="recipe-title">{recipe.title}</h1>
      
      {recipe.image && (
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-image-large"
        />
      )}

      {recipe.summary && (
        <div
          className="recipe-description"
          dangerouslySetInnerHTML={{ __html: formatDescription(recipe.summary) }}
        />
      )}

      {recipe.extendedIngredients && recipe.extendedIngredients.length > 0 && (
        <div className="ingredients-section">
          <h2 className="section-title">Ingredients</h2>
          <ul className="ingredients-list">
            {recipe.extendedIngredients.map((ingredient, index) => (
              <li key={index}>
                {ingredient.original || `${ingredient.amount} ${ingredient.unit} ${ingredient.name}`}
              </li>
            ))}
          </ul>
        </div>
      )}

      {recipe.instructions && (
        <div className="instructions-section">
          <h2 className="section-title">Instructions</h2>
          <ol className="instructions-list">
            {recipe.instructions
              .split(/\d+\./)
              .filter(step => step.trim())
              .map((step, index) => (
                <li key={index}>{step.trim()}</li>
              ))}
          </ol>
        </div>
      )}

      {recipe.analyzedInstructions && recipe.analyzedInstructions.length > 0 && (
        <div className="instructions-section">
          <h2 className="section-title">Instructions</h2>
          <ol className="instructions-list">
            {recipe.analyzedInstructions[0].steps.map((step) => (
              <li key={step.number}>{step.step}</li>
            ))}
          </ol>
        </div>
      )}

      {(!recipe.instructions && (!recipe.analyzedInstructions || recipe.analyzedInstructions.length === 0)) && (
        <div className="instructions-section">
          <h2 className="section-title">Instructions</h2>
          <p>Instructions not available for this recipe.</p>
        </div>
      )}
    </div>
  );
}

export default RecipeDetail;

