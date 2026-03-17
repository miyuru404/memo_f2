import { useEffect, useState } from "react";
import SingleMemo from "./SingleMemo"; // Ensure this path is correct

const MyMemo = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState("");
  const [showModel, setShowModel] = useState(false);
  const [selectedMemo, setSelectedMemo] = useState(null);

  useEffect(() => {
    const fetchData = async (retryCount = 3) => {
      try {
        const response = await fetch(
          "http://localhost:8080/MemoCreator/myMemos"
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const result = await response.json();
        setData(result);
        setError("");
      } catch (error) {
        if (retryCount > 0) {
          setTimeout(() => fetchData(retryCount - 1), 1000);
        } else {
          setError("Failed to fetch data. Please try again later.");
          console.error("Error fetching data:", error);
        }
      }
    };

    fetchData();
  }, []);

  return (
    <div
      className="flex flex-col justify-between min-h-screen bg-cover bg-center p-6 overflow-auto"
      style={{ backgroundImage: "url('/sltb6.jpg')" }} // Ensure the image path is correct
      id="Header"
    >
      <div className="container overflow-x-auto mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4 mt-12 text-white">
          <center>Memo Table</center>
        </h2>
        {/* Display error message */}
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <table className="min-w-full table-auto bg-white border-collapse border-gray-300">
          <thead>
            <tr className="bg-blue-400">
              <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                ID
              </th>
              <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                Comments
              </th>
              <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                Created Date
              </th>
              <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                Description
              </th>
              <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                Subject
              </th>
              <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((memo) => (
              <tr key={memo.id} className="hover:bg-gray-400">
                <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                  {memo.id}
                </td>
                <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                  {memo.comments?.replace(/^"|"$/g, "")}
                </td>
                <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                  {new Date(memo.createdDate).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                  {memo.description?.replace(/^"|"$/g, "")}
                </td>
                <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                  {memo.subject?.replace(/^"|"$/g, "")}
                </td>
                <td className="px-6 py-4 border bg-blue-200 text-center text-sm flex justify-center gap-2">
                  <button
                    onClick={() => {
                      setSelectedMemo(memo);
                      setShowModel(true);
                    }}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-xs"
                  >
                    View
                  </button>
                  <button
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-xs"
                    onClick={() => alert(`Deleting memo ID ${memo.id}`)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModel && (
        <SingleMemo memo={selectedMemo} onClose={() => setShowModel(false)} />
      )}

      <footer className="text-center text-sm text-white mt-auto">
        <p>&copy; 2025 SLTMobitel Digital Platforms. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MyMemo;
