import { useState, useEffect } from "react";
import { searchRecipes } from "../services/api";
import RecipeCard from "../components/RecipeCard";

function Home() { 
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  useEffect(() => {
    const fetchDefaultRecipes = async () => {
      setLoading(true);
      try {
        const data = await searchRecipes("pasta"); // Default initial search
        setRecipes(data);
      } catch (err) {
        setError("Could not load trending recipes.",err);
      } finally {
        setLoading(false);
      }
    };
    fetchDefaultRecipes();
  }, []);

  const handleSearch = async () => {
    if (search.trim() === "") return;
    setLoading(true);
    setError("");

    try {
      const data = await searchRecipes(search);
      setRecipes(data);
    } catch (err) {
      setRecipes([]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
    
      <div className="flex gap-3 max-w-2xl mx-auto mb-8">
        <input
          type="text"
          value={search}
          placeholder="Search recipes (e.g., pizza, chicken...)"
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          onClick={handleSearch}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 rounded-lg transition-colors"
        >
          Search
        </button>
      </div>

      
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {search ? `Search Results for "${search}"` : "Explore Popular Recipes"}
      </h2>

      {loading && <p className="mt-4 text-center text-gray-600">Loading delicious recipes...</p>}
      {error && <p className="mt-4 text-center text-red-600">{error}</p>}

      
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default Home;