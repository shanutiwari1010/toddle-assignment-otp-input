import React, { useState } from "react";
import PropTypes from "prop-types";
import OtpInput from "./otp-input";

const OTP_LENGTH = 4;

const OtpPage = ({ title }) => {
  const [otp, setOtp] = useState("");
  const hasValue = otp.length > 0;
  const isComplete = otp.length === OTP_LENGTH;

  const handleSubmit = () => {
    if (otp.length < OTP_LENGTH) {
      globalThis.alert?.("Please enter the full code before verifying.");
      return;
    }

    globalThis.alert?.(otp);
  };

  const handleClear = () => {
    setOtp("");
  };

  return (
    <div className="otp-page">
      <div className="otp-card">
        <h1 className="otp-title">{title}</h1>

        <OtpInput
          length={OTP_LENGTH}
          value={otp}
          onChange={setOtp}
          classsName="otp-input-field"
        />

        <div className="otp-actions">
          <button
            className={`otp-btn otp-btn--ghost ${hasValue ? "is-active" : "is-disabled"}`}
            onClick={handleClear}
            disabled={!hasValue}
          >
            Clear
          </button>
          <button
            className={`otp-btn otp-btn--solid ${isComplete ? "is-active" : "is-disabled"}`}
            onClick={handleSubmit}
            disabled={!isComplete}
          >
            Verify
          </button>
        </div>
      </div>
    </div>
  );
};

export default OtpPage;

OtpPage.propTypes = {
  title: PropTypes.string.isRequired,
};