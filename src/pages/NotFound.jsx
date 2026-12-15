import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold text-orange-600">
        404
      </h1>

      <h2 className="text-2xl font-bold mt-3">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-2">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-5 bg-orange-600 text-white px-5 py-2 rounded-md"
      >
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;