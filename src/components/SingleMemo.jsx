import { MdOutlineCancel } from "react-icons/md";
// import { TiArrowForwardOutline } from "react-icons/ti";
import PropTypes from "prop-types";

const SingleMemo = ({ memo, onClose }) => {
  const handleClose = () => {
    onClose();
  };

return (
    <div
        className="fixed bg-black bg-opacity-60 inset-0 flex items-center justify-center z-50"
        onClick={onClose}
    >
        <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-lg relative">
            <button
                onClick={handleClose}
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
                <MdOutlineCancel size={24} />
            </button>
            <h2 className="text-xl font-semibold mb-4">Memo Details</h2>
            <table className="table-auto w-full text-left">
                <tbody>
                    <tr>
                        <td className="font-semibold">Created By:</td>
                        <td>{memo.createdBy || "N/A"}</td>
                    </tr>
                    <tr>
                        <td className="font-semibold">Created Date:</td>
                        <td>{new Date(memo.createdDate).toLocaleString()}</td>
                    </tr>
                    <tr>
                        <td className="font-semibold">Description:</td>
                        <td>{memo.description.replace(/^"|"$/g, "")}</td>
                    </tr>
                    <tr>
                        <td className="font-semibold">Subject:</td>
                        <td>{memo.subject.replace(/^"|"$/g, "")}</td>
                    </tr>
                </tbody>
            </table>
            <a
                href={memo.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition mt-4 inline-block"
            >
                View PDF
            </a>
            {/* <button className="bg-green-500 text-white px-6 py-3 rounded-md hover:bg-green-700 transition mt-4 inline-block ml-2 text-lg">
                <TiArrowForwardOutline size={16} />
            </button> */}
        </div>
    </div>
);
};

SingleMemo.propTypes = {
  memo: PropTypes.shape({
    createdBy: PropTypes.string,
    createdDate: PropTypes.string,
    description: PropTypes.string,
    subject: PropTypes.string,
    downloadUrl: PropTypes.string,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default SingleMemo;
