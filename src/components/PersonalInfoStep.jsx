import React from 'react';

const PersonalInfoStep = ({ register, errors }) => {
  return (
    <div className="form-step">
      <h2 style={{ marginBottom: '24px', color: 'var(--text-dark)' }}>Personal Information</h2>
      
      <div className="form-group">
        <label htmlFor="firstName">First Name *</label>
        <input
          id="firstName"
          type="text"
          placeholder="Enter your first name"
          {...register('firstName')}
          className={errors.firstName ? 'error' : ''}
        />
        {errors.firstName && (
          <span className="error-message">{errors.firstName.message}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="lastName">Last Name *</label>
        <input
          id="lastName"
          type="text"
          placeholder="Enter your last name"
          {...register('lastName')}
          className={errors.lastName ? 'error' : ''}
        />
        {errors.lastName && (
          <span className="error-message">{errors.lastName.message}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="dateOfBirth">Date of Birth *</label>
        <input
          id="dateOfBirth"
          type="date"
          {...register('dateOfBirth')}
          className={errors.dateOfBirth ? 'error' : ''}
        />
        {errors.dateOfBirth && (
          <span className="error-message">{errors.dateOfBirth.message}</span>
        )}
      </div>
    </div>
  );
};

export default PersonalInfoStep;
