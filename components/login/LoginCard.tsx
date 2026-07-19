"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LoginInput } from "./LoginInput";
import { LoginButton } from "./LoginButton";

export function LoginCard() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Clear previous errors
    setEmailError("");
    setPasswordError("");

    let hasError = false;

    // Email validation
    if (!email.trim()) {
      setEmailError("The email address cannot be left empty.");
      hasError = true;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError("Please enter a valid email address.");
      hasError = true;
    }

    // Password validation
    if (!password) {
      setPasswordError("The password cannot be left empty.");
      hasError = true;
    } else if (password.length < 4) {
      setPasswordError("Password must be at least 4 characters long.");
      hasError = true;
    }

    if (hasError) return;

    // Mock Login Success
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);

      // Short delay for visual feedback before routing to /role
      setTimeout(() => {
        router.push("/role");
      }, 1500);
    }, 1000);
  };

  return (
    <div className="relative w-full max-w-md select-none">
      {/* Glow highlight behind the card */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-neon-purple/25 to-neon-cyan/15 blur-lg pointer-events-none opacity-80" />

      {/* Main Form Body */}
      <motion.div
        className="relative bg-[#0c0c16]/95 border border-stone-800/60 rounded-2xl p-8 sm:p-10 z-10 flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* SVG Small Logo */}
        <div className="mb-6" style={{ filter: "drop-shadow(0 0 10px rgba(168, 85, 247, 0.3))" }}>
          <svg width="45" height="50" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M40 4 L72 30 L72 62 L40 86 L8 62 L8 30 Z"
              stroke="url(#login-card-stroke)"
              strokeWidth="2"
              fill="rgba(11, 11, 18, 0.4)"
            />
            <circle cx="40" cy="45" r="4.5" fill="#22d3ee" style={{ filter: "drop-shadow(0 0 4px #22d3ee)" }} />
            <defs>
              <linearGradient id="login-card-stroke" x1="8" y1="4" x2="72" y2="86">
                <stop offset="0%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Header */}
        <h2
          className="text-xl sm:text-2xl font-bold tracking-[0.15em] text-[#e8e8f0] text-center mb-1.5 uppercase"
          style={{ fontFamily: "var(--font-cinzel), serif" }}
        >
          Welcome Back
        </h2>
        <p
          className="text-xs sm:text-sm tracking-[0.2em] text-[#9494a8] text-center mb-8 uppercase"
          style={{ fontFamily: "var(--font-cinzel), serif" }}
        >
          Traveler
        </p>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="w-full space-y-6">
          <LoginInput
            label="Email Address"
            type="email"
            value={email}
            onChange={setEmail}
            error={emailError}
            placeholder="e.g. traveler@forge.com"
            required
          />

          <LoginInput
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            error={passwordError}
            placeholder="••••••••"
            required
          />

          {/* Submit Button */}
          <div className="pt-4">
            <LoginButton disabled={isLoading || isSuccess}>
              {isLoading ? "SUMMONING..." : isSuccess ? "ENTERED" : "ENTER THE FORGE"}
            </LoginButton>
          </div>
        </form>

        {/* Decorative Links */}
        <div className="mt-8 text-center">
          <span className="text-xs sm:text-sm text-muted/50 tracking-wider">
            First time in the Hall?{" "}
            <a
              href="#create"
              onClick={(e) => e.preventDefault()}
              className="text-neon-cyan/70 hover:text-neon-cyan hover:underline transition-colors ml-1 font-medium"
            >
              Create Account
            </a>
          </span>
        </div>
      </motion.div>

      {/* Success overlay state inside the card container */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            className="absolute inset-0 bg-[#07070d]/98 rounded-2xl z-30 flex flex-col items-center justify-center p-6 text-center border border-neon-cyan/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Pulsing successful check mark */}
            <motion.div
              className="w-14 h-14 rounded-full border-2 border-neon-cyan flex items-center justify-center text-neon-cyan text-2xl font-bold mb-5"
              initial={{ scale: 0.6, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              style={{ filter: "drop-shadow(0 0 10px rgba(34, 211, 238, 0.4))" }}
              transition={{ type: "spring", stiffness: 200, damping: 10 }}
            >
              ✓
            </motion.div>

            <h3
              className="text-lg sm:text-xl font-bold tracking-[0.15em] text-[#e8e8f0] mb-2 uppercase"
              style={{ fontFamily: "var(--font-cinzel), serif" }}
            >
              Portal Activated
            </h3>
            <p className="text-xs sm:text-sm text-muted/80 tracking-wide max-w-xs">
              Welcome back. The Forge recognizes your spirit...
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
