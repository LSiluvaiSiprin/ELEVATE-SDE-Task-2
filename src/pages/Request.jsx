import { useState } from "react";
import "../styles/Request.css";

const states = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const initialForm = {
  name: "",
  phone: "",
  gender: "",
  city: "",
  state: "",
};

function Request() {
  const [form, setForm] = useState(initialForm);
  const [application, setApplication] = useState(null);
  const [error, setError] = useState("");

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  // Submit application
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const existingApplications = JSON.parse(
      localStorage.getItem("credvaultApplications") || "[]",
    );

    const nextNumber =
      existingApplications.reduce((max, item) => {
        const match = item.applicationId?.match(/^#APP-(\d+)$/);
        return match ? Math.max(max, Number(match[1])) : max;
      }, 0) + 1;

    const applicationId = `#APP-${String(nextNumber).padStart(4, "0")}`;

    const newApplication = {
      ...form,
      applicationId,
      status: "Pending",
      submittedAt: new Date().toISOString(),
    };

    const updatedApplications = [...existingApplications, newApplication];

    localStorage.setItem(
      "credvaultApplications",
      JSON.stringify(updatedApplications),
    );

    setApplication(newApplication);
  };

  // Success screen
  if (application) {
    return (
      <main className="request-page">
        <div className="request-success">
          <div className="success-icon">✓</div>

          <span className="success-label">APPLICATION SUBMITTED</span>

          <h1>Application submitted successfully!</h1>

          <p>Your certificate application has been successfully submitted.</p>

          <div className="application-id-card">
            <span>APPLICATION ID</span>

            <h2>{application.applicationId}</h2>

            <small>Please save your Application ID for future tracking.</small>
          </div>

          <button
            className="request-primary-btn"
            onClick={() => {
              setForm(initialForm);
              setApplication(null);
              setError("");
            }}
          >
            Submit Another Application →
          </button>
        </div>
      </main>
    );
  }

  // Request form
  return (
    <main className="request-page">
      <section className="request-container">
        <div className="request-heading">
          <span className="request-eyebrow">CREDVAULT / CITIZEN SERVICES</span>

          <h1>
            Request <span>Certificate.</span>
          </h1>

          <p>
            Fill in your details below to submit your certificate application.
          </p>
        </div>

        <form className="request-form" onSubmit={handleSubmit}>
          {/* Name */}
          <div className="request-field">
            <label htmlFor="name">
              Full Name <span>*</span>
            </label>

            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>

          {/* Phone */}
          <div className="request-field">
            <label htmlFor="phone">
              Phone Number <span>*</span>
            </label>

            <input
              type="tel"
              id="phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter 10-digit phone number"
              maxLength={10}
              inputMode="numeric"
              required
            />
          </div>

          {/* Gender */}
          <div className="request-field">
            <label>
              Gender <span>*</span>
            </label>

            <div className="gender-options">
              {["Male", "Female", "Other"].map((gender) => (
                <label className="gender-option" key={gender}>
                  <input
                    type="radio"
                    name="gender"
                    value={gender}
                    checked={form.gender === gender}
                    onChange={handleChange}
                    required
                  />

                  <span>{gender}</span>
                </label>
              ))}
            </div>
          </div>

          {/* City */}
          <div className="request-field">
            <label htmlFor="city">
              City <span>*</span>
            </label>

            <input
              type="text"
              id="city"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter your city"
              required
            />
          </div>

          {/* State */}
          <div className="request-field">
            <label htmlFor="state">
              State <span>*</span>
            </label>

            <select
              id="state"
              name="state"
              value={form.state}
              onChange={handleChange}
              required
            >
              <option value="">Select your state</option>

              {states.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          {/* Error */}
          {error && <div className="request-error">{error}</div>}

          {/* Submit */}
          <div className="request-submit-area">
            <p>Please ensure all information is correct before submitting.</p>

            <button type="submit" className="request-primary-btn">
              Submit Application <span>→</span>
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Request;
