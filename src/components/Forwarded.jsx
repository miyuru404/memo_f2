import React, { useState, useEffect } from "react";
import axios from "axios";

const Forwarded = () => {
  const [forwardedList, setForwardedList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchForwardedMemos = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          "http://localhost:8080/email/forwardMemos"
        );
        setForwardedList(response.data);
      } catch (err) {
        setError(err.message || "Failed to fetch forwarded memos");
      } finally {
        setLoading(false);
      }
    };

    fetchForwardedMemos();
  }, []);

  // ✅ Corrected delete handler function
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/email/delete/${id}`);
      setForwardedList((prevList) => prevList.filter((item) => item.id !== id));
    } catch (err) {
      alert("Failed to delete memo: " + (err.message || "Unknown error"));
    }
  };

  if (loading) {
    return <div className="text-center mt-10">Loading forwarded memos...</div>;
  }

  if (error) {
    return <div className="text-center mt-10 text-red-500">Error: {error}</div>;
  }

  return (
    <div
      className="min-h-screen bg-gray-100 p-6 pt-24 bg-cover bg-center"
      style={{ backgroundImage: 'url("/sltb2.jpeg")' }}
    >
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold text-blue-700 text-center">
          My Forward List
        </h1>

        {/* Forwarded Items */}
        <div className="mt-6">
          {forwardedList.length > 0 ? (
            <table className="min-w-full mt-2 border-t pt-2">
              <thead>
                <tr className="border-b">
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900">
                    Comment
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900">
                    Created Date
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900">
                    Email
                  </th>
                  <th className="px-4 py-4 text-left text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {forwardedList.map((item) => (
                  <tr key={item.id} className="border-b">
                    <td className="px-4 py-2 text-sm">{item.comment}</td>
                    <td className="px-4 py-2 text-sm">
                      {new Date(item.createdDate).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-2 text-sm">{item.email}</td>
                    <td className="px-4 py-2 text-sm">
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-gray-500">No forwarded memos.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Forwarded;
