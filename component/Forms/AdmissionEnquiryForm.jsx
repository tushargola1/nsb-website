"use client";

import { useState } from "react";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  program: "",
};

const AdmissionEnquiryForm = () => {
  const [quickEnquiry, setQuickEnquiry] = useState(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState({ type: "", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuickEnquiry((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFormMessage({ type: "", text: "" });

    try {
      const baseURL =
        process.env.NODE_ENV === "development" ? "http://localhost:5000" : "";

      const response = await fetch(`${baseURL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quickEnquiry.name.trim(),
          email: quickEnquiry.email.trim(),
          phone: quickEnquiry.phone.trim(),
          subject: `Admission Enquiry | ${quickEnquiry.program}`,
          message: `Program Selected: ${quickEnquiry.program}`,
          formType: "Enquiry Form",
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || "Unable to submit your enquiry.");
      }

      setFormMessage({
        type: "success",
        text: "Your enquiry has been submitted successfully!",
      });
      setQuickEnquiry(initialFormData);
    } catch (error) {
      setFormMessage({
        type: "error",
        text: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-100 bg-white border rounded-4 shadow-sm p-4 p-lg-5">
      <div className="mb-4">
        <h3 className="section-title text has-theme-blue mb-2">
          Admission Enquiry
        </h3>
        <p className="rs-scholarships-description mb-0">
          Interested in joining NSB? Share your details and our admission team
          will get in touch with you.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="rs-cta-input d-flex flex-column gap-3">
        <input
          id="admission-name"
          name="name"
          type="text"
          className="form-control"
          placeholder="Enter your name"
          value={quickEnquiry.name}
          onChange={handleChange}
          maxLength={100}
          autoComplete="name"
          required
        />

        <input
          id="admission-email"
          name="email"
          type="email"
          className="form-control"
          placeholder="Enter your email"
          value={quickEnquiry.email}
          onChange={handleChange}
          maxLength={150}
          autoComplete="email"
          required
        />

        <input
          id="admission-phone"
          name="phone"
          type="tel"
          className="form-control"
          placeholder="Enter your 10-digit mobile number"
          value={quickEnquiry.phone}
          onChange={handleChange}
          maxLength={10}
          inputMode="numeric"
          pattern="[0-9]{10}"
          title="Please enter a valid 10-digit mobile number."
          autoComplete="tel"
          required
        />

        <select
          name="program"
          id="admission-program"
          className="form-select"
          value={quickEnquiry.program}
          onChange={handleChange}
          required
        >
          <option value="">Select Program</option>
          <option value="PGDM (Energy Management)">PGDM (Energy Management)</option>
          <option value="PGDM (Executive)">PGDM (Executive)</option>
          <option value="PHD">PHD</option>
        </select>

        {formMessage.text && (
          <div
            className={`alert ${formMessage.type === "success" ? "alert-success" : "alert-danger"} mb-0`}
            role="alert"
            aria-live="polite"
          >
            {formMessage.text}
          </div>
        )}

        <div className="rs-program-btn text-center mt-2">
          <button
            type="submit"
            className={`rs-btn has-icon has-theme-cyan hover-cyan w-100 ${isSubmitting ? "disabled" : ""}`}
            disabled={isSubmitting}
          >
            <span className="btn-text-wrap">
              <span className="text-default">{isSubmitting ? "Submitting..." : "Submit"}</span>
              <span className="text-hover">{isSubmitting ? "Submitting..." : "Submit"}</span>
            </span>
            <span className="icon-box has-rotate">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 15" aria-hidden="true">
                <path d="M10.5 7.5C10.5 8.32843 9.82843 9 9 9C8.17157 9 7.5 8.32843 7.5 7.5C7.5 6.67157 8.17157 6 9 6C9.82843 6 10.5 6.67157 10.5 7.5Z" />
                <path d="M10.5 13.5C10.5 14.3284 9.82843 15 9 15C8.17157 15 7.5 14.3284 7.5 13.5C7.5 12.6716 8.17157 12 9 12C9.82843 12 10.5 12.6716 10.5 13.5Z" />
                <path d="M3 7.5C3 8.32843 2.32843 9 1.5 9C0.671573 9 0 8.32843 0 7.5C0 6.67157 0.671573 6 1.5 6C2.32843 6 3 6.67157 3 7.5Z" />
                <path d="M18 7.5C18 8.32843 17.3284 9 16.5 9C15.6716 9 15 8.32843 15 7.5C15 6.67157 15.6716 6 16.5 6C17.3284 6 18 6.67157 18 7.5Z" />
                <path d="M10.5 1.5C10.5 2.32843 9.82843 3 9 3C8.17157 3 7.5 2.32843 7.5 1.5C7.5 0.671573 8.17157 0 9 0C9.82843 0 10.5 0.671573 10.5 1.5Z" />
              </svg>
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdmissionEnquiryForm;
