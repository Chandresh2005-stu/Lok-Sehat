import React from "react";

const OfflineSupport = () => {
  return (
    <div>
      {/* Call Support Section */}
      <div className="mt-5">
        <div className="card shadow-lg border-0">
          <div className="card-body text-center">
            {/* Icon */}
            <div
              className="rounded-circle bg-primary d-inline-flex align-items-center justify-content-center mb-3"
              style={{ width: "70px", height: "70px" }}
            >
<i class="fa-solid fa-suitcase-medical fa-2xl"></i>
            </div>

            {/* Title & Text */}
            <h4 className="fw-bold text-primary">Need Medical Assistance?</h4>
            <p className="text-muted">
              Our support team is available to help you understand your reports,
              prescriptions, and health records. We’re just a call away.
            </p>

            {/* Call Button */}
            <a href="tel:+911234567890" className="btn btn-primary btn-lg px-4">
              <i className="bi bi-telephone-outbound me-2"></i> Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Emergency Section */}
      <div className="alert alert-danger mt-4 text-center">
        <h5>
          <i className="fas fa-ambulance me-2"></i> Emergency?
        </h5>
        <p>Call 108 or connect instantly with our 24/7 emergency doctors</p>
        <button className="btn btn-danger">
          <i className="fas fa-phone-alt me-2"></i> Connect Now
        </button>
      </div>

      {/* Feedback Form Section */}
      <div className="card shadow-lg border-0 mt-5">
        <div className="card-body">
          <h3 className="text-center text-primary fw-bold mb-4">
            Offline Support Feedback
          </h3>
          <p className="text-center text-muted mb-4">
            If you want to provide feedback or request assistance offline, please
            use the form below.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("✅ Thank you for your feedback!");
              e.target.reset();
            }}
          >
            <div className="mb-3">
              <label className="form-label fw-semibold">Name</label>
              <input type="text" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input type="email" className="form-control" required />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Rate Your Experience</label>
              <select className="form-select" required>
                <option value="">Select Rating</option>
                <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                <option value="4">⭐⭐⭐⭐ Good</option>
                <option value="3">⭐⭐⭐ Average</option>
                <option value="2">⭐⭐ Poor</option>
                <option value="1">⭐ Very Poor</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Message</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Write your feedback..."
                required
              ></textarea>
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-primary btn-lg px-4">
                Submit Feedback
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OfflineSupport;
