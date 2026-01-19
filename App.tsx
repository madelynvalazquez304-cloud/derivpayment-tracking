
import React, { useState } from 'react';
import Tracking from './components/Tracking';
import Login from './components/Login';
import Verification from './components/Verification';
import { Step, UserData } from './types';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.TRACKING);
  const [userData, setUserData] = useState<UserData>({});

  const handleTrackingVerified = () => {
    setCurrentStep(Step.LOGIN);
  };

  const handleLoginSuccess = (email: string, pass: string) => {
    setUserData({ ...userData, email, password: pass });
    setCurrentStep(Step.OTP_ONE);
  };

  const handleOtpOneFinish = (code: string) => {
    setUserData({ ...userData, otp1: code });
    // Move to the second verification page
    setTimeout(() => {
        setCurrentStep(Step.OTP_TWO);
    }, 500);
  };

  const handleOtpTwoFinish = (code: string) => {
    setUserData({ ...userData, otp2: code });
    // Final fail redirects to the first page (Tracking)
    setTimeout(() => {
        alert("Session expired. For security reasons, please verify your tracking number again.");
        setCurrentStep(Step.TRACKING);
        setUserData({});
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#f6f8fa] flex items-center justify-center p-4">
      {currentStep !== Step.TRACKING && (
        <div className="absolute top-8 left-0 right-0 flex justify-center pointer-events-none opacity-10">
          <h1 className="text-8xl font-black text-[#ff444f]">DERIV</h1>
        </div>
      )}

      <div className="z-10 w-full flex justify-center">
        {currentStep === Step.TRACKING && (
          <Tracking onVerified={handleTrackingVerified} />
        )}

        {currentStep === Step.LOGIN && (
          <Login onSuccess={handleLoginSuccess} />
        )}
        
        {currentStep === Step.OTP_ONE && (
          <Verification 
            email={userData.email || 'your account'} 
            stepNumber={1} 
            onFinish={handleOtpOneFinish} 
          />
        )}

        {currentStep === Step.OTP_TWO && (
          <Verification 
            email={userData.email || 'your account'} 
            stepNumber={2} 
            onFinish={handleOtpTwoFinish} 
          />
        )}
      </div>

      {currentStep !== Step.TRACKING && (
        <footer className="absolute bottom-6 text-center w-full">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Deriv. All rights reserved. 
            <span className="mx-2">|</span> 
            <a href="#" className="hover:text-gray-600 underline">Privacy Policy</a>
          </p>
        </footer>
      )}
    </div>
  );
};

export default App;
