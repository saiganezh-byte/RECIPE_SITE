import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getRecipeDetails } from "../services/api";

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await getRecipeDetails(id);
        setRecipe(data);
        
        
        const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
        const exists = savedFavorites.some((item) => item.id === data.id);
        setIsFavorite(exists);
      } catch (err) {
        setError("Failed to load recipe details.",err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const toggleFavorite = () => {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    
    if (isFavorite) {
      
      const updated = savedFavorites.filter((item) => item.id !== recipe.id);
      localStorage.setItem("favorites", JSON.stringify(updated));
      setIsFavorite(false);
    } else {
      
      const newFavorite = {
        id: recipe.id,
        title: recipe.title,
        image: recipe.image,
        readyInMinutes: recipe.readyInMinutes,
      };
      savedFavorites.push(newFavorite);
      localStorage.setItem("favorites", JSON.stringify(savedFavorites));
      setIsFavorite(true);
    }
  };

  if (loading) return <p className="text-center mt-10 text-gray-600 text-lg">Gathering ingredients...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
  if (!recipe) return <p className="text-center mt-10 text-gray-500">Recipe not found.</p>;

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      
      <Link to="/" className="text-emerald-600 font-medium hover:underline inline-block mb-6">
        ← Back to Browse
      </Link>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-[400px] object-cover"
        />

        <div className="p-6 md:p-8">
          
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 border-b pb-6">
            <div>
              <h1 className="text-3xl font-extrabold text-gray-800 mb-2">{recipe.title}</h1>
              <div className="flex gap-4 text-sm text-gray-500">
                <span> {recipe.readyInMinutes} Mins</span>
                <span> Servings: {recipe.servings}</span>
              </div>
            </div>

          
            <button
              onClick={toggleFavorite}
              className={`px-5 py-2.5 rounded-xl font-semibold border transition-all ${
                isFavorite 
                  ? "bg-red-500 border-red-500 text-white hover:bg-red-600" 
                  : "border-gray-300 text-gray-700 hover:bg-gray-50"
              }`}
            >
              {isFavorite ? "❤️ Favorited" : "🖤 Add to Favorites"}
            </button>
          </div>

          
          <div className="grid md:grid-cols-3 gap-8 mt-6">
            
            
            <div className="md:col-span-1">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Ingredients</h2>
              <ul className="space-y-2.5">
                {recipe.extendedIngredients?.map((ing) => (
                  <li key={ing.id} className="text-gray-600 flex items-start gap-2 text-sm">
                    <span className="text-emerald-500 mt-1">•</span>
                    <span>{ing.original}</span>
                  </li>
                ))}
              </ul>
            </div>

          
            <div className="md:col-span-2">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Instructions</h2>
              {recipe.analyzedInstructions?.[0]?.steps ? (
                <ol className="space-y-4">
                  {recipe.analyzedInstructions[0].steps.map((step) => (
                    <li key={step.number} className="flex gap-4">
                      <span className="flex-shrink-0 flex items-center justify-center bg-cyan-100 text-cyan-700 font-bold h-7 w-7 rounded-full text-sm">
                        {step.number}
                      </span>
                      <p className="text-gray-600 text-sm md:text-base pt-0.5">{step.step}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                
                <p 
                  className="text-gray-600 leading-relaxed text-sm"
                  dangerouslySetInnerHTML={{ __html: recipe.instructions || "No custom instructions provided." }}
                />
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}


export default RecipeDetails;