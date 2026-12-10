import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Track.css";

function Track() {
  const navigate = useNavigate();

  const [applicationId, setApplicationId] = useState("");
  const [application, setApplication] = useState(null);
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = (e) => {
    e.preventDefault();

    const enteredId = applicationId.trim().toUpperCase();

    if (!enteredId) {
      setError("Please enter your Application ID.");
      setApplication(null);
      setCertificate(null);
      return;
    }

    const applications = JSON.parse(
      localStorage.getItem("credvaultApplications") || "[]",
    );

    const certificates = JSON.parse(
      localStorage.getItem("credvaultCertificates") || "[]",
    );

    const foundApplication = applications.find(
      (item) => item.applicationId?.toUpperCase() === enteredId,
    );

    if (foundApplication) {
      setApplication(foundApplication);
      setError("");

      // Find certificate using the Application ID
      const foundCertificate = certificates.find(
        (item) => item.applicationId?.toUpperCase() === enteredId,
      );

      // Show Certificate ID only when application is approved
      if (
        foundApplication.status?.toLowerCase() === "approved" &&
        foundCertificate
      ) {
        setCertificate(foundCertificate);
      } else {
        setCertificate(null);
      }
    } else {
      setApplication(null);
      setCertificate(null);
      setError("Application not found. Please check your Application ID.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <main className="track-page">
      <section className="track-container">
        <div className="track-heading">
          <span className="track-eyebrow">
            CREDVAULT / APPLICATION SERVICES
          </span>

          <h1>
            Track <span>Application.</span>
          </h1>

          <p>
            Enter your Application ID to check the current status of your
            certificate application.
          </p>
        </div>

        <form className="track-form" onSubmit={handleTrack}>
          <label htmlFor="applicationId">Application ID</label>

          <input
            type="text"
            id="applicationId"
            value={applicationId}
            onChange={(e) => {
              setApplicationId(e.target.value);
              setError("");
              setApplication(null);
              setCertificate(null);
            }}
            placeholder="Example: #APP-0001"
          />

          <button type="submit" className="track-button">
            Track Application →
          </button>

          {error && <div className="track-error">{error}</div>}
        </form>

        {application && (
          <section className="track-result">
            <div className="track-result-heading">
              <div>
                <span className="track-eyebrow">APPLICATION DETAILS</span>
                <h2>Application Found</h2>
              </div>

              <span className="track-status">
                {application.status || "Pending"}
              </span>
            </div>

            <div className="track-details">
              <div className="track-detail-item">
                <span>Application ID</span>
                <strong>{application.applicationId}</strong>
              </div>

              <div className="track-detail-item">
                <span>Full Name</span>
                <strong>{application.name}</strong>
              </div>

              <div className="track-detail-item">
                <span>Phone Number</span>
                <strong>{application.phone}</strong>
              </div>

              <div className="track-detail-item">
                <span>Gender</span>
                <strong>{application.gender}</strong>
              </div>

              <div className="track-detail-item">
                <span>City</span>
                <strong>{application.city}</strong>
              </div>

              <div className="track-detail-item">
                <span>State</span>
                <strong>{application.state}</strong>
              </div>

              <div className="track-detail-item">
                <span>Submission Date</span>
                <strong>{formatDate(application.submittedAt)}</strong>
              </div>
            </div>

            {certificate && (
              <div className="track-certificate">
                <span className="track-eyebrow">CERTIFICATE ISSUED</span>

                <h3>Your Certificate ID</h3>

                <strong className="track-certificate-id">
                  {certificate.certificateId}
                </strong>

                <p>
                  Your certificate has been issued successfully. Use this
                  Certificate ID on the Verify page.
                </p>

                <button
                  type="button"
                  className="track-button"
                  onClick={() => navigate("/verify")}
                >
                  Verify Certificate →
                </button>
              </div>
            )}

            {!certificate &&
              application.status?.toLowerCase() === "approved" && (
                <div className="track-certificate-pending">
                  Your application is approved, but the Certificate ID is not
                  available yet.
                </div>
              )}

            {!certificate &&
              application.status?.toLowerCase() !== "approved" && (
                <div className="track-certificate-pending">
                  Your Certificate ID will be available here after your
                  application is approved and the certificate is issued.
                </div>
              )}
          </section>
        )}
      </section>
    </main>
  );
}

export default Track;