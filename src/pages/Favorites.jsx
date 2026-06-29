import { useState } from "react";

function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem("favorites")) || [];
  });

  const removeFavorite = (id) => {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-2">Your Favorite Recipes</h1>
      
      {favorites.length === 0 ? (
        <p className="text-gray-500 text-center mt-10 text-lg">You haven't saved any favorites yet! Go find some food.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {favorites.map((recipe) => (
            <div key={recipe.id} className="bg-white rounded-xl shadow-lg p-4 flex flex-col justify-between">
              <div>
                <img 
                  src={recipe.image} 
                  alt={recipe.title} 
                  className="rounded-lg w-full h-48 object-cover mb-3"
                />
                <h2 className="font-bold text-lg text-gray-800 line-clamp-2">{recipe.title}</h2>
              </div>
              
              <button
                onClick={() => removeFavorite(recipe.id)}
                className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded-lg mt-4 w-full transition-colors"
              >
                Remove from Favorites
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;