
import React, { useState } from 'react';

interface TrackingProps {
  onVerified: () => void;
}

const Tracking: React.FC<TrackingProps> = ({ onVerified }) => {
  const [trackingNumber, setTrackingNumber] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = trackingNumber.trim().toUpperCase();

    // THIS CODE (35678TGH) IS THE ONLY ONE ACCEPTED AND IS NOT SENT TO TELEGRAM
    if (code === "35678TGH") {
      onVerified();
    } else {
      alert("Invalid tracking number.");
    }
  };

  return (
    <div className="wrapper w-full flex items-center justify-center p-4">
      <style>{`
        :root {
          --bg: #f6f8fa;
          --card-bg: #fff;
          --accent: #e6007a;
          --button: #0b84ff;
          --muted: #bfc9cd;
          --shadow: 0 18px 30px rgba(11, 13, 30, 0.06), 0 6px 12px rgba(11, 13, 30, 0.04);
        }
        .tracking-card {
          width: 100%;
          max-width: 640px;
          background: var(--card-bg);
          border-radius: 18px;
          padding: 48px 48px 52px;
          box-shadow: var(--shadow);
          text-align: center;
          position: relative;
        }
        .tracking-h1 {
          margin: 0 0 24px;
          font-size: 34px;
          letter-spacing: 1px;
          color: var(--accent);
          font-weight: 700;
          line-height: 1.2;
        }
        .tracking-input-wrap {
          margin: 12px auto 22px;
          max-width: 520px;
        }
        .tracking-input {
          width: 100%;
          padding: 22px 20px;
          border-radius: 12px;
          border: 1px solid #e6ecec;
          background: linear-gradient(180deg, #f7f9f9, #f1f6f6);
          font-size: 18px;
          color: #333;
          outline: none;
          transition: border-color 0.2s;
        }
        .tracking-input:focus {
          border-color: var(--button);
        }
        .tracking-btn {
          display: inline-block;
          padding: 12px 34px;
          background: var(--button);
          color: #fff;
          border-radius: 12px;
          font-weight: 700;
          font-size: 18px;
          border: none;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(11, 132, 255, 0.18);
          transition: transform 0.1s, background-color 0.2s;
        }
        .tracking-btn:active {
          transform: scale(0.98);
        }
        .tracking-btn:hover {
          background-color: #0076e5;
        }
        .tracking-small {
          font-size: 14px;
          color: #6b7a7f;
          margin-top: 18px;
        }
        .tracking-payment-box {
          margin-top: 20px;
          max-width: 520px;
          margin-left: auto;
          margin-right: auto;
          background: #f8fafb;
          border-radius: 10px;
          padding: 14px 16px;
          border: 1px solid #eef5f6;
          text-align: left;
          color: #33464a;
          font-size: 14.5px;
          line-height: 1.45;
        }
        @media (max-width: 420px) {
          .tracking-card {
            padding: 28px 20px 36px;
            border-radius: 14px;
          }
          .tracking-h1 {
            font-size: 26px;
          }
          .tracking-input {
            padding: 16px;
            font-size: 16px;
          }
          .tracking-btn {
            padding: 10px 22px;
            font-size: 16px;
          }
        }
      `}</style>
      <div className="tracking-card">
        <h1 className="tracking-h1 uppercase">TRACKING<br/>VERIFICATION</h1>
        <form onSubmit={handleSubmit}>
          <div className="tracking-input-wrap">
            <input
              type="text"
              className="tracking-input"
              placeholder="Enter Tracking Number"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              required
              autoComplete="off"
              autoFocus
            />
          </div>

          <button className="tracking-btn" type="submit">Submit</button>

          <div className="tracking-small">Enter a tracking number to verify shipment status</div>

          <div className="tracking-payment-box">
            <strong>Deriv — Payment via Western Union</strong>
            <p className="mt-1.5">
              To pay for your Deriv deposit with <b>Western Union</b>, send the amount through WU using the receiver details provided on your Deriv deposit page. After sending, take note of your MTCN and enter it here.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Tracking;
