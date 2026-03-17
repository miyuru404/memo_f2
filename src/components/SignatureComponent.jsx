import { useRef } from "react";
import SignatureCanvas from "react-signature-canvas";

const SignatureComponent = () => {
  const sigCanvas = useRef(null);

  const saveSignature = () => {
    const signatureDataURL = sigCanvas.current.toDataURL();
    // Now send this signature data URL to the backend API
    fetch("/api/save-signature", {
      method: "POST",
      body: JSON.stringify({ signature: signatureDataURL }),
      headers: { "Content-Type": "application/json" },
    });
  };

  return (
    <div>
      <SignatureCanvas ref={sigCanvas} penColor="black" />
      <button onClick={saveSignature}>Save Signature</button>
    </div>
  );
};

export default SignatureComponent;
