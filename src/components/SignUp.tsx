import React, { useState, useRef } from "react";
import { UserProfile } from "../types";
import { Cpu, Camera, Upload, Check, LogIn, UserPlus, Loader2 } from "lucide-react";

interface SignUpProps {
  onSignUpComplete: (profile: UserProfile) => void;
}

const PRESET_AVATARS = [
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80", // Specialist Team Female
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80", // Advisor Male
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80", // Operator Male
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80", // Quality Head Female
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", // Planner Female
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80", // Director Male
];

export default function SignUp({ onSignUpComplete }: SignUpProps) {
  // Authentication modes: "signup" | "login"
  const [authMode, setAuthMode] = useState<"signup" | "login">("signup");
  
  // Registration States
  const [selectedAvatar, setSelectedAvatar] = useState(PRESET_AVATARS[0]);
  const [name, setName] = useState("");
  const [factoryName, setFactoryName] = useState("রংধনু ফ্যাশনস লিমিটেড");
  const [mobileNumber, setMobileNumber] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [lineNumber, setLineNumber] = useState("Line 1");
  const [customAvatar, setCustomAvatar] = useState<string | null>(null);
  
  // Login States
  const [loginMobile, setLoginMobile] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Convert custom uploaded image to base64
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setCustomAvatar(base64String);
        setSelectedAvatar(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmitSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !factoryName.trim() || !mobileNumber.trim() || !cardNumber.trim()) {
      alert("দয়া করে সব তথ্য পূরণ করুন! (Please enter all information)");
      return;
    }

    const finalProfile: UserProfile = {
      id: "u-" + Date.now(),
      avatarUrl: selectedAvatar,
      name: name.trim(),
      factoryName: factoryName.trim(),
      mobileNumber: mobileNumber.trim(),
      cardNumber: cardNumber.trim(),
      lineNumber: lineNumber,
    };

    onSignUpComplete(finalProfile);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (!loginMobile.trim()) {
      setLoginError("দয়া করে একটি সচল মোবাইল নাম্বার দিন!");
      return;
    }

    setIsLoggingIn(true);
    try {
      const res = await fetch("/api/db/userProfiles");
      if (res.ok) {
        const profiles = await res.json();
        if (profiles && Array.isArray(profiles)) {
          // Find if there is a profile matching our mobile number
          const enteredNum = loginMobile.trim();
          const matchedProfile = profiles.find(
            (p: any) => p.mobileNumber === enteredNum || (p.mobileNumber && p.mobileNumber.endsWith(enteredNum.slice(-10)))
          );

          if (matchedProfile) {
            // Profile found, save in localStorage on this device
            localStorage.setItem("sweater_profile", JSON.stringify(matchedProfile));
            onSignUpComplete(matchedProfile);
          } else {
            setLoginError("দুঃখিত, এই মোবাইল নাম্বার দিয়ে কোনো প্রোফাইল পাওয়া যায়নি। অনুগ্রহ করে সঠিক মোবাইল নাম্বার দিন অথবা নতুন অ্যাকাউন্ট তৈরি করুন।");
          }
        } else {
          setLoginError("সার্ভার ডাটাবেজ খালি। দয়া করে প্রথমে একটি অ্যাকাউন্ট সাইন আপ করুন।");
        }
      } else {
        setLoginError("ডাটাবেজ কানেক্ট হতে ব্যর্থ হয়েছে। কিছুক্ষণ পর আবার চেষ্টা করুন।");
      }
    } catch (err) {
      console.error(err);
      setLoginError("নেটওয়ার্ক সমস্যা! লগইন সম্পন্ন করা যায়নি।");
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 md:bg-radial md:from-slate-800 md:to-slate-950 flex flex-col justify-center items-center font-sans relative antialiased p-4">
      <div className="w-full max-w-md bg-[#F4F6F9] text-slate-800 rounded-[36px] flex flex-col relative shadow-2xl border-4 border-slate-800/90 overflow-hidden p-6 space-y-6">
        
        {/* Header App branding */}
        <div className="flex flex-col items-center text-center space-y-2 pt-2">
          <div className="relative w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center shadow-lg animate-pulse">
            <div className="absolute w-5 h-5 bg-red-600 rounded-full" />
            <Cpu size={20} className="text-white relative z-10" />
          </div>
          <div>
            <div className="flex items-center justify-center gap-1.5">
              <span className="font-black text-xl tracking-tight text-slate-900">Sweater</span>
              <span className="font-black text-xl tracking-tight text-blue-600 font-sans">Note</span>
              <span className="text-[9px] font-mono bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold border border-blue-100">PRO</span>
            </div>
            <p className="text-xs font-semibold text-slate-400 mt-1">স্মার্ট সোয়েটার উৎপাদন ট্র্যাকিং অ্যাকাউন্ট</p>
          </div>
        </div>

        {/* Tab Selector: Sign Up / Login */}
        <div className="flex bg-slate-200 p-1.5 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              setAuthMode("signup");
              setLoginError(null);
            }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-extrabold tracking-wide transition-all ${
              authMode === "signup"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <UserPlus size={14} />
            <span>নতুন অ্যাকাউন্ট (Sign Up)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode("login");
              setLoginError(null);
            }}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-extrabold tracking-wide transition-all ${
              authMode === "login"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <LogIn size={14} />
            <span>সাইন ইন (Log In)</span>
          </button>
        </div>

        {authMode === "signup" ? (
          <>
            <div className="text-center">
              <h2 className="text-lg font-extrabold text-slate-800 tracking-tight">সাইন আপ করুন / SIGN UP</h2>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Please create your operator profile</p>
            </div>

            <form onSubmit={handleSubmitSignUp} className="space-y-4 max-h-[440px] overflow-y-auto pr-1">
              {/* Section: Profile Picture Selection */}
              <div className="space-y-2 bg-white rounded-3xl p-4 border border-slate-150/80 shadow-xs">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest block text-center">
                  ১. প্রোফাইল ছবি নির্ধারণ করুন
                </label>
                
                {/* Active Preview */}
                <div className="flex flex-col items-center space-y-2.5 py-1">
                  <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-blue-600/30 shadow-md bg-slate-50 group">
                    <img 
                      src={selectedAvatar} 
                      alt="Profile Avatar Preview" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="absolute inset-0 bg-black/40 flex items-center justify-center translate-y-full group-hover:translate-y-0 transition-transform duration-200"
                      title="Upload image"
                    >
                      <Camera className="text-white" size={18} />
                    </button>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">SELECTED AVATAR</span>
                </div>

                {/* Carousel of 6 Present options */}
                <div className="grid grid-cols-6 gap-2">
                  {PRESET_AVATARS.map((avatar, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedAvatar(avatar);
                        setCustomAvatar(null);
                      }}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all hover:scale-105 active:scale-95 ${
                        selectedAvatar === avatar && !customAvatar
                          ? "border-blue-600 scale-102 ring-2 ring-blue-550/20"
                          : "border-slate-200/60"
                      }`}
                    >
                      <img src={avatar} alt={`Avatar Preset ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      {selectedAvatar === avatar && !customAvatar && (
                        <div className="absolute inset-0 bg-blue-600/25 flex items-center justify-center">
                          <Check className="text-white" size={11} strokeWidth={4} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Upload File Input Button */}
                <div className="pt-2 border-t border-dashed border-slate-100 flex justify-center">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[10.5px] font-bold text-blue-600 hover:text-blue-700 hover:bg-blue-50/50 border border-blue-100 px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <Upload size={12} />
                    নিজের ছবি আপলোড করুন (Upload Photo)
                  </button>
                </div>
              </div>

              {/* Section: Form Fields */}
              <div className="space-y-3.5 bg-white rounded-3xl p-4 border border-slate-150/80 shadow-xs">
                
                {/* Name Input */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">NAME / আপনার নাম</label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: মোঃ রাশেদুল ইসলাম"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full text-xs text-slate-800 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none focus:ring-1 focus:ring-blue-105 font-medium"
                  />
                </div>

                {/* Factory Choice Input */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">FACTORY NAME / ফ্যাক্টরির নাম</label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: রংধনু ফ্যাশনস লিমিটেড"
                    value={factoryName}
                    onChange={(e) => setFactoryName(e.target.value)}
                    className="w-full text-xs text-slate-800 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none focus:ring-1 focus:ring-blue-105 font-medium"
                  />
                  {/* Preset suggestion helpers */}
                  <div className="flex gap-1.5 pt-1">
                    {["রংধনু ফ্যাশনস লিমিটেড", "ডিলাক্স সোয়েটার্স লিমিটেড", "রূপালী নিটিং মিলস"].map((fn) => (
                      <button
                        key={fn}
                        type="button"
                        onClick={() => setFactoryName(fn)}
                        className="text-[9.5px] font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition-colors border border-slate-200"
                      >
                        {fn}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Number Input */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">MOBILE NUMBER / মোবাইল নাম্বার</label>
                  <input
                    type="tel"
                    required
                    placeholder="যেমন: 01712345678"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    className="w-full text-xs text-slate-800 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none focus:ring-1 focus:ring-blue-105 font-mono"
                  />
                </div>

                {/* Two column Grid for Card No and Line No */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Card Number Input */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">CARD NO / কার্ড নাম্বার</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: OP-441"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full text-xs text-slate-800 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none focus:ring-1 focus:ring-blue-105 font-mono"
                    />
                  </div>

                  {/* Line Number Input */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">LINE NO / লাইন নাম্বার</label>
                    <input
                      type="text"
                      required
                      placeholder="যেমন: Line 12"
                      value={lineNumber}
                      onChange={(e) => setLineNumber(e.target.value)}
                      className="w-full text-xs text-slate-800 px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none focus:ring-1 focus:ring-blue-105 font-semibold"
                    />
                  </div>
                </div>

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm py-3.5 rounded-2xl mb-4 transition-all hover:scale-101 active:scale-99 shadow-md flex items-center justify-center gap-2"
              >
                সাইন আপ সম্পন্ন করুন (Complete Sign Up)
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="text-center">
              <h2 className="text-lg font-extrabold text-slate-800 tracking-tight">অ্যাকাউন্টে সাইন ইন করুন (Log In)</h2>
              <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Please sign in to retrieve your profile</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div className="space-y-4 bg-white rounded-3xl p-5 border border-slate-150/80 shadow-xs">
                {/* Login Mobile Input */}
                <div className="space-y-1.5">
                  <label className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wider block">
                    REGISTERED MOBILE NUMBER / রেজিস্টার্ড মোবাইল নাম্বার
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="যেমন: 01712345678"
                    value={loginMobile}
                    onChange={(e) => setLoginMobile(e.target.value)}
                    className="w-full text-sm text-slate-800 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 outline-none focus:ring-1 focus:ring-blue-105 font-mono"
                  />
                  <p className="text-[10px] text-slate-400 font-medium">নিবন্ধনকালে ব্যবহৃত মোবাইল নাম্বারটি দিয়ে সার্চ করুন</p>
                </div>
              </div>

              {loginError && (
                <div className="bg-red-50 border border-red-100 text-red-700 text-xs rounded-2xl p-4 font-semibold leading-relaxed">
                  ⚠️ {loginError}
                </div>
              )}

              {/* Login Button with Spinner */}
              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm py-3.5 rounded-2xl transition-all hover:scale-101 active:scale-99 shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isLoggingIn ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>প্রোফাইল খোঁজা হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <LogIn size={16} />
                    <span>সাইন ইন করুন (Verify & Login)</span>
                  </>
                )}
              </button>
            </form>
          </>
        )}

      </div>
    </div>
  );
}
