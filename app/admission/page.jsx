"use client"
import Breadcrump from "@/component/common/breadcrump/Breadcrump";
import React, { useState } from "react";

const page = () => {
  const initialQuickEnquiry = {
    name: "",
    email: "",
    phone: "",
    program: "",
  };

  const [quickEnquiry, setQuickEnquiry] = useState(initialQuickEnquiry);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState({ type: "", text: "" });

  const handleQuickEnquiryChange = (e) => {
    const { name, value } = e.target;
    setQuickEnquiry((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuickEnquirySubmit = async (e) => {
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
        text: "Your enquiry has been submitted successfully. Our admission team will contact you shortly.",
      });
      setQuickEnquiry(initialQuickEnquiry);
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
    <div>
      <Breadcrump
        currentPage="Admissions Requirements"
        parentPage={"Admission"}
      />
      <section className="rs-scholarships-area rs-scholarships-three pt-50">
        <div className="container">
           <h3 className="section-title text has-theme-blue mb-30">
                Admissions in PGDM Energy Management
              </h3>
           <div className="row g-4 align-items-center justify-content-center bg-whitesmoke">
            <div className="col-xl-6">
              <div className="rs-scholarships-wrapper bg-transparent h-100">
                <div className="rs-scholarships-item-wrapper">
                  <div className="rs-scholarships-item">
                    <h6 className="rs-scholarships-title">1. How to Apply</h6>
                    <div className="rs-scholarships-list-wrapper">
                      <div className="rs-scholarships-list fw-bold">
                        The application form is available at the{" "}
                        <a
                          href="https://nsb.nurecampus.com/NURE/OnlineApplicationRegistrationAndLogin.action"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-decoration-underline text-danger"
                        >
                          link here
                        </a>{" "}
                        and must be submitted online. NSB does not accept
                        admission applications offline.
                      </div>
                      <div className="rs-scholarships-list">
                        Applicant should complete the online registration &
                        application form; submit the same along with the
                        application fee and applicable taxes only
                        (non-refundable) using payment gateway.
                      </div>
                      <div className="rs-scholarships-list">
                        After submission of application form successfully,
                        applicant will receive confirmation email.
                      </div>
                    </div>
                  </div>

                  <div className="rs-scholarships-item">
                    <h6 className="rs-scholarships-title">2. Eligibility Criteria</h6>
                    <div className="rs-scholarships-list-wrapper">
                      <div className="rs-scholarships-list">
                        The candidates must have a minimum 3 years Bachelor’s
                        degree, like BBA/B.E./B.Tech/B.Sc/B.Com/CA/ICWA etc., or
                        any other equivalent degree, with at least 50% marks or
                        CGPA. In case, of candidates belonging to Scheduled
                        Caste (SC)/Scheduled Tribes (ST) or Differently Abled
                        Person (DAP) category, this is relaxed to 45% from a
                        recognized board or university.
                      </div>
                      <div className="rs-scholarships-list">
                        Candidates appearing for final year bachelor’s
                        degree/equivalent qualification examination and those
                        who have completed the degree requirements and are
                        awaiting results can also apply. (This is subject to
                        fulfillment of above criteria as of 30th June 2027).
                      </div>
                      <div className="rs-scholarships-list">
                        All candidates must also have a valid CAT / XAT / GMAT/
                        Other Management Entrance Exam Score.
                      </div>
                    </div>
                  </div>

                  <div className="rs-scholarships-item">
                    <h6 className="rs-scholarships-title">3. Selection Process</h6>
                    <p className="rs-scholarships-description mb-0">
                      <a
                        href="/assets/images/admission/1.jpeg"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fw-bold text-danger"
                      >
                        Click here
                      </a>{" "}
                      to view the PGDM Energy Management Flyer.
                    </p>
                  </div>

                  <div className="rs-scholarships-item">
                    <h6 className="rs-scholarships-title">Note:</h6>
                    <div className="rs-scholarships-list-wrapper">
                      <div className="rs-scholarships-list">
                        Applicants are advised to check their registered emails
                        regularly and visit the NSB website for updates on
                        admission-related activities.
                      </div>
                      <div className="rs-scholarships-list">
                        Selection will be based on merit from pool of applicants.
                      </div>
                     
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-xl-6">
              <div className="rs-scholarships-wrapper bg-white ">
                <div className="rs-scholarships-item-wrapper ">
                  <div className="rs-scholarships-item ">
                    <h4 className="section-title text has-theme-blue mb-10">
                      Admission Enquiry
                    </h4>
                    <p className="rs-scholarships-description mb-25">
                      Interested in PGDM Energy Management? Share your details
                      and our admission team will get in touch with you.
                    </p>

                    <form
                      onSubmit={handleQuickEnquirySubmit}
                      className="rs-cta-input d-flex flex-column gap-3 admission-form-enquiry"
                    >
                      <input
                        id="admission-name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        value={quickEnquiry.name}
                        onChange={handleQuickEnquiryChange}
                        maxLength={100}
                        autoComplete="name"
                        required
                      />

                      <input
                        id="admission-email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={quickEnquiry.email}
                        onChange={handleQuickEnquiryChange}
                        maxLength={150}
                        autoComplete="email"
                        required
                      />

                      <input
                        id="admission-phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter your number"
                        value={quickEnquiry.phone}
                        onChange={handleQuickEnquiryChange}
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
                        onChange={handleQuickEnquiryChange}
                        required
                      >
                        <option value="">Select Program</option>
                        <option value="PGDM (Energy Management)">
                          PGDM (Energy Management)
                        </option>
                        <option value="PGDM (Executive)">
                          PGDM (Executive)
                        </option>
                        <option value="PHD">PHD</option>
                      </select>

                      {formMessage.text && (
                        <div
                          className={`alert ${
                            formMessage.type === "success"
                              ? "alert-success"
                              : "alert-danger"
                          } mb-0`}
                          role="alert"
                          aria-live="polite"
                        >
                          {formMessage.text}
                        </div>
                      )}

                      <div className="rs-program-btn text-center">
                        <button
                          type="submit"
                          className={`rs-btn has-icon has-theme-cyan hover-cyan w-100 ${
                            isSubmitting ? "disabled" : ""
                          }`}
                          disabled={isSubmitting}
                        >
                          <span className="btn-text-wrap">
                            <span className="text-default">
                              {isSubmitting ? "Submitting..." : "Submit"}
                            </span>
                            <span className="text-hover">
                              {isSubmitting ? "Submitting..." : "Submit"}
                            </span>
                          </span>
                          <span className="icon-box has-rotate">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 18 15"
                              aria-hidden="true"
                            >
                              <path d="M10.5 7.5C10.5 8.32843 9.82843 9 9 9C8.17157 9 7.5 8.32843 7.5 7.5C7.5 6.67157 8.17157 6 9 6C9.82843 6 10.5 6.67157 10.5 7.5Z"></path>
                              <path d="M10.5 13.5C10.5 14.3284 9.82843 15 9 15C8.17157 15 7.5 14.3284 7.5 13.5C7.5 12.6716 8.17157 12 9 12C9.82843 12 10.5 12.6716 10.5 13.5Z"></path>
                              <path d="M3 7.5C3 8.32843 2.32843 9 1.5 9C0.671573 9 0 8.32843 0 7.5C0 6.67157 0.671573 6 1.5 6C2.32843 6 3 6.67157 3 7.5Z"></path>
                              <path d="M18 7.5C18 8.32843 17.3284 9 16.5 9C15.6716 9 15 8.32843 15 7.5C15 6.67157 15.6716 6 16.5 6C17.3284 6 18 6.67157 18 7.5Z"></path>
                              <path d="M10.5 1.5C10.5 2.32843 9.82843 3 9 3C8.17157 3 7.5 2.32843 7.5 1.5C7.5 0.671573 8.17157 0 9 0C9.82843 0 10.5 0.671573 10.5 1.5Z"></path>
                            </svg>
                          </span>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-40">
            <div className="col-xl-12">
              <h3 className="section-title text has-theme-blue mb-30">
                Admission Procedure PGDM (Executive)
              </h3>
              <div className="rs-scholarships-wrapper bg-whitesmoke">
                <div className="rs-scholarships-item-wrapper">
                  <div className="rs-scholarships-item">
                    <h6 className="rs-scholarships-title">1. How to Apply</h6>
                    <div className="rs-scholarships-list-wrapper">
                      <div className="rs-scholarships-list">
                        The Application form is available at the link here and
                        the duly filled application must be submitted online.
                        NSB does not accept admission - applications offline.
                        Applicant should complete the online registration &
                        application form; submit the same along with the
                        application fee and relevant taxes only (non-refundable)
                        using payment gateway. Applicants will receive a
                        confirmation email after successful submission.
                      </div>
                    </div>
                  </div>
                  <div className="rs-scholarships-item">
                    <h6 className="rs-scholarships-title">
                      2. Eligibility Criteria
                    </h6>
                    <p className="rs-scholarships-description mb-3">
                      Applications are invited from company-sponsored and
                      self-sponsored candidates.
                    </p>
                    <div className="rs-scholarships-list-wrapper">
                      <div className="rs-scholarships-list">
                        Candidates must have scored 50% marks or equivalent CGPA
                        in both X and XII classes.
                      </div>
                      <div className="rs-scholarships-list">
                        Candidates must hold a bachelor’s degree, with at least
                        50% marks or equivalent CGPA from a recognized
                        university (Candidates belonging to Scheduled Caste
                        (SC)/Scheduled tribe (ST)/Differently Abled Persons
                        (DAP) must have secured 45%).
                      </div>
                      <div className="rs-scholarships-list">
                        The bachelor’s degree or equivalent qualification
                        obtained by the candidate must be based on a minimum of
                        three years of education after completing higher
                        secondary schooling (10+2) or equivalent.
                      </div>
                      <div className="rs-scholarships-list">
                        Working professionals should have a minimum 3 years work
                        experience.
                      </div>
                      <div className="rs-scholarships-list">
                        Self-sponsored candidates must have a valid CAT / XAT /
                        GMAT/  Other Management Entrance Exam Score
                      </div>
                    </div>
                  </div>
                  <div className="rs-scholarships-item">
                    <h6 className="rs-scholarships-title">
                      3. Selection Process
                    </h6>

                    <p className="rs-scholarships-description mb-0 ">
                 <a href="/assets/flyer/executive.pdf" target="_blank" className="fw-bold text-danger"> Click here</a> to view the PGDM (Executive) FLyer.
                    </p>

                 
                 
                  </div>

                  <div className="rs-scholarships-item">
                    <h6 className="rs-scholarships-title">Note:</h6>
                    <div className="rs-scholarships-list-wrapper">
                     <div className="rs-scholarships-list">
                        Applicants are advised to check their registered emails
                        regularly and visit the NSB website for updates on
                        admission-related activities.
                      </div>

                      <div className="rs-scholarships-list">
                        Selection will be based on merit from the pool of
                        applicants.
                      </div>

                      
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
         
        </div>
      </section>

      <div className="rs-deadline-area rs-deadline-one bg-primary pt-30 pb-40">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="rs-deadline-wrapper">
                {/* <h3 className="rs-deadline-title mb-30">
                  {" "}
                  Full-Time Residential Post Graduate Diploma in Management
                  Programmes
                </h3> */}
                <div className="rs-deadline-table-wrapper table-responsive">
                  <div className="rs-deadline-table-item">
                    <table className="rs-deadline-table-inner">
                      <thead>
                        <tr>
                          <th>Programme Name</th>
                          <th>Duration</th>
                          <th>Application Fee (Non- Refundable)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>PGDM (Energy Management)</td>
                          <td>2 Year</td>
                          <td>
                            1500/- <br />
                            750/- (For SC/ST and PH Category Only)
                          </td>
                        </tr>
                        <tr>
                          <td>PGDM (Executive)</td>
                          <td>18 Months</td>
                          <td>
                            1500/- <br />
                            750/- (For SC/ST and PH Category Only)
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="rs-scholarships-area rs-scholarships-three">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <p className="rs-scholarships-description mb-3">
                <span className="fw-bold">NTPC School of Business (NSB)</span>{" "}
                is conducting the <span className="fw-bold">Admission</span>{" "}
                procedure for its 10th PGDM (Executive) programme.
              </p>
              <p className="rs-scholarships-description mb-3">
                NSB reserves the right to modify any part of this process
                including the various criteria and cut offs mentioned at any
                time till the actual admission process for the batch is
                completed. Applicants should note that mere fulfilment of
                minimum eligibility criteria will not ensure short-listing by{" "}
                <span className="fw-bold">NSB, Noida</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="rs-deadline-area rs-deadline-one bg-primary pt-30 pb-20">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <div className="rs-deadline-wrapper">
                <h5 className="rs-deadline-title mb-20">Important Dates</h5>
                <h3 className="rs-deadline-title mb-30">
                  PGDM (Energy Management)
                </h3>
                <div className="rs-deadline-table-wrapper table-responsive">
                  <div className="rs-deadline-table-item">
                    <table className="rs-deadline-table-inner">
                      <thead>
                        <tr>
                          <th>Activity</th>
                          <th>Period</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Last Date to Apply for Registration and Application
                            form
                          </td>
                          <td>Admission Open</td>
                        </tr>
                        <tr>
                          <td>
                            Commencement of Programme – PGDM (Energy Management)
                          </td>
                          <td>To Be Announced</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row mt-40">
            <div className="col-xl-12">
              <div className="rs-deadline-wrapper">
                <h3 className="rs-deadline-title mb-30">PGDM (Executive)</h3>
                <div className="rs-deadline-table-wrapper table-responsive">
                  <div className="rs-deadline-table-item">
                    <table className="rs-deadline-table-inner">
                      <thead>
                        <tr>
                          <th>Activity</th>
                          <th>Period</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            Last Date to Apply for Registration and Application
                            form
                          </td>
                          <td>Admission Closed</td>
                        </tr>
                        <tr>
                          <td>Commencement of Programme – PGDM (Executive)</td>
                          <td>3rd August 2026</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="rs-scholarships-area rs-scholarships-three">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
            
              <p className="rs-scholarships-description mb-3">
                The programme commencement schedule (or any variation) will be
                in accordance with AICTE guidelines.
              </p>
              <p className="rs-scholarships-description mb-3">
                The programme commencement schedule (or any variation) will be
                in accordance with AICTE guidelines. In case of any difficulty
                the candidates may contact admission office email ids as
                mentioned –{" "}
                <a href="mailto:admission@nsb.ac.in" target="_blank">
                  admission@nsb.ac.in
                </a>
              </p>
              <h6 className="section-title text has-theme-blue mb-10">
                Flyers
              </h6>
              <h6 className="section-title text has-theme-blue mb-10">
                <span className="fw-bold">PGDM- Energy Management</span>:
                <a
                  href="/assets/images/admission/1.jpeg"
                  target="_blank"
                  className="fw-bold blue-color-text ms-2"
                >
                  Download
                </a>
              </h6>
              <h6 className="section-title text has-theme-blue mb-10">
                <span className="fw-bold">PGDM- Executive</span>:{" "}
                <a
                  href="https://drive.google.com/file/d/1n4zYM9pRtNLiO82yst5KWfPjbbx-PP6Z/view?usp=sharing"
                  target="_blank"
                  className="fw-bold blue-color-text ms-2"
                >
                  Download
                </a>
              </h6>
            </div>
          </div>
        </div>
      </section>
      <section className="rs-scholarships-area rs-scholarships-three pt-30">
        <div className="container">
          <div className="row">
            <div className="col-xl-12">
              <h3 className="section-title text has-theme-blue mb-10">
                Admissions Open for PGDM (Executive)
              </h3>
              <p className="rs-scholarships-description mb-3">
                Instructions for filling up the online form and online payment
              </p>
              <div className="rs-scholarships-wrapper bg-whitesmoke">
                <div className="rs-scholarships-item-wrapper">
                  <div className="rs-scholarships-item">
                    <div className="rs-scholarships-list-wrapper">
                      <div className="rs-scholarships-list">
                        Please read the instructions carefully before filling up
                        the form online.
                      </div>
                      <div className="rs-scholarships-list">
                        Please REGISTER with your PERSONAL Email ID.
                      </div>
                      <div className="rs-scholarships-list">
                        This registered email ID will be used for filling the
                        application form and for checking the status of the
                        application later.
                      </div>
                      <div className="rs-scholarships-list">
                        You can apply using CAT / XAT / GMAT/ OTHER MANAGEMENT
                        SCORE
                      </div>
                      <div className="rs-scholarships-list">
                        After logging in successfully, the admission form will
                        be displayed.
                      </div>
                      <div className="rs-scholarships-list">
                        Applicant should complete the online application form
                        and submit the same along with the admission fee which
                        is non-refundable.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="rs-scholarships-description mb-3 mt-20">
                Click below to apply online- For any admission-related queries,
                Please call Admission Office (9958880671) or email
                admission@nsb.ac.in
              </p>
              <p className="rs-scholarships-description pb-40   ">
                For any admission-related queries, Please call Admission Office
                <a href="tel:9958880671" className="blue-color fw-bold mx-2">
                  (9958880671)
                </a>
                or email
                <a
                  href="mailto:admission@nsb.ac.in"
                  className="blue-color fw-bold mx-2"
                >
                  admission@nsb.ac.in
                </a>
                {/* -
                <a
                  href="https://drive.google.com/file/d/1I-0lXAMonuVEonkndyR2fisFzEDK560y/view?usp=sharing"
                  target="_blank"
                  className="rs-scholarships-description mb-3 blue-color fw-bold ms-2"
                >
                  Download Prospectus
                </a> */}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
