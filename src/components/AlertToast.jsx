import React, { useEffect, useState, useCallback } from "react";
import "../styles/AlertToast.css";

function AlertToast({ status, message, onClose }) {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const dismiss = useCallback(() => {
    setLeaving(true);

    setTimeout(() => {
      setVisible(false);
      onClose && onClose();
    }, 400);
  }, [onClose]);

  useEffect(() => {
    if (status) {
      setLeaving(false);
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [status]);

  useEffect(() => {
    if (status === "success" || status === "error") {
      const timer = setTimeout(() => dismiss(), 3000);
      return () => clearTimeout(timer);
    }
  }, [status, dismiss]);

  if (!visible) return null;

  return (
    <div className={`toast-backdrop ${leaving ? "leaving" : "entering"}`}>
      <div className={`toast-card toast-${status} ${leaving ? "leaving" : "entering"}`}>
        <button className="toast-close" onClick={dismiss} aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 1l12 12M13 1L1 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="toast-icon-wrap">
          {status === "loading" && (
            <div className="toast-spinner" aria-label="Loading">
              <svg className="spinner-svg" viewBox="0 0 44 44">
                <circle className="spinner-track" cx="22" cy="22" r="18" />
                <circle className="spinner-arc" cx="22" cy="22" r="18" />
              </svg>
            </div>
          )}

          {status === "success" && (
            <div className="toast-success-icon" aria-label="Success">
              <svg className="success-svg" viewBox="0 0 44 44">
                <circle className="success-circle" cx="22" cy="22" r="20" />
                <path
                  className="success-check"
                  d="M12 22l7 7 13-14"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}

          {status === "error" && (
            <div className="toast-error-icon" aria-label="Error">
              <svg className="error-svg" viewBox="0 0 44 44">
                <circle className="error-circle" cx="22" cy="22" r="20" />
                <path
                  className="error-x"
                  d="M15 15l14 14M29 15L15 29"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
        </div>

        <div className="toast-body">
          <p className="toast-title">
            {status === "loading" && "Sending…"}
            {status === "success" && "Message Sent!"}
            {status === "error" && "Failed to Send"}
          </p>

          {message && <p className="toast-message">{message}</p>}
        </div>

        {(status === "success" || status === "error") && (
          <div className={`toast-progress toast-progress-${status}`} />
        )}
      </div>
    </div>
  );
}

export default AlertToast;
