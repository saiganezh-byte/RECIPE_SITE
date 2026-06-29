import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-emerald-600 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-white text-2xl font-extrabold tracking-wide">
           Recipe Heaven
        </Link>

        <div className="space-x-6 font-medium">
          <Link to="/" className="text-white hover:text-emerald-200 transition-colors">
            Home
          </Link>
          <Link to="/favorites" className="text-white hover:text-emerald-200 transition-colors">
            Favorites
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
