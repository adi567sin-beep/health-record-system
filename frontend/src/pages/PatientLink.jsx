import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./PatientLink.css";

export default function PatientLink() {
  const navigate = useNavigate();

  const [patientId, setPatientId] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setSuccess(false);
    setLoading(true);

    try {
      await API.post("/auth/link-patient", {
        patientId: patientId.trim(),
        dateOfBirth,
        email: email.trim(),
      });

      setSuccess(true);
      setMessage("Patient record linked successfully!");

      setTimeout(() => {
        navigate("/patient-dashboard");
      }, 1000);
    } catch (error) {
      setSuccess(false);

      setMessage(
        error.response?.data?.message ||
          "Unable to link patient record. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="patient-link-page">

      {/* Header */}
      <header className="pl-header">
        <div className="pl-brand">
          <div className="pl-logo">+</div>
          Health Record System
        </div>

        <button
          type="button"
          className="pl-back-button"
          onClick={() => navigate("/patient-dashboard")}
        >
          ← Back to Dashboard
        </button>
      </header>

      {/* Main Content */}
      <main className="pl-main">
        <div className="pl-card">

          {/* Medical Record Icon */}
          <div className="pl-icon">
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="4" width="14" height="17" rx="2" />
              <rect
                x="9"
                y="2"
                width="6"
                height="4"
                rx="1"
                fill="#eaf3ff"
              />
              <path d="M12 10v6" />
              <path d="M9 13h6" />
            </svg>
          </div>

          <h1>Link Patient Record</h1>

          <p className="pl-subtitle">
            Connect your existing medical records to your
            patient account.
          </p>

          {/* Form */}
          <form className="pl-form" onSubmit={handleSubmit}>

            <div className="pl-field">
              <label htmlFor="patientId">
                Patient ID <span>*</span>
              </label>

              <input
                id="patientId"
                type="text"
                placeholder="Enter your patient ID"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                required
                disabled={loading || success}
              />
            </div>

            <div className="pl-field">
              <label htmlFor="dateOfBirth">
                Date of Birth <span>*</span>
              </label>

              <input
                id="dateOfBirth"
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                required
                disabled={loading || success}
              />
            </div>

            <div className="pl-field">
              <label htmlFor="email">
                Registered Email <span>*</span>
              </label>

              <input
                id="email"
                type="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
                disabled={loading || success}
              />
            </div>

            {/* Information Box */}
            <div className="pl-info">
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5" />
                <path d="M12 7h.01" />
              </svg>

              <p>
                Make sure your details match the information
                registered with your hospital.
              </p>
            </div>

            {/* Success and Error Messages */}
            {message && (
              <div
                className={`pl-message ${
                  success ? "pl-success" : "pl-error"
                }`}
                role={success ? "status" : "alert"}
              >
                {message}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="pl-submit"
              disabled={loading || success}
            >
              {loading ? (
                <>
                  <span className="pl-spinner"></span>
                  Linking Record...
                </>
              ) : success ? (
                "✓ Record Linked"
              ) : (
                <>
                  Link Patient Record
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="pl-footer">
            <p>Don't know your Patient ID?</p>
            <span>
              Contact your hospital's registration desk.
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}