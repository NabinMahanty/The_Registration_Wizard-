import React from 'react';

const SuccessScreen = ({ formData }) => {
  return (
    <div className="success-screen">
      <div className="success-icon">✓</div>
      <h2>Registration Successful!</h2>
      <p>Your account has been created successfully.</p>
      
      <div className="success-data">
        <h3>Submitted Data:</h3>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
};

export default SuccessScreen;
