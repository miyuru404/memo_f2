import React, { useState, useEffect } from "react";
import axios from "axios"; // Import Axios
import { CheckSquare, LineChart, Share } from "lucide-react";
import SignatureCanvas from "react-signature-canvas";
import PdfViewerWithCoordinates from "./PdfViewWithCoordinates";

const MyActions = () => {
  // State to hold API data
  const [memosData, setMemosData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isPdfViewerOpen, setIsPdfViewerOpen] = useState(false); // New state for the PDF viewer modal

  // State to keep track of which memos to display (pending or completed)
  const [activeTab, setActiveTab] = useState("pending");
  const [filteredMemos, setFilteredMemos] = useState([]);

  // State for modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCheckSquareModalOpen, setIsCheckSquareModalOpen] = useState(false); // New state for the checkSquare modal
  const [isTableVisible, setIsTableVisible] = useState(false);
  // const [viewMemoUrl, setViewMemoUrl] = useState(null);
  const [selectedMemoForEmail, setSelectedMemoForEmail] = useState(null);

  // Signature Canvas ref
  const signaturePad = React.useRef(null);

  // State for capturing email, subject, and body input from the modal
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  // const [selectedCoordinates, setSelectedCoordinates] = useState(null);

  const [pdfData, setPdfData] = useState(null); // State to store the PDF data
  const [selectedCoordinates, setSelectedCoordinates] = useState(null); // To store x, y, and pageNumber
  const [signature, setSignature] = useState(null); // To store the signature
  const [comment, setComment] = useState(""); // To store the comment

  // Function to handle tab switch
  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
  };

  // Function to open the modal for "checkSquare"
  const openCheckSquareModal = () => {
    setIsCheckSquareModalOpen(true);
  };

  // Function to clear the signature pad
  const clearSignature = () => {
    signaturePad.current.clear();
  };

  // Function to open the share modal with memo details
  const openShareModal = (memo) => {
    setSelectedMemoForEmail(memo);
    setEmail("");
    setSubject(`Memo: ${memo?.memo?.downloadUrl || "No URL available"}`); // Set subject from memo
    setBody(""); // Include download URL in body
    setIsModalOpen(true);
  };

  // Function to close the modal
  const closeModal = () => {
    setIsTableVisible(false); // Close the table modal
    setIsModalOpen(false);
    setIsCheckSquareModalOpen(false); // Close the "checkSquare" modal
    setSelectedMemoForEmail(null);
  };

  // Function to send email via the backend
  const sendEmail = async () => {
    try {
      setIsSubmitting(true);
      const response = await axios.post("http://localhost:8080/email/send", {
        email: email,
        comment: body,
        subject: subject, // Include subject in the request body
      });
      alert(response.data); // Success message
      closeModal(); // Close the modal after email is sent
    } catch (error) {
      console.error("There was an error sending the email:", error);
      alert("Error sending email");
    } finally {
      setIsSubmitting(false);
    }
  };

  const showTable = () => {
    setIsTableVisible(true);
  };

  // Function to open the memo in a new tab
  const handleViewMemo = (downloadUrl) => {
    window.open(downloadUrl, "_blank");
  };

  const fetchPdf = async (memoId) => {
    try {
      const response = await axios.get(`http://localhost:8080/pdf/${memoId}`, {
        responseType: "blob", // Ensure the response is treated as a binary file
      });
      const pdfBlob = new Blob([response.data], { type: "application/pdf" }); // Create a Blob with the correct MIME type
      const pdfUrl = URL.createObjectURL(pdfBlob); // Create a URL for the PDF blob
      setPdfData(pdfUrl); // Store the PDF URL in state
      setIsPdfViewerOpen(true); // Open the modal
    } catch (error) {
      console.error("Error fetching PDF:", error);
      alert("Failed to fetch the PDF.");
    }
  };

  const handleExecute = async (memoId) => {
    if (!selectedCoordinates || !signature || !pdfData || !comment) {
      alert(
        "Please ensure all fields are filled: location, signature, comment, and PDF."
      );
      return;
    }

    try {
      const formData = new FormData();
      formData.append("x", selectedCoordinates.x); // X coordinate
      formData.append("y", selectedCoordinates.y); // Y coordinate
      formData.append("pageNumber", selectedCoordinates.pageNumber); // Page number
      formData.append("comment", comment); // Comment
      formData.append("booleanValue", true); // Boolean value
      formData.append("image", dataURLtoBlob(signature)); // Signature as Blob
      formData.append("pdf", await fetch(pdfData).then((res) => res.blob())); // Updated PDF as Blob

      const response = await axios.post(
        `http://localhost:8080/MemoCreator/${memoId}/status`, // Pass memoId to the endpoint
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // Handle the response (e.g., open the updated PDF in a new tab)
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");

      alert("Details submitted successfully!");
      setIsCheckSquareModalOpen(false); // Close the modal
      setSelectedCoordinates(null);
      setSignature(null);
      setComment("");
    } catch (error) {
      console.error("Error submitting details:", error);
      alert("Failed to submit details.");
    }
  };

  const handleAddSignature = async () => {
    if (!selectedCoordinates || !signature || !pdfData) {
      alert(
        "Please select a location, draw a signature, and ensure the PDF is loaded."
      );
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", dataURLtoBlob(signature)); // Convert signature to Blob
      formData.append("pdf", await fetch(pdfData).then((res) => res.blob())); // Fetch the PDF Blob
      formData.append("pageNumber", selectedCoordinates.pageNumber);
      formData.append("x", selectedCoordinates.x);
      formData.append("y", selectedCoordinates.y);

      const response = await axios.post(
        "http://localhost:8080/pdf/uploadImage",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          responseType: "blob", // Ensure the response is treated as a binary file
        }
      );

      // Handle the response (e.g., download the updated PDF)
      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
      // const link = document.createElement("a");
      // link.href = url;
      // link.download = "updated.pdf";
      // link.click();

      // alert("Signature added successfully!");
      // setIsCheckSquareModalOpen(false); // Close the modal
      // setSelectedCoordinates(null);
      // setSignature(null);
      // setComment("");
    } catch (error) {
      console.error("Error adding signature:", error);
      alert("Failed to add signature.");
    }
  };

  // Helper function to convert a data URL to a Blob
  const dataURLtoBlob = (dataURL) => {
    const [header, base64] = dataURL.split(",");
    const mime = header.match(/:(.*?);/)[1];
    const binary = atob(base64);
    const array = [];
    for (let i = 0; i < binary.length; i++) {
      array.push(binary.charCodeAt(i));
    }
    return new Blob([new Uint8Array(array)], { type: mime });
  };

  // Fetch memos data from the API
  useEffect(() => {
    const fetchMemos = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          "http://localhost:8080/MemoCreator/myActions"
        );
        setMemosData(response.data);
      } catch (err) {
        setError(err.message || "Failed to fetch memos");
      } finally {
        setLoading(false);
      }
    };

    fetchMemos();
  }, []); // Fetch data once on component mount

  // Filter memos based on the active tab
  useEffect(() => {
    if (memosData) {
      if (activeTab === "pending") {
        setFilteredMemos(
          memosData.filter((memo) => memo.userStatus === "PENDING")
        );
      } else if (activeTab === "completed") {
        // Assuming the completed status is "COMPLETED" - adjust if different
        setFilteredMemos(
          memosData.filter((memo) => memo.userStatus === "COMPLETED")
        );
      }
    }
  }, [activeTab, memosData]);

  if (loading) {
    return <div className="text-center mt-10">Loading memos...</div>;
  }

  if (error) {
    return <div className="text-center mt-10 text-red-500">Error: {error}</div>;
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: 'url("/slt8.jpg")' }}
    >
      <div
        className={`min-h-screen  p-6 pt-24 ${
          isModalOpen || isCheckSquareModalOpen || isTableVisible
            ? "blur-sm"
            : ""
        }`}
      >
        <div className="w-auto mx-auto shadow-lg rounded-lg p-6 flex flex-col">
          <h1 className="text-3xl font-bold text-white text-center mb-6">
            My Actions
          </h1>
          <div className="flex justify-center text-xl space-x-10 mb-6">
            {/* Pending Button */}
            <button
              className={`font-semibold pb-1 ${
                activeTab === "pending"
                  ? "text-yellow-600 border-b-2 border-yellow-600"
                  : "text-white"
              }`}
              onClick={() => handleTabSwitch("pending")}
            >
              Pending
            </button>
            {/* Completed Button */}
            <button
              className={`font-semibold pb-1 ${
                activeTab === "completed"
                  ? "text-yellow-600 border-b-2 border-yellow-600"
                  : "text-white"
              }`}
              onClick={() => handleTabSwitch("completed")}
            >
              Completed
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto border-collapse mb-8">
              <thead>
                <tr className="bg-blue-300">
                  <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                    Subject
                  </th>
                  <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                    Creator
                  </th>
                  <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                    Created Date
                  </th>
                  <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                    Description
                  </th>
                  <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                    View
                  </th>
                  <th className="px-6 py-3 border text-center text-sm font-medium text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMemos.map((memo) => (
                  <tr key={memo.id} className="hover:bg-gray-400">
                    <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                      {memo.memo ? memo.memo.subject : "No Subject"}
                    </td>
                    <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                      {memo.memo ? memo.memo.memoCreator : "N/A"}
                    </td>
                    <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                      {memo.memo ? memo.memo.createdDate : "N/A"}
                    </td>
                    <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                      {memo.memo ? memo.memo.description : "N/A"}
                    </td>
                    <td className="px-6 py-4 border bg-blue-200 text-center text-sm">
                      {memo.memo && memo.memo.downloadUrl ? (
                        <button
                          className="text-blue-500 hover:text-blue-700 underline"
                          onClick={() => handleViewMemo(memo.memo.downloadUrl)}
                        >
                          View Memo
                        </button>
                      ) : (
                        "N/A"
                      )}
                    </td>
                    <td className="px-6 py-4 border bg-blue-200">
                      <div className="flex justify-center items-center space-x-4">
                        {/* Icons in Actions */}
                        <button
                          className="text-blue-600 hover:text-blue-800"
                          onClick={showTable}
                        >
                          <LineChart size={20} />
                        </button>
                        <button
                          className="text-green-500 hover:text-green-700"
                          onClick={() => fetchPdf(memo.id)} // Pass the memo ID to fetch the PDF
                        >
                          <CheckSquare size={20} />
                        </button>
                        <button
                          className="text-gray-500 hover:text-gray-700"
                          onClick={() => openShareModal(memo)} // Pass the memo object
                        >
                          <Share size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-auto text-center text-sm text-white">
            <p>
              &copy; 2025 SLTMobitel Digital Platforms. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Table Modal for LineChart */}
      {isTableVisible && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-20">
          <div className="bg-white p-6 rounded-lg w-120 shadow-lg">
            <h2 className="text-xl font-bold text-blue-700 mb-4">
              Process Stages
            </h2>
            <table className="min-w-full border-collapse">
              <thead>
                <tr>
                  <th className="px-4 py-2 text-left bg-gray-200 border border-gray-300">
                    Stage Number
                  </th>
                  <th className="px-4 py-2 text-left bg-gray-200 border border-gray-300">
                    Assignee
                  </th>
                  <th className="px-4 py-2 text-left bg-gray-200 border border-gray-300">
                    Comment
                  </th>
                  <th className="px-4 py-2 text-left bg-gray-200 border border-gray-300">
                    Action
                  </th>
                  <th className="px-4 py-2 text-left bg-gray-200 border border-gray-300">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Sample Data */}
                <tr className="border-b">
                  <td className="px-4 py-2 border border-gray-300">1</td>
                  <td className="px-4 py-2 border border-gray-300">John Doe</td>
                  <td className="px-4 py-2 border border-gray-300">
                    Task started
                  </td>
                  <td className="px-4 py-2 border border-gray-300">Review</td>
                  <td className="px-4 py-2 border border-gray-300">
                    In Progress
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="px-4 py-2 border border-gray-300">2</td>
                  <td className="px-4 py-2 border border-gray-300">
                    Jane Smith
                  </td>
                  <td className="px-4 py-2 border border-gray-300">
                    Initial Review
                  </td>
                  <td className="px-4 py-2 border border-gray-300">Approve</td>
                  <td className="px-4 py-2 border border-gray-300">
                    Completed
                  </td>
                </tr>
                {/* Add more rows here as needed */}
              </tbody>
            </table>
            <div className="flex justify-end mt-4">
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                onClick={closeModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Share */}
      {isModalOpen && selectedMemoForEmail && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-10">
          <div className="bg-white p-6 rounded-lg w-96 mt-16">
            <h2 className="text-xl font-bold text-blue-700 mb-4">
              Forward Memo
            </h2>
            <div>
              <label className="block text-gray-700">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)} // Capture email input
              />
            </div>
            <div className="mt-2">
              <label className="block text-gray-700">Subject</label>
              <input
                type="text"
                className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
                placeholder="Enter subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)} // Capture subject input
              />
            </div>
            <div className="mt-4">
              <label className="block text-gray-700">Body</label>
              <textarea
                className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
                rows="2"
                placeholder="Enter body text"
                value={body}
                onChange={(e) => setBody(e.target.value)} // Capture body input
              ></textarea>
            </div>
            <div className="flex justify-end mt-4">
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                onClick={sendEmail} // Trigger email sending
                disabled={isSubmitting} // Disable button while submitting
              >
                {isSubmitting ? "Sending..." : "Forward"}
              </button>
              <button
                className="ml-2 text-gray-500 hover:text-gray-700"
                onClick={closeModal}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PDF Viewer Modal */}
      {isPdfViewerOpen && pdfData && (
        <div className="fixed w-full inset-0 bg-black bg-opacity-50 flex justify-center items-center z-10">
          <PdfViewerWithCoordinates
            pdfData={pdfData}
            onClose={(coordinates) => {
              setIsPdfViewerOpen(false); // Close the PDF viewer modal
              if (coordinates) {
                setSelectedCoordinates(coordinates); // Save the coordinates
                setIsCheckSquareModalOpen(true); // Open the next modal
              }
            }}
            onSelectCoordinates={(coordinates) =>
              setSelectedCoordinates(coordinates)
            }
          />
        </div>
      )}

      {/* Modal for "CheckSquare" Action */}
      {isCheckSquareModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-10">
          <div className="bg-white p-6 rounded-lg w-96 mt-16">
            <h2 className="text-xl font-bold text-blue-700 mb-4">Propose</h2>
            <h3 className="text-xl font-bold text-blue-700 mb-4">
              Add Details
            </h3>
            <div className="mt-4">
              <p>
                Selected Coordinates: X: {selectedCoordinates?.x}, Y:{" "}
                {selectedCoordinates?.y}, Page:{" "}
                {selectedCoordinates?.pageNumber}
              </p>
            </div>
            <div className="mt-4">
              <label className="block text-gray-700">Comments</label>
              <textarea
                className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-md"
                rows="4"
                placeholder="Enter comments"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              ></textarea>
            </div>
            <div className="mt-4">
              <label className="block text-gray-700">Signature</label>
              <div className="border-dashed border-2 p-4 mt-2 rounded-2xl">
                <SignatureCanvas
                  ref={signaturePad}
                  penColor="black"
                  canvasProps={{
                    width: "100%",
                    height: 100,
                    className: "signature-canvas",
                    style: { borderRadius: "12px" },
                  }}
                  onEnd={() => setSignature(signaturePad.current.toDataURL())} // Save signature as a data URL
                />
              </div>
              <button
                className="bg-blue-500 mt-4 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                onClick={handleAddSignature}
              >
                Add Signature
              </button>
              <button
                onClick={clearSignature} // Clear the signature pad
                className="ml-2 mt-4 text-gray-500 hover:text-gray-700"
              >
                Clear Signature
              </button>
            </div>
            <div className="flex justify-end mt-4">
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                onClick={handleExecute}
              >
                Propose
              </button>
              <button
                className="ml-2 text-gray-500 hover:text-gray-700"
                onClick={() => {
                  setIsCheckSquareModalOpen(false);
                  setPdfData(null);
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyActions;
