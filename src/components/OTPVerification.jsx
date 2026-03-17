import React, { useState } from "react";

const OtpVerification = () => {
  const [otp, setOtp] = useState(new Array(6).fill(""));

  const handleChange = (value, index) => {
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    // Move to the next input box if a digit is entered
    if (value && index < 5) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpValue = otp.join("");
    console.log("Entered OTP:", otpValue);
    // Add OTP verification logic here
  };

  return (
    <div
      className="flex items-center justify-center h-screen bg-cover"
      style={{ backgroundImage: "url('/slt1.png')" }}
    >
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-sm w-full text-center opacity-95">
        <h1 className="text-2xl font-bold text-blue-600 mb-6">
          OTP Verification
        </h1>
        <p className="text-sm text-gray-600 mb-4">
          Enter the OTP sent to your email.
        </p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-center space-x-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-input-${index}`}
                type="text"
                value={digit}
                onChange={(e) => handleChange(e.target.value.slice(-1), index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className="w-12 h-12 text-center border border-gray-300 rounded-md text-lg"
                maxLength="1"
                required
              />
            ))}
          </div>
          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-white rounded-md text-lg hover:bg-blue-700"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default OtpVerification;
