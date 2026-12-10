import { useEffect, useState } from "react";
import "../styles/AdminCertificates.css";

function AdminCertificates() {
  const [certificates, setCertificates] = useState([]);

  useEffect(() => {
    const savedCertificates = JSON.parse(
      localStorage.getItem("credvaultCertificates") || "[]",
    );

    setCertificates(savedCertificates);
  }, []);

  const handleRevoke = (certificateId) => {
    const updatedCertificates = certificates.map((certificate) =>
      (certificate.certificateId || certificate.id) === certificateId
        ? { ...certificate, status: "Revoked" }
        : certificate,
    );

    setCertificates(updatedCertificates);

    localStorage.setItem(
      "credvaultCertificates",
      JSON.stringify(updatedCertificates),
    );
  };

  return (
    <main className="admin-certificates-page">
      <div className="certificates-header">
        <div>
          <span className="certificates-eyebrow">CREDVAULT ADMIN</span>
          <h1>Certificates</h1>
          <p>Manage and monitor issued certificates.</p>
        </div>

        <div className="certificates-count">
          Total Certificates: <strong>{certificates.length}</strong>
        </div>
      </div>

      <div className="certificates-table-container">
        <table className="certificates-table">
          <thead>
            <tr>
              <th>Certificate ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>City</th>
              <th>State</th>
              <th>Issued On</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {certificates.length > 0 ? (
              certificates.map((certificate, index) => {
                const certificateId =
                  certificate.certificateId ||
                  certificate.id ||
                  `CERT-${index + 1}`;

                return (
                  <tr key={certificateId}>
                    <td className="certificate-id">{certificateId}</td>
                    <td>{certificate.name || certificate.holderName || "-"}</td>
                    <td>{certificate.phone || "-"}</td>
                    <td>{certificate.city || "-"}</td>
                    <td>{certificate.state || "-"}</td>
                    <td>
                      {certificate.issuedOn || certificate.issuedDate
                        ? new Date(
                            certificate.issuedOn || certificate.issuedDate,
                          ).toLocaleDateString("en-IN")
                        : "-"}
                    </td>
                    <td>
                      <span
                        className={`certificate-status ${
                          certificate.status === "Revoked" ? "revoked" : "valid"
                        }`}
                      >
                        {certificate.status || "Valid"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="revoke-button"
                        onClick={() => handleRevoke(certificateId)}
                        disabled={certificate.status === "Revoked"}
                      >
                        Revoke
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="8" className="certificates-empty">
                  <div className="empty-icon">📄</div>
                  <h3>No Certificates Found</h3>
                  <p>Issued certificates will appear here.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}

export default AdminCertificates;