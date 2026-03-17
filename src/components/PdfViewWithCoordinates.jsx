import { useState, useRef } from "react";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";

const PdfViewerWithCoordinates = ({ pdfData, onClose, onSelectCoordinates }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCoordinates, setSelectedCoordinates] = useState(null);
  const [markerPosition, setMarkerPosition] = useState(null); // Marker position state
  const containerRef = useRef(null); // Reference to the PDF container
  const [pdfPageDimensions, setPdfPageDimensions] = useState({ width: 0, height: 0 }); // PDF page dimensions

  const handlePageChange = (e) => {
    setCurrentPage(e.currentPage + 1); // `e.currentPage` is zero-based

    // Get the dimensions of the rendered PDF page
    const page = e.doc.getPage(e.currentPage + 1);
    page.then((pdfPage) => {
      const viewport = pdfPage.getViewport({ scale: 1 });
      setPdfPageDimensions({ width: viewport.width, height: viewport.height });
    });
  };

  const handleClick = (e) => {
    if (markerPosition) return; // Prevent updating the marker if already set

    const container = containerRef.current; // Get the container element
    const rect = container.getBoundingClientRect(); // Get the bounding box of the container

    const x = e.clientX - rect.left; // X coordinate relative to the container
    const y = e.clientY - rect.top; // Y coordinate relative to the container

    // Flip the y-coordinate to match the PDF's coordinate system
    const flippedY = rect.height - y;

    // Scale the coordinates to match the actual PDF page dimensions
    const scaledX = (x / rect.width) * pdfPageDimensions.width;
    const scaledY = (flippedY / rect.height) * pdfPageDimensions.height;

    console.log(`Page: ${currentPage}, Scaled X: ${scaledX}, Scaled Y: ${scaledY}`);
    setSelectedCoordinates({ x: scaledX, y: scaledY, pageNumber: currentPage }); // Save coordinates locally
    setMarkerPosition({ x, y }); // Save marker position for display

    // Pass the transformed coordinates back to the parent component
    onSelectCoordinates({ x: scaledX, y: scaledY, pageNumber: currentPage });
  };

  const handleClose = () => {
    if (selectedCoordinates) {
      onClose(selectedCoordinates); // Pass coordinates to parent on close
    } else {
      onClose(null); // Close without coordinates if none are selected
    }
  };

  return (
    <div className="fixed w-full inset-0 bg-black bg-opacity-50 flex justify-center items-center z-10">
      <div className="bg-white p-6 rounded-lg w-auto mt-16">
        <h2 className="text-xl font-bold text-blue-700 mb-4">
          PDF Viewer (Page {currentPage})
        </h2>
        <div
          ref={containerRef} // Attach the ref to the container
          style={{
            height: "80vh",
            width: "80vw",
            position: "relative",
          }}
          onClick={handleClick}
        >
          <Worker workerUrl={`https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.16.105/pdf.worker.min.js`}>
            <Viewer
              fileUrl={pdfData}
              onPageChange={handlePageChange}
              defaultScale={1.5}
            />
          </Worker>

          {/* Render the marker if a position is selected */}
          {markerPosition && (
            <div
              style={{
                position: "absolute",
                top: markerPosition.y,
                left: markerPosition.x,
                width: "10px",
                height: "10px",
                backgroundColor: "red",
                borderRadius: "50%",
                transform: "translate(-50%, -50%)", // Center the marker
                pointerEvents: "none", // Allow clicks to pass through
              }}
            ></div>
          )}
        </div>
        <div className="flex justify-end mt-4">
          <button
            className="ml-2 text-gray-500 hover:text-gray-700"
            onClick={handleClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default PdfViewerWithCoordinates;