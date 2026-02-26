import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import PersonalInfoStep from './components/PersonalInfoStep';
import AccountDetailsStep from './components/AccountDetailsStep';
import ReviewStep from './components/ReviewStep';
import SuccessScreen from './components/SuccessScreen';
import ProgressBar from './components/ProgressBar';
import {
  personalInfoSchema,
  accountDetailsSchema,
} from './schemas/validationSchemas';

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Determine which schema to use based on current step
  const getSchema = () => {
    switch (currentStep) {
      case 1:
        return personalInfoSchema;
      case 2:
        return accountDetailsSchema;
      default:
        return null;
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    trigger,
    getValues,
    watch,
  } = useForm({
    mode: 'onChange', // Enable real-time validation
    resolver: currentStep <= 2 ? zodResolver(getSchema()) : undefined,
    defaultValues: formData,
  });

  const totalSteps = 3;

  // Handle moving to the next step
  const handleNext = async () => {
    const isStepValid = await trigger(); // Trigger validation for current step
    
    if (isStepValid) {
      // Save current step data
      const currentValues = getValues();
      setFormData((prev) => ({ ...prev, ...currentValues }));
      setCurrentStep((prev) => prev + 1);
    }
  };

  // Handle moving to the previous step
  const handleBack = () => {
    // Save current data before going back
    const currentValues = getValues();
    setFormData((prev) => ({ ...prev, ...currentValues }));
    setCurrentStep((prev) => prev - 1);
  };

  // Handle final form submission
  const onSubmit = (data) => {
    const finalData = { ...formData, ...data };
    console.log('📋 Form Submitted Successfully!');
    console.log('Final Data:', finalData);
    setFormData(finalData);
    setIsSubmitted(true);
  };

  // Get which fields are required for the current step
  const getCurrentStepFields = () => {
    switch (currentStep) {
      case 1:
        return ['firstName', 'lastName', 'dateOfBirth'];
      case 2:
        return ['email', 'password', 'confirmPassword'];
      default:
        return [];
    }
  };

  // Check if the current step is valid
  const isCurrentStepValid = () => {
    const fields = getCurrentStepFields();
    const values = getValues();
    
    // Check if all required fields are filled
    const allFilled = fields.every((field) => values[field]?.trim());
    
    // Check if there are no errors for current step fields
    const noErrors = fields.every((field) => !errors[field]);
    
    return allFilled && noErrors;
  };

  // Render success screen after submission
  if (isSubmitted) {
    return (
      <div className="wizard-container">
        <SuccessScreen formData={formData} />
      </div>
    );
  }

  return (
    <div className="wizard-container">
      <div className="wizard-header">
        <h1>Create Your Account</h1>
        <p>Join us today and get started in minutes</p>
      </div>

      <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <PersonalInfoStep register={register} errors={errors} />
        )}

        {/* Step 2: Account Details */}
        {currentStep === 2 && (
          <AccountDetailsStep
            register={register}
            errors={errors}
            watch={watch}
          />
        )}

        {/* Step 3: Review & Submit */}
        {currentStep === 3 && <ReviewStep formData={formData} />}

        {/* Navigation Buttons */}
        <div className="button-group">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={handleBack}
              className="btn btn-secondary"
            >
              Back
            </button>
          )}

          {currentStep < totalSteps && (
            <button
              type="button"
              onClick={handleNext}
              className="btn btn-primary"
              disabled={!isCurrentStepValid()}
            >
              Next
            </button>
          )}

          {currentStep === totalSteps && (
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default App;
