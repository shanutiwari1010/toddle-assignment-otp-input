import React, { Fragment, useMemo, useRef } from "react";
import PropTypes from "prop-types";

const OtpInput = (props) => {
  const { value = "", length, onChange, classsName = "" } = props;
  const inputRef = useRef([]);
  const slotIds = useMemo(
    () => Array.from({ length }, (_, idx) => `otp-input-${idx}`),
    [length]
  );

  const handleChange = (e, index) => {
    const val = e.target.value.replaceAll(/\D/g, "");
    const otpArray = value.split("");

    
    while (otpArray.length < length) {
      otpArray.push("");
    }

    if (!val) {
      otpArray[index] = "";
      onChange(otpArray.join(""));
      return;
    }

    otpArray[index] = val[val.length - 1];
    const updateOtp = otpArray.join("");

    onChange(updateOtp);

    if (index < length - 1 && val) {
      inputRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    const isDigitKey = /^\d$/.test(e.key);

    if (e.key.length === 1 && !isDigitKey && e.key !== "Backspace") {
      e.preventDefault();
      return;
    }

    if (e.key === "Backspace") {
      e.preventDefault();
      const otpArray = value.split("");

      while (otpArray.length < length) {
        otpArray.push("");
      }

      if (otpArray[index]) {
        otpArray[index] = "";
        onChange(otpArray.join(""));
      } else if (index > 0) {
        const prevIndex = index - 1;
        otpArray[prevIndex] = "";
        onChange(otpArray.join(""));
        inputRef.current[prevIndex]?.focus();
      }
    }
  };

  return (
    <div className="otp-input-wrapper">
      {slotIds.map((slotId, index) => (
        <Fragment key={slotId}>
          <input
            ref={(el) => (inputRef.current[index] = el)}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d*"
            value={value[index] || ""}
            maxLength={1}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={["otp-input-field", classsName]
              .filter(Boolean)
              .join(" ")}
            onChange={(event) => handleChange(event, index)}
          />
          {index < length - 1 && <span className="otp-separator">-</span>}
        </Fragment>
      ))}
    </div>
  );
};

OtpInput.propTypes = {
  value: PropTypes.string,
  length: PropTypes.number.isRequired,
  onChange: PropTypes.func.isRequired,
  classsName: PropTypes.string,
};

export default OtpInput;
