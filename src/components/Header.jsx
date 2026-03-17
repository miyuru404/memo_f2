import { Link } from "react-router-dom"; // Import Link for routing
import { motion } from "framer-motion"; // ✅ Added for animation
import Navbar from "./Navbar";

const Header = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center w-full overflow-hidden"
      style={{ backgroundImage: "url('/sltbackground1.jpg')" }} // Ensure the image path is correct
      id="Header"
    >
      <Navbar />
      <div className="text-center w-full">
        <motion.h1
          className="text-4xl md:text-5xl text-white font-bold"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Welcome to SLT Mobitel
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl text-white mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          Welcome to SLT Mobitel Memo Creator – a smart, secure, and efficient
          solution for <br />
          digital memo creation, signing, and approval <br />
          with real-time tracking. Simplify your workflow today!
        </motion.p>

        <div className="container mx-auto py-4 px-6 md:px-20 lg:px-20 text-white">
          {/* Flexbox for centering the grid */}
          <div className="flex justify-center mt-16">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 1 }}
            >
              {/* New Memo - Document Add */}
              <Link
                to="/new-memo"
                className="bg-blue-400 p-4 rounded-lg shadow-lg text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="text-4xl mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="h-8 w-8 mx-auto"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-4">New Memo</h3>
              </Link>

              {/* My Memo - Folder */}
              <Link
                to="/my-memo"
                className="bg-blue-500 p-4 rounded-lg shadow-lg text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="text-4xl mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="h-8 w-8 mx-auto"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V8a2 2 0 00-2-2h-6l-2-2H10a2 2 0 00-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-4">My Memo</h3>
              </Link>

              {/* My Actions - Clipboard List */}
              <Link
                to="/my-actions"
                className="bg-blue-800 p-4 rounded-lg shadow-lg text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="text-4xl mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="h-8 w-8 mx-auto"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 6h4M10 12h4m-4 6h4M19 4H5a2 2 0 00-2 2v16a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-4">My Actions</h3>
              </Link>

              {/* Forwarded Memo - Arrow Circle Right */}
              <Link
                to="/forwarded-memo"
                className="bg-blue-800 p-4 rounded-lg shadow-lg text-center transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="text-4xl mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="h-8 w-8 mx-auto"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 7l5 5-5 5M6 7l5 5-5 5"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold mb-4">Forwarded Memo</h3>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
