"use client";

import { useState, useEffect } from "react";
import { X, Mail, CheckCircle2 } from "lucide-react";

export default function EmailCapture() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    // Check if the user has already seen this in their session
    const hasSeen = sessionStorage.getItem("crave_lead_capture");
    if (hasSeen) {
      setHasShown(true);
      return;
    }

    // Show the banner after 15 seconds of browsing
    const timer = setTimeout(() => {
      setIsVisible(true);
      setHasShown(true);
    }, 15000);

    // OR show it if the user moves their mouse to the top of the screen to leave
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [hasShown]);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("crave_lead_capture", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      handleClose();
    }, 5000); 
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[9999] p-4 sm:p-6">
      {/* Dark Crave Kenya background with Gold border */}
      <div className="mx-auto max-w-3xl relative rounded-2xl bg-[#1A1A1A] p-6 sm:p-8 text-center shadow-2xl border border-[#C4A46C] overflow-hidden">
        
        {/* Top Gold Accent Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#C4A46C] via-[#E6D3A8] to-[#C4A46C]" />

        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div className="flex flex-col items-center gap-3 py-4">
            <CheckCircle2 size={40} className="text-[#25D366]" />
            <h3 className="font-serif text-2xl text-white">Check your inbox!</h3>
            <p className="text-sm text-gray-300">
              We've sent a 10% off code to <span className="font-bold text-[#C4A46C]">{email}</span> for your first direct order.
            </p>
          </div>
        ) : (
          <>
            <h3 className="font-serif text-2xl sm:text-3xl text-white mb-2">
              Wait! Don't leave hungry.
            </h3>
            <p className="text-sm sm:text-base text-gray-300 mb-6 max-w-lg mx-auto">
              Drop your email below and we'll send you a <span className="font-bold text-[#C4A46C]">10% discount code</span> for your first direct order.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="relative flex-1">
                {/* Changed Icon color to match the theme */}
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                
                {/* FIXED: Added bg-[#F9F6F0] (Cream) and text-black so it is visible */}
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md py-3 pl-10 pr-4 text-sm text-black bg-[#F9F6F0] placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-[#C4A46C]"
                />
              </div>
              
              {/* Gold Button */}
              <button
                type="submit"
                className="rounded-md bg-[#C4A46C] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#A8864E]"
              >
                Get My Code
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}