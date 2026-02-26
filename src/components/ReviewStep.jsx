import React from 'react';

const ReviewStep = ({ formData }) => {
  return (
    <div className="form-step">
      <h2 style={{ marginBottom: '24px', color: 'var(--text-dark)' }}>Review Your Information</h2>
      <p style={{ color: 'var(--text-medium)', marginBottom: '24px' }}>
        Please review all the details before submitting your registration.
      </p>

      <div className="review-section">
        <h3>Personal Information</h3>
        <div className="review-item">
          <span className="review-label">First Name:</span>
          <span className="review-value">{formData.firstName || '-'}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Last Name:</span>
          <span className="review-value">{formData.lastName || '-'}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Date of Birth:</span>
          <span className="review-value">
            {formData.dateOfBirth
              ? new Date(formData.dateOfBirth).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })
              : '-'}
          </span>
        </div>
      </div>

      <div className="review-section">
        <h3>Account Details</h3>
        <div className="review-item">
          <span className="review-label">Email:</span>
          <span className="review-value">{formData.email || '-'}</span>
        </div>
        <div className="review-item">
          <span className="review-label">Password:</span>
          <span className="review-value">••••••••</span>
        </div>
      </div>
    </div>
  );
};

export default ReviewStep;
