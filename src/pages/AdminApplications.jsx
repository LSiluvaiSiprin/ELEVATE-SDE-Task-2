
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminApplications.css";

function AdminApplications() {
  const [applications, setApplications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedApplications = JSON.parse(
      localStorage.getItem("credvaultApplications") || "[]"
    );

    setApplications(savedApplications);
  }, []);

  const updateStatus = (applicationId, newStatus) => {
    const selectedApplication = applications.find(
      (application) => application.applicationId === applicationId
    );

    if (!selectedApplication) return;

    const existingCertificates = JSON.parse(
      localStorage.getItem("credvaultCertificates") || "[]"
    );

    if (newStatus === "Approved") {
      const alreadyIssued = existingCertificates.find(
        (certificate) => certificate.applicationId === applicationId
      );

      if (alreadyIssued) {
        alert(
          `Certificate has already been issued!\n\nCertificate ID: ${alreadyIssued.certificateId}`
        );
        return;
      }

      const nextNumber =
        existingCertificates.reduce((max, certificate) => {
          const match = (certificate.certificateId || "").match(/(\d+)$/);
          return Math.max(max, match ? Number(match[1]) : 0);
        }, 0) + 1;

      const certificateId = `CERT-${new Date().getFullYear()}-${String(
        nextNumber
      ).padStart(4, "0")}`;

      const issuedDate = new Date().toISOString();

      const newCertificate = {
        certificateId,
        applicationId: selectedApplication.applicationId,
        certificateTitle: "Certificate of Completion",
        name: selectedApplication.name,
        phone: selectedApplication.phone,
        gender: selectedApplication.gender,
        city: selectedApplication.city,
        state: selectedApplication.state,
        organizationName: "CredVault Certified Organization",
        issuedOn: issuedDate,
        authorizedBy: "CredVault Administrator",
        status: "Valid",
      };

      const updatedCertificates = [
        ...existingCertificates,
        newCertificate,
      ];

      localStorage.setItem(
        "credvaultCertificates",
        JSON.stringify(updatedCertificates)
      );

      alert(
        `Certificate Issued Successfully!\n\nCertificate ID: ${certificateId}`
      );
    }

    const updatedApplications = applications.map((application) =>
      application.applicationId === applicationId
        ? { ...application, status: newStatus }
        : application
    );

    setApplications(updatedApplications);

    localStorage.setItem(
      "credvaultApplications",
      JSON.stringify(updatedApplications)
    );
  };

  return (
    <main className="admin-applications-page">
      <div className="admin-applications-container">
        <div className="admin-applications-heading">
          <span>CREDVAULT / ADMINISTRATION</span>

          <h1>Applications</h1>

          <p>
            Review certificate applications and issue or reject
            certificates.
          </p>

          <button
            className="certificates-navigation-button"
            onClick={() => navigate("/admin/certificates")}
          >
            View Certificates →
          </button>
        </div>

        <div className="applications-summary">
          <div className="summary-card">
            <span>Total Applications</span>
            <h2>{applications.length}</h2>
          </div>

          <div className="summary-card">
            <span>Pending</span>
            <h2>
              {
                applications.filter(
                  (app) => (app.status || "Pending") === "Pending"
                ).length
              }
            </h2>
          </div>

          <div className="summary-card">
            <span>Approved</span>
            <h2>
              {
                applications.filter(
                  (app) => app.status === "Approved"
                ).length
              }
            </h2>
          </div>

          <div className="summary-card">
            <span>Rejected</span>
            <h2>
              {
                applications.filter(
                  (app) => app.status === "Rejected"
                ).length
              }
            </h2>
          </div>
        </div>

        <section className="applications-table-section">
          <h2>All Applications</h2>

          {applications.length === 0 ? (
            <div className="applications-empty">
              <h3>No Applications Found</h3>
              <p>
                Applications submitted through the Request Certificate
                page will appear here.
              </p>
            </div>
          ) : (
            <div className="applications-table-wrapper">
              <table className="applications-table">
                <thead>
                  <tr>
                    <th>Application ID</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Gender</th>
                    <th>City</th>
                    <th>State</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.map((application) => (
                    <tr key={application.applicationId}>
                      <td className="application-id">
                        {application.applicationId}
                      </td>

                      <td>{application.name}</td>
                      <td>{application.phone}</td>
                      <td>{application.gender}</td>
                      <td>{application.city}</td>
                      <td>{application.state}</td>

                      <td>
                        <span
                          className={`application-status ${(
                            application.status || "Pending"
                          ).toLowerCase()}`}
                        >
                          {application.status || "Pending"}
                        </span>
                      </td>

                      <td>
                        <div className="application-actions">
                          <button
                            className="issue-button"
                            onClick={() =>
                              updateStatus(
                                application.applicationId,
                                "Approved"
                              )
                            }
                            disabled={
                              application.status === "Approved" ||
                              application.status === "Rejected"
                            }
                          >
                            Issue
                          </button>

                          <button
                            className="reject-button"
                            onClick={() =>
                              updateStatus(
                                application.applicationId,
                                "Rejected"
                              )
                            }
                            disabled={
                              application.status === "Rejected" ||
                              application.status === "Approved"
                            }
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default AdminApplications;
