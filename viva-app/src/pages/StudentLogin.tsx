import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { SessionService } from '../services/storage';

export const StudentLogin = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    const otpString = otp.join('');
    console.log('[StudentLogin] Attempting to join with OTP:', otpString);
    const session = SessionService.getSessionByOtp(otpString);

    if (session) {
      // SessionService.setSession(session); // Not needed, URL drives state
      navigate(`/student/room/${session.id}`);
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-lg p-8 bg-white border-2 border-black rounded-xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
        <h2 className="text-2xl font-bold mb-2">Enter the OTP</h2>
        <p className="text-gray-500 mb-8">Ask your mentor for the 6-digit code</p>
        
        <form onSubmit={handleJoin} className="space-y-8">
          <div className="flex justify-center gap-2">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                type="text"
                maxLength={1}
                className="w-12 h-14 text-center text-2xl border-2 border-gray-300 rounded-lg focus:border-black focus:ring-0 outline-none transition-colors"
                value={digit}
                onChange={e => handleChange(index, e.target.value)}
                onKeyDown={e => handleKeyDown(index, e)}
              />
            ))}
          </div>
          
          {error && <p className="text-red-500 text-sm">{error}</p>}
          
          <button
            type="submit"
            className="px-8 py-3 bg-white border-2 border-black text-black rounded-lg font-bold hover:bg-black hover:text-white transition-colors"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
};
