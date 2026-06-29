import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:scale-[1.02] transition-transform duration-200">
      <img
        src={recipe.image}
        alt={recipe.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">
        <h2 className="font-bold text-xl text-gray-800 line-clamp-1">{recipe.title}</h2>
        <p className="text-gray-500 mt-1"> Ready in {recipe.readyInMinutes || 30} mins</p>
        
        <Link 
          to={`/recipe/${recipe.id}`} 
          className="bg-cyan-500 hover:bg-cyan-600 text-white text-center font-semibold px-4 py-2 rounded-lg block mt-4 transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;