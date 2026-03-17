/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from "react";
import SignatureCanvas from "react-signature-canvas";
import axios from "axios";

const CreateMemo = () => {
  const [formData, setFormData] = useState({
    subject: "",
    description: "",
    comments: "",
    file: null,
  });
  const [signature, setSignature] = useState(null);
  const [progressionPath, setProgressionPath] = useState([]);
  const [errors, setErrors] = useState({});
  const [stage, setStage] = useState("");
  const [action, setAction] = useState("");
  const [selectedUser, setSelectedUser] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isFormBlurred, setIsFormBlurred] = useState(false);
  const signatureRef = useRef();

  const users = [
    { id: 1, name: "John Doe", profession: "Software Engineer" },
    { id: 2, name: "Jane Smith", profession: "Data Scientist" },
    { id: 3, name: "Alice Brown", profession: "Product Manager" },
  ];

  const actions = ["Approve", "Reject", "Review", "Forward"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({ ...prev, file: e.target.files[0] }));
  };

  const handleAddStage = () => {
    if (!stage || !action || !selectedUser) {
      setErrors((prev) => ({
        ...prev,
        progressionPath: "Please fill all fields before adding.",
      }));
      return;
    }

    const newStage = {
      stageNumber: parseInt(stage),
      action: action,
      userId: selectedUser,
      //   status: "PENDING",
    };

    const updatedPath = [...progressionPath, newStage].sort(
      (a, b) => a.stageNumber - b.stageNumber
    );

    setProgressionPath(updatedPath);
    setStage("");
    setAction("");
    setSelectedUser("");
  };

  const handleRemoveStage = (index) => {
    setProgressionPath((prev) => prev.filter((_, i) => i !== index));
  };

  const getUsernameById = (userId) => {
    console.log(userId);
    const user = users.find((user) => user.id == userId);
    return user ? user.name : "Unknown User";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    const newErrors = {};
    if (!formData.subject) newErrors.subject = "Subject is required";
    if (!formData.description)
      newErrors.description = "Description is required";
    if (!formData.file) newErrors.file = "PDF file is required";
    if (!signature) newErrors.signature = "Signature is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const submitData = new FormData();
    submitData.append("subject", formData.subject);
    submitData.append("description", formData.description);
    submitData.append("comments", formData.comments);
    submitData.append("file", formData.file);
    submitData.append("progressionPath", JSON.stringify(progressionPath));

    // Convert signature to file
    const signatureBlob = await fetch(signature).then((res) => res.blob());
    submitData.append("creatorSignature", signatureBlob, "signature.png");

    try {
      const response = await axios.post(
        "http://localhost:8080/MemoCreator/create",
        submitData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (response.data) {
        // Handle success
        console.log("Memo created successfully");
        setSuccessMessage("Memo created successfully!");
        // Reset form
        setFormData({ subject: "", description: "", comments: "", file: null });
        setSignature(null);
        setProgressionPath([]);
        signatureRef.current?.clear();
      }
    } catch (error) {
      console.error("Error creating memo:", error);
      setErrors({
        submit: error.response?.data?.message || "Failed to create memo",
      });
    }
  };

  return (
    <div
      className="mx-auto p-12"
      style={{
        backgroundImage: "url('/background3.jpg')",
        backgroundSize: "cover",
      }}
    >
      {(successMessage || errors.submit) && (
        <div className="fixed inset-0 p-12 flex justify-center items-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col items-center">
            <div className="text-5xl mb-4">{successMessage ? "✅" : "❌"}</div>
            <div className="text-gray-800 text-lg mb-6">
              {successMessage || errors.submit}
            </div>
            <button
              onClick={() => {
                setSuccessMessage("");
                setErrors({});
                setIsFormBlurred(false);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg"
            >
              OK
            </button>
          </div>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={`space-y-6 mt-20 bg-white mb-12 p-12 rounded-lg shadow-md ${
          isFormBlurred ? "blur-sm" : ""
        }`}
      >
        {/* File upload */}
        <div>
          <input
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="border p-2"
          />
          {errors.file && <p className="text-red-500">{errors.file}</p>}
        </div>

        {/* Basic fields */}
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleInputChange}
          placeholder="Subject"
          className="w-full border p-2"
        />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Description"
          className="w-full border p-2"
        />

        <textarea
          name="comments"
          value={formData.comments}
          onChange={handleInputChange}
          placeholder="Comments"
          className="w-full border p-2"
        />

        {/* Signature pad */}
        <div>
          <SignatureCanvas
            ref={signatureRef}
            onEnd={() => setSignature(signatureRef.current?.toDataURL())}
            canvasProps={{
              className: "border",
              width: "300px",
              height: "200px",
            }}
          />
          <button
            type="button"
            onClick={() => signatureRef.current?.clear()}
            className="mt-2 px-4 py-2 bg-gray-200"
          >
            Clear Signature
          </button>
        </div>

        {/* Progression Path Section */}
        <div className="border-2 border-gray-300 p-6 rounded-lg shadow-inner mt-8">
          <div className="text-2xl font-semibold text-gray-800 mb-4">
            Progression Path
          </div>

          <div className="grid grid-cols-1 gap-6 mb-6">
            <div>
              <label className="block text-gray-700 font-semibold">
                Stage Number
              </label>
              <input
                type="number"
                value={stage}
                onChange={(e) => setStage(e.target.value)}
                className="w-full border p-4 rounded-lg"
                min="1"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold">
                Select Action
              </label>
              <select
                value={action}
                onChange={(e) => setAction(e.target.value)}
                className="w-full border p-4 rounded-lg"
              >
                <option value="">Select Action</option>
                {actions.map((act, index) => (
                  <option key={index} value={act}>
                    {act}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold">
                Select User
              </label>
              <select
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                className="w-full border p-4 rounded-lg"
              >
                <option value="">Select User</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddStage}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg mt-4"
          >
            Add Stage
          </button>

          {progressionPath.length > 0 && (
            <div className="bg-gray-100 p-6 mt-6 rounded-lg shadow-md">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr>
                    <th className="border px-4 py-2">Stage</th>
                    <th className="border px-4 py-2">User</th>
                    <th className="border px-4 py-2">Action</th>
                    <th className="border px-4 py-2">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {progressionPath.map((data, index) => (
                    <tr key={index}>
                      <td className="border px-4 py-2">{data.stageNumber}</td>
                      <td className="border px-4 py-2">
                        {getUsernameById(data.userId)}
                      </td>
                      <td className="border px-4 py-2">{data.action}</td>
                      <td className="border px-4 py-2">
                        <button
                          onClick={() => handleRemoveStage(index)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded"
        >
          Create Memo
        </button>

        {errors.submit && <p className="text-red-500">{errors.submit}</p>}
      </form>

      <div className="mt-auto text-center text-sm text-white">
        <p>&copy; 2025 SLTMobitel Digital Platforms. All rights reserved.</p>
      </div>
    </div>
  );
};

export default CreateMemo;
