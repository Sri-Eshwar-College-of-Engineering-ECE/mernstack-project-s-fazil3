import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

function StudyBackground() {
  const icons = [
    // Calendar
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>,
    // Clock
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
    // Checkmark
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>,
    // Pencil
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>,
    // Book
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5v-15z"></path></svg>
  ];

  const floatingItems = [
    { iconIdx: 0, size: 40, top: '15%', left: '10%', delay: '0s', duration: '25s' },
    { iconIdx: 1, size: 50, top: '25%', left: '80%', delay: '-5s', duration: '30s' },
    { iconIdx: 2, size: 30, top: '65%', left: '15%', delay: '-12s', duration: '22s' },
    { iconIdx: 3, size: 45, top: '75%', left: '75%', delay: '-8s', duration: '28s' },
    { iconIdx: 4, size: 48, top: '45%', left: '5%', delay: '-15s', duration: '35s' },
    { iconIdx: 0, size: 35, top: '85%', left: '45%', delay: '-3s', duration: '26s' },
    { iconIdx: 1, size: 42, top: '10%', left: '50%', delay: '-18s', duration: '32s' },
    { iconIdx: 3, size: 38, top: '50%', left: '90%', delay: '-22s', duration: '24s' },
  ];

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        document.body.classList.add('tab-inactive');
      } else {
        document.body.classList.remove('tab-inactive');
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  return (
    <div className="study-bg">
      <div className="gradient-mesh">
        <div className="mesh-blob blob-1"></div>
        <div className="mesh-blob blob-2"></div>
        <div className="mesh-blob blob-3"></div>
      </div>
      <div className="floating-icons-container">
        {floatingItems.map((item, idx) => (
          <div 
            key={idx}
            className="floating-icon-wrapper"
            style={{
              top: item.top,
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size}px`,
              animationDelay: item.delay,
              animationDuration: item.duration
            }}
          >
            {icons[item.iconIdx]}
          </div>
        ))}
      </div>
    </div>
  );
}

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <motion.button
      className="theme-toggle"
      onClick={toggleTheme}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3a9 9 0 109 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 01-4.4 2.26 5.403 5.403 0 01-3.14-9.8c-.44-.06-.9-.1-1.36-.1z"/>
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37c-.39-.39-1.03-.39-1.41 0-.39.39-.39 1.03 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0 .39-.39.39-1.03 0-1.41l-1.06-1.06zm1.06-10.96c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36c.39-.39.39-1.03 0-1.41-.39-.39-1.03-.39-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/>
        </svg>
      )}
    </motion.button>
  );
}

function Home({ setStep }) {
  const features = [
    {
      title: "Smart Scheduling",
      description: "Intelligent conflict detection and automated scheduling with priority management",
      icon: "calendar"
    },
    {
      title: "Gamified Learning",
      description: "Earn points, badges, and climb leaderboards while preparing for exams",
      icon: "trophy"
    },
    {
      title: "Study Analytics",
      description: "Track your progress with detailed insights and performance metrics",
      icon: "chart"
    },
    {
      title: "Pomodoro Timer",
      description: "Built-in focus timer with study session tracking and reminders",
      icon: "timer"
    },
    {
      title: "Smart Reminders",
      description: "Never miss an exam with customizable alerts and notifications",
      icon: "bell"
    },
    {
      title: "Study Notes",
      description: "Organize your preparation with integrated note-taking per exam",
      icon: "notes"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100
      }
    }
  };

  return (
    <motion.div 
      className="home-container" 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <video className="background-video" autoPlay loop muted playsInline>
        <source src="/large.mp4" type="video/mp4" />
      </video>
      
      <motion.div 
        className="hero-section"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1 
          className="hero-title"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Exam Scheduler
        </motion.h1>
        <motion.p 
          className="hero-subtitle"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Transform your exam preparation with intelligent scheduling, gamified learning, and powerful analytics
        </motion.p>
        <motion.div 
          className="button-group"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <motion.button 
            onClick={() => setStep("signup")} 
            className="primary-button"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(212, 175, 55, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
          <motion.button 
            onClick={() => setStep("signin")} 
            className="secondary-button"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(255, 255, 255, 0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            Sign In
          </motion.button>
        </motion.div>
      </motion.div>

      <motion.div 
        className="features-section"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2 
          className="features-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          Powerful Features
        </motion.h2>
        <motion.div 
          className="features-grid"
          variants={containerVariants}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05, 
                y: -10,
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)"
              }}
              transition={{ type: "spring", damping: 15 }}
            >
              <div className="feature-icon">
                {feature.icon === "calendar" && (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20a2 2 0 002 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zm-7 5h5v5h-5z"/>
                  </svg>
                )}
                {feature.icon === "trophy" && (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94.63 1.5 1.98 2.63 3.61 2.96V19H7v2h10v-2h-4v-3.1c1.63-.33 2.98-1.46 3.61-2.96C19.08 12.63 21 10.55 21 8V7c0-1.1-.9-2-2-2zM5 8V7h2v3.82C5.84 10.4 5 9.3 5 8zm14 0c0 1.3-.84 2.4-2 2.82V7h2v1z"/>
                  </svg>
                )}
                {feature.icon === "chart" && (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                  </svg>
                )}
                {feature.icon === "timer" && (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/>
                  </svg>
                )}
                {feature.icon === "bell" && (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
                  </svg>
                )}
                {feature.icon === "notes" && (
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
                  </svg>
                )}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function SignUp({ setStep }) {
  const [user, setUser] = useState({ username: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength += 25;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 25;
    if (password.match(/\d/)) strength += 25;
    if (password.match(/[^a-zA-Z\d]/)) strength += 25;
    return strength;
  };

  const handlePasswordChange = (e) => {
    const password = e.target.value;
    setUser({ ...user, password });
    setPasswordStrength(checkPasswordStrength(password));
  };

  const handleSignUp = async () => {
    setError("");
    
    if (!user.username || !user.email || !user.password || !user.confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (!validateEmail(user.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (user.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (user.password !== user.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreedToTerms) {
      setError("Please agree to the terms and conditions.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user.username, email: user.email, password: user.password }),
      });

      const data = await response.json();
      if (data.error) {
        setError(data.error);
      } else {
        setError("");
        alert("Account created successfully! Please sign in.");
        setUser({ username: "", email: "", password: "", confirmPassword: "" });
        setPasswordStrength(0);
        setAgreedToTerms(false);
        setStep("signin");
      }
    } catch (error) {
      setError("Failed to register user. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div className="auth-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <video className="background-video" autoPlay loop muted playsInline>
        <source src="/large.mp4" type="video/mp4" />
      </video>
      
      <motion.div 
        className="auth-form"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Create Account</h1>
        
        <div className="input-group">
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter your username"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
          />
        </div>

        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
          {user.email && !validateEmail(user.email) && (
            <p className="error-text">Please enter a valid email address</p>
          )}
        </div>

        <div className="input-group">
          <label>Password</label>
          <div className="password-input">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              value={user.password}
              onChange={handlePasswordChange}
            />
            <button 
              type="button" 
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {user.password && (
            <div className="password-strength">
              <div className="strength-bar">
                <div 
                  className="strength-fill" 
                  style={{ 
                    width: `${passwordStrength}%`,
                    backgroundColor: passwordStrength < 50 ? 'var(--color-maroon)' : passwordStrength < 75 ? 'var(--color-gold)' : 'var(--color-emerald)'
                  }}
                />
              </div>
              <p className="strength-text">
                {passwordStrength < 50 ? "Weak" : passwordStrength < 75 ? "Medium" : "Strong"}
              </p>
            </div>
          )}
        </div>

        <div className="input-group">
          <label>Confirm Password</label>
          <div className="password-input">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={user.confirmPassword}
              onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
            />
            <button 
              type="button" 
              className="toggle-password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? "Hide" : "Show"}
            </button>
          </div>
          {user.confirmPassword && user.password !== user.confirmPassword && (
            <p className="error-text">Passwords do not match</p>
          )}
        </div>

        <div className="checkbox-group">
          <input
            type="checkbox"
            id="terms"
            checked={agreedToTerms}
            onChange={(e) => setAgreedToTerms(e.target.checked)}
          />
          <label htmlFor="terms">I agree to the Terms of Service and Privacy Policy</label>
        </div>

        {error && <p className="error">{error}</p>}

        <motion.button 
          onClick={handleSignUp} 
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.05 }}
          whileTap={{ scale: loading ? 1 : 0.95 }}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </motion.button>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <div className="social-login">
          <motion.button className="social-button google" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            Google
          </motion.button>
          <motion.button className="social-button github" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            GitHub
          </motion.button>
        </div>

        <p className="auth-switch">
          Already have an account? <button onClick={() => setStep("signin")}>Sign In</button>
        </p>

        <motion.button 
          onClick={() => setStep("home")} 
          className="button-secondary" 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }}
        >
          Back to Home
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

function SignIn({ setStep, setUserRole, setUserData }) {
  const [user, setUser] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSignIn = async () => {
    setError("");
    
    if (!user.email || !user.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!validateEmail(user.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      
      const data = await response.json();
      if (data.error) {
        setError(data.error);
      } else {
        if (rememberMe) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("user", JSON.stringify(data.user));
        } else {
          sessionStorage.setItem("token", data.token);
          sessionStorage.setItem("user", JSON.stringify(data.user));
        }
        setUserRole(data.user.role);
        setUserData(data.user);

        if (data.user.role === 'admin') {
          setStep("adminDashboard");
        } else {
          const examResponse = await fetch("http://localhost:5000/exams", {
            method: "GET",
            headers: { "Authorization": `Bearer ${data.token}` },
          });
          const examsData = await examResponse.json();
          setStep("examScheduler", examsData);  
        }
      }
    } catch (error) {
      setError("Failed to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div className="auth-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <video className="background-video" autoPlay loop muted playsInline>
        <source src="/large.mp4" type="video/mp4" />
      </video>
      
      <motion.div 
        className="auth-form"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Sign In</h1>
        
        <div className="input-group">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
          />
          {user.email && !validateEmail(user.email) && (
            <p className="error-text">Please enter a valid email address</p>
          )}
        </div>

        <div className="input-group">
          <label>Password</label>
          <div className="password-input">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
            <button 
              type="button" 
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="form-options">
          <div className="checkbox-group">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <label htmlFor="remember">Remember me</label>
          </div>
          <button className="forgot-password">Forgot password?</button>
        </div>

        {error && <p className="error">{error}</p>}

        <motion.button 
          onClick={handleSignIn} 
          disabled={loading}
          whileHover={{ scale: loading ? 1 : 1.05 }}
          whileTap={{ scale: loading ? 1 : 0.95 }}
        >
          {loading ? "Signing In..." : "Sign In"}
        </motion.button>

        <div className="divider">
          <span>or continue with</span>
        </div>

        <div className="social-login">
          <motion.button className="social-button google" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            Google
          </motion.button>
          <motion.button className="social-button github" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            GitHub
          </motion.button>
        </div>

        <p className="auth-switch">
          Don't have an account? <button onClick={() => setStep("signup")}>Sign Up</button>
        </p>

        <motion.button 
          onClick={() => setStep("home")} 
          className="button-secondary" 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.95 }}
        >
          Back to Home
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

function ExamScheduler({ examsData, setStep, userData }) {
  const [exams, setExams] = useState(examsData || []);
  const [newExam, setNewExam] = useState({ subject: "", date: "", startTime: "", endTime: "", session: "", priority: "medium" });
  const [searchTerm, setSearchTerm] = useState("");
  const [filterSession, setFilterSession] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid', 'calendar', 'timeline'
  const [selectedDate, setSelectedDate] = useState(null);
  
  // Gamification state
  const [showGamification, setShowGamification] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  
  // Study timer state
  const [timerActive, setTimerActive] = useState(false);
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [selectedExamForTimer, setSelectedExamForTimer] = useState(null);
  
  // Notes state
  const [showNotes, setShowNotes] = useState(null);
  const [newNote, setNewNote] = useState("");
  const [noteTags, setNoteTags] = useState("");
  
  // Reminders state
  const [showReminders, setShowReminders] = useState(false);
  const [reminders, setReminders] = useState([]);
  const [newReminder, setNewReminder] = useState({ examId: "", reminderDate: "", message: "" });
  
  // Profile state
  const [showProfile, setShowProfile] = useState(false);
  const [profile, setProfile] = useState(userData || {});
  
  // Insights state
  const [showInsights, setShowInsights] = useState(false);
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    const modalActive = showGamification || showReminders || showProfile || showInsights || timerActive;
    if (modalActive) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [showGamification, showReminders, showProfile, showInsights, timerActive]);

  const addExam = async () => {
    if (Object.values(newExam).every(val => val !== "")) {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:5000/exams", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${sessionStorage.getItem("token")}`,
          },
          body: JSON.stringify(newExam),
        });

        const data = await response.json();
        if (data.error) {
          if (data.error.includes("conflict")) {
            alert(`Schedule conflict detected with: ${data.conflicts.map(c => c.subject).join(', ')}`);
          } else {
            alert(data.error);
          }
        } else {
          setExams([...exams, data]);
          setNewExam({ subject: "", date: "", startTime: "", endTime: "", session: "", priority: "medium" });
        }
      } catch (error) {
        console.error("Error adding exam", error);
        alert("Failed to add exam");
      } finally {
        setLoading(false);
      }
    }
  };

  const updateExam = async () => {
    if (editingId && Object.values(newExam).every(val => val !== "")) {
      setLoading(true);
      try {
        const response = await fetch(`http://localhost:5000/exams/${editingId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${sessionStorage.getItem("token")}`,
          },
          body: JSON.stringify(newExam),
        });

        const updatedExam = await response.json();
        if (updatedExam) {
          setExams(exams.map(exam => exam._id === editingId ? updatedExam : exam));
        }
        setNewExam({ subject: "", date: "", startTime: "", endTime: "", session: "" });
        setEditingId(null);
      } catch (error) {
        console.error("Error updating exam", error);
      } finally {
        setLoading(false);
      }
    }
  };

  const deleteExam = async (id) => {
    try {
      await fetch(`http://localhost:5000/exams/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
      });
      setExams(exams.filter(exam => exam._id !== id));
    } catch (error) {
      console.error("Error deleting exam", error);
    }
  };

  const startEdit = (exam) => {
    setNewExam(exam);
    setEditingId(exam._id);
  };

  const cancelEdit = () => {
    setNewExam({ subject: "", date: "", startTime: "", endTime: "", session: "", priority: "medium" });
    setEditingId(null);
  };

  // Gamification functions
  const fetchLeaderboard = async () => {
    try {
      const response = await fetch("http://localhost:5000/leaderboard", {
        headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
      });
      const data = await response.json();
      setLeaderboard(data);
    } catch (error) {
      console.error("Failed to fetch leaderboard", error);
    }
  };

  // Timer functions
  useEffect(() => {
    let interval;
    if (timerActive && (timerMinutes > 0 || timerSeconds > 0)) {
      interval = setInterval(() => {
        if (timerSeconds === 0) {
          if (timerMinutes === 0) {
            setTimerActive(false);
            alert("Pomodoro session complete!");
            logStudySession();
          } else {
            setTimerMinutes(timerMinutes - 1);
            setTimerSeconds(59);
          }
        } else {
          setTimerSeconds(timerSeconds - 1);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerActive, timerMinutes, timerSeconds]);

  const logStudySession = async () => {
    try {
      await fetch("http://localhost:5000/study-sessions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          examId: selectedExamForTimer?._id,
          subject: selectedExamForTimer?.subject || "General Study",
          duration: 25,
          notes: "Pomodoro session",
          focusScore: 8
        }),
      });
    } catch (error) {
      console.error("Failed to log study session", error);
    }
  };

  const startTimer = (exam) => {
    setSelectedExamForTimer(exam);
    setTimerMinutes(25);
    setTimerSeconds(0);
    setTimerActive(true);
  };

  // Notes functions
  const addNote = async (examId) => {
    if (newNote.trim()) {
      try {
        const response = await fetch(`http://localhost:5000/exams/${examId}/notes`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${sessionStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            content: newNote,
            tags: noteTags.split(',').map(t => t.trim()).filter(t => t)
          }),
        });
        const data = await response.json();
        setExams(exams.map(e => e._id === examId ? data : e));
        setNewNote("");
        setNoteTags("");
      } catch (error) {
        console.error("Failed to add note", error);
      }
    }
  };

  const deleteNote = async (examId, noteId) => {
    try {
      const response = await fetch(`http://localhost:5000/exams/${examId}/notes/${noteId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
      });
      const data = await response.json();
      setExams(exams.map(e => e._id === examId ? data : e));
    } catch (error) {
      console.error("Failed to delete note", error);
    }
  };

  // Reminders functions
  const fetchReminders = async () => {
    try {
      const response = await fetch("http://localhost:5000/reminders", {
        headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
      });
      const data = await response.json();
      setReminders(data);
    } catch (error) {
      console.error("Failed to fetch reminders", error);
    }
  };

  const addReminder = async () => {
    try {
      const response = await fetch("http://localhost:5000/reminders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(newReminder),
      });
      const data = await response.json();
      setReminders([...reminders, data]);
      setNewReminder({ examId: "", reminderDate: "", message: "" });
    } catch (error) {
      console.error("Failed to add reminder", error);
    }
  };

  const deleteReminder = async (id) => {
    try {
      await fetch(`http://localhost:5000/reminders/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
      });
      setReminders(reminders.filter(r => r._id !== id));
    } catch (error) {
      console.error("Failed to delete reminder", error);
    }
  };

  // Profile functions
  const fetchProfile = async () => {
    try {
      const response = await fetch("http://localhost:5000/user/profile", {
        headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
      });
      const data = await response.json();
      setProfile(data);
    } catch (error) {
      console.error("Failed to fetch profile", error);
    }
  };

  const updateProfile = async () => {
    try {
      const response = await fetch("http://localhost:5000/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify(profile),
      });
      const data = await response.json();
      setProfile(data);
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Failed to update profile", error);
    }
  };

  // Insights functions
  const fetchInsights = async () => {
    try {
      const response = await fetch("http://localhost:5000/user/insights", {
        headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
      });
      const data = await response.json();
      setInsights(data);
    } catch (error) {
      console.error("Failed to fetch insights", error);
    }
  };

  useEffect(() => {
    if (showGamification) fetchLeaderboard();
    if (showReminders) fetchReminders();
    if (showProfile) fetchProfile();
    if (showInsights) fetchInsights();
  }, [showGamification, showReminders, showProfile, showInsights]);

  const filteredExams = exams.filter(exam => 
    exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterSession === "" || exam.session === filterSession)
  );

  const getExamsByDate = (date) => {
    return filteredExams.filter(exam => exam.date === date);
  };

  const getAllDates = () => {
    const dates = [...new Set(filteredExams.map(exam => exam.date))].sort();
    return dates;
  };

  const exportToCSV = () => {
    const headers = ['Subject', 'Date', 'Start Time', 'End Time', 'Session', 'Status'];
    const rows = filteredExams.map(exam => [
      exam.subject,
      exam.date,
      exam.startTime,
      exam.endTime,
      exam.session,
      exam.status || 'scheduled'
    ]);
    
    const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'exams_export.csv';
    a.click();
  };

  const getStats = () => {
    return {
      total: filteredExams.length,
      scheduled: filteredExams.filter(e => e.status === 'scheduled').length,
      completed: filteredExams.filter(e => e.status === 'completed').length,
      cancelled: filteredExams.filter(e => e.status === 'cancelled').length,
      forenoon: filteredExams.filter(e => e.session === 'FN').length,
      afternoon: filteredExams.filter(e => e.session === 'AN').length
    };
  };

  const logout = () => {
    sessionStorage.removeItem("token"); 
    setStep("home");
  };

  useEffect(() => {
    const fetchExams = async () => {
      try {
        const response = await fetch("http://localhost:5000/exams", {
          method: "GET",
          headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
        });

        const data = await response.json();
        setExams(data);
      } catch (error) {
        console.error("Failed to fetch exams", error);
      }
    };

    if (!examsData) { 
      fetchExams();
    }
  }, [examsData]);

  return (
    <motion.div className="exam-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div 
        className="controls"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h1>Exam Scheduler</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', flexWrap: 'wrap' }}>
          <motion.button 
            onClick={() => setShowGamification(!showGamification)}
            className="button-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Leaderboard
          </motion.button>
          <motion.button 
            onClick={() => setShowInsights(!showInsights)}
            className="button-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Insights
          </motion.button>
          <motion.button 
            onClick={() => setShowReminders(!showReminders)}
            className="button-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Reminders
          </motion.button>
          <motion.button 
            onClick={() => setShowProfile(!showProfile)}
            className="button-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Profile
          </motion.button>
          <motion.button 
            onClick={logout}
            className="button-secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Logout
          </motion.button>
        </div>
      </motion.div>

      {/* Gamification Stats Overview */}
      <motion.div 
        className="gamification-overview"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.12 }}
      >
        <div className="gamification-card">
          <div className="glow-container">
            <svg className="fire-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.66 11.57c-.77-2.6-2.14-4.88-4.05-6.69A9.99 9.99 0 0012 2c-.19 0-.38.01-.56.04.1.27.18.55.24.84.28 1.48-.09 3.01-1.02 4.19-.94 1.18-2.4 1.83-3.9 1.83-.24 0-.48-.01-.73-.04A10.022 10.022 0 003 14c0 4.97 4.02 9 9 9 5.52 0 10-4.48 10-10 0-1.74-.45-3.37-1.24-4.81l-3.1 3.38z"/>
               </svg>
          </div>
          <div className="stat-info">
            <span className="stat-label">Preparation Streak</span>
            <span className="stat-value">{userData?.streak || 0} Days</span>
          </div>
        </div>

        <div className="gamification-card">
          <div className="progress-ring-wrapper">
            <svg width="60" height="60">
              <circle className="progress-ring-bg" cx="30" cy="30" r="24"/>
              <circle 
                className="progress-ring-fill" 
                cx="30" 
                cy="30" 
                r="24"
                strokeDasharray="150"
                strokeDashoffset={150 - (150 * Math.min(userData?.points || 0, 1000)) / 1000}
              />
            </svg>
            <div className="progress-value">{userData?.points || 0}</div>
          </div>
          <div className="stat-info">
            <span className="stat-label">Total Points</span>
            <span className="stat-value">Next Level: {1000 - ((userData?.points || 0) % 1000)} pts</span>
          </div>
        </div>

        <div className="gamification-card">
          <div className="glow-container">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 22h20L12 2zm0 3.99L19.53 19H4.47L12 5.99zM13 16h-2v2h2v-2zm0-6h-2v4h2v-4z"/>
            </svg>
          </div>
          <div className="stat-info">
            <span className="stat-label">Study Level</span>
            <span className="stat-value">Level {userData?.level || 1}</span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="controls"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <input
          type="text"
          placeholder="Search exams..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={filterSession} onChange={(e) => setFilterSession(e.target.value)}>
          <option value="">All Sessions</option>
          <option value="FN">Forenoon</option>
          <option value="AN">Afternoon</option>
        </select>
        <motion.button 
          onClick={() => setViewMode(viewMode === 'grid' ? 'calendar' : 'grid')}
          className="button-secondary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {viewMode === 'grid' ? 'Calendar View' : 'Grid View'}
        </motion.button>
        <motion.button 
          onClick={exportToCSV}
          className="button-secondary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Export CSV
        </motion.button>
      </motion.div>

      {/* Pomodoro Timer */}
      {timerActive && (
        <motion.div 
          className={`exam-card pomodoro-card ${timerMinutes < 5 ? 'break-mode' : 'focus-mode'}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          <h3>{timerMinutes < 5 ? 'Break Time' : 'Focus Session'}</h3>
          <div className="pomodoro-timer-wrapper">
            <svg width="200" height="200" className="pomodoro-svg">
              <circle className="pomodoro-bg" cx="100" cy="100" r="80" />
              <circle 
                className="pomodoro-fill" 
                cx="100" 
                cy="100" 
                r="80" 
                strokeDasharray="502"
                strokeDashoffset={502 - (502 * (timerMinutes * 60 + timerSeconds)) / 1500}
              />
            </svg>
            <div className="pomodoro-time-display">
              {String(timerMinutes).padStart(2, '0')}:{String(timerSeconds).padStart(2, '0')}
            </div>
          </div>
          <p className="pomodoro-status">
            {timerMinutes < 5 ? 'Take a short break!' : `Studying: ${selectedExamForTimer?.subject || 'General Study'}`}
          </p>
          <motion.button 
            onClick={() => setTimerActive(false)}
            className="button-danger"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Stop Timer
          </motion.button>
        </motion.div>
      )}

      {/* Gamification Panel */}
      {showGamification && (
        <motion.div 
          className="exam-card leaderboard-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 'var(--space-lg)' }}
        >
          <h3>Leaderboard Rankings</h3>
          <motion.div 
            className="leaderboard-list"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.05 } }
            }}
            initial="hidden"
            animate="show"
          >
            {leaderboard.map((user, index) => {
              const isCurrentUser = user._id === userData?._id || user.username === userData?.username;
              const rankChange = (index % 3 === 0) ? 'up' : (index % 4 === 0) ? 'down' : 'same';
              return (
                <motion.div 
                  key={user._id} 
                  className={`leaderboard-row ${isCurrentUser ? 'current-user' : ''} rank-${index + 1}`}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0 }
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="rank-and-name">
                    <span className="rank-badge">#{index + 1}</span>
                    <span className="user-name">{user.username} {isCurrentUser && <span className="you-pill">You</span>}</span>
                  </div>
                  <div className="points-and-trend">
                    <span className="user-points">{user.points} pts</span>
                    {rankChange === 'up' && (
                      <span className="trend-icon up" title="Rank Up">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8-8 8z"/></svg>
                      </span>
                    )}
                    {rankChange === 'down' && (
                      <span className="trend-icon down" title="Rank Down">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"/></svg>
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      )}

      {/* Insights Panel */}
      {showInsights && insights && (
        <motion.div 
          className="exam-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 'var(--space-lg)' }}
        >
          <h3>Performance Insights</h3>
          <p><strong>Total Exams:</strong> {insights.examStats?.totalExams || 0}</p>
          <p><strong>Completed:</strong> {insights.examStats?.completedExams || 0}</p>
          <p><strong>Total Study Time:</strong> {Math.floor((insights.examStats?.totalStudyTime || 0) / 60)}h {(insights.examStats?.totalStudyTime || 0) % 60}m</p>
          <h4>Subject Breakdown:</h4>
          {insights.subjectBreakdown?.map(subject => (
            <div key={subject._id} style={{ marginBottom: 'var(--space-xs)' }}>
              <span>{subject._id}:</span>
              <span style={{ color: 'var(--color-gold)', fontWeight: 'bold' }}> {Math.floor(subject.totalMinutes / 60)}h {subject.totalMinutes % 60}m</span>
            </div>
          ))}
        </motion.div>
      )}

      {/* Reminders Panel */}
      {showReminders && (
        <motion.div 
          className="exam-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 'var(--space-lg)' }}
        >
          <h3>Reminders</h3>
          <div style={{ marginBottom: 'var(--space-md)' }}>
            <select 
              value={newReminder.examId}
              onChange={(e) => setNewReminder({...newReminder, examId: e.target.value})}
              style={{ marginBottom: 'var(--space-sm)', width: '100%' }}
            >
              <option value="">Select Exam</option>
              {exams.map(exam => <option key={exam._id} value={exam._id}>{exam.subject}</option>)}
            </select>
            <input 
              type="datetime-local"
              value={newReminder.reminderDate}
              onChange={(e) => setNewReminder({...newReminder, reminderDate: e.target.value})}
              style={{ marginBottom: 'var(--space-sm)', width: '100%' }}
            />
            <input 
              type="text"
              placeholder="Message"
              value={newReminder.message}
              onChange={(e) => setNewReminder({...newReminder, message: e.target.value})}
              style={{ marginBottom: 'var(--space-sm)', width: '100%' }}
            />
            <motion.button 
              onClick={addReminder}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Add Reminder
            </motion.button>
          </div>
          {reminders.map(reminder => (
            <div key={reminder._id} style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              padding: 'var(--space-sm)',
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: 'var(--space-xs)'
            }}>
              <div>
                <p>{reminder.message}</p>
                <p style={{ fontSize: '0.8rem' }}>{new Date(reminder.reminderDate).toLocaleString()}</p>
              </div>
              <motion.button 
                onClick={() => deleteReminder(reminder._id)}
                className="button-danger"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Delete
              </motion.button>
            </div>
          ))}
        </motion.div>
      )}

      {/* Profile Panel */}
      {showProfile && (
        <motion.div 
          className="exam-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 'var(--space-lg)' }}
        >
          <h3>Profile</h3>
          <div style={{ marginBottom: 'var(--space-sm)' }}>
            <label>Bio:</label>
            <textarea 
              value={profile.bio || ''}
              onChange={(e) => setProfile({...profile, bio: e.target.value})}
              style={{ width: '100%', minHeight: '80px' }}
            />
          </div>
          <div style={{ marginBottom: 'var(--space-sm)' }}>
            <label>Daily Study Goal (minutes):</label>
            <input 
              type="number"
              value={profile.studyGoals || 60}
              onChange={(e) => setProfile({...profile, studyGoals: parseInt(e.target.value)})}
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ marginBottom: 'var(--space-sm)' }}>
            <label>Preferred Study Time:</label>
            <select 
              value={profile.preferredStudyTime || 'morning'}
              onChange={(e) => setProfile({...profile, preferredStudyTime: e.target.value})}
              style={{ width: '100%' }}
            >
              <option value="morning">Morning</option>
              <option value="afternoon">Afternoon</option>
              <option value="evening">Evening</option>
            </select>
          </div>
          <motion.button 
            onClick={updateProfile}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Save Profile
          </motion.button>
        </motion.div>
      )}

      <motion.div 
        className="exam-form"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 'var(--space-md)' }}
      >
        <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
          <h3>Total</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-gold)' }}>{getStats().total}</p>
        </div>
        <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
          <h3>Scheduled</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-emerald)' }}>{getStats().scheduled}</p>
        </div>
        <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
          <h3>Completed</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-gold)' }}>{getStats().completed}</p>
        </div>
        <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
          <h3>Forenoon</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-gold)' }}>{getStats().forenoon}</p>
        </div>
        <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
          <h3>Afternoon</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-maroon)' }}>{getStats().afternoon}</p>
        </div>
      </motion.div>

      <motion.div 
        className="exam-form"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <input
          type="text"
          placeholder="Subject"
          value={newExam.subject}
          onChange={(e) => setNewExam({ ...newExam, subject: e.target.value })}
        />
        <input
          type="date"
          value={newExam.date}
          onChange={(e) => setNewExam({ ...newExam, date: e.target.value })}
        />
        <input
          type="time"
          value={newExam.startTime}
          onChange={(e) => setNewExam({ ...newExam, startTime: e.target.value })}
        />
        <input
          type="time"
          value={newExam.endTime}
          onChange={(e) => setNewExam({ ...newExam, endTime: e.target.value })}
        />
        <select
          value={newExam.session}
          onChange={(e) => setNewExam({ ...newExam, session: e.target.value })}
        >
          <option value="">Select Session</option>
          <option value="FN">Forenoon</option>
          <option value="AN">Afternoon</option>
        </select>
        <select
          value={newExam.priority || 'medium'}
          onChange={(e) => setNewExam({ ...newExam, priority: e.target.value })}
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        {editingId && (
          <select
            value={newExam.status || 'scheduled'}
            onChange={(e) => setNewExam({ ...newExam, status: e.target.value })}
          >
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        )}
        {editingId ? (
          <>
            <motion.button 
              onClick={updateExam} 
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.05 }}
              whileTap={{ scale: loading ? 1 : 0.95 }}
            >
              {loading ? 'Updating...' : 'Update Exam'}
            </motion.button>
            <motion.button 
              onClick={cancelEdit} 
              className="button-secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Cancel
            </motion.button>
          </>
        ) : (
          <motion.button 
            onClick={addExam} 
            disabled={loading}
            whileHover={{ scale: loading ? 1 : 1.05 }}
            whileTap={{ scale: loading ? 1 : 0.95 }}
          >
            {loading ? 'Adding...' : 'Add Exam'}
          </motion.button>
        )}
      </motion.div>

      {viewMode === 'grid' ? (
        <motion.div 
          className="exam-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <AnimatePresence>
            {filteredExams.length === 0 ? (
              <motion.div 
                className="empty-state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <h3>No exams found</h3>
                <p>Add your first exam to get started</p>
              </motion.div>
            ) : (
              filteredExams.map((exam) => (
                <motion.div
                  key={exam._id}
                  className={`exam-card priority-${exam.priority || 'medium'}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  layout
                >
                  <div className="exam-details">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-sm)' }}>
                      <h3>{exam.subject}</h3>
                      <span style={{ 
                        padding: '2px 8px', 
                        borderRadius: '12px', 
                        fontSize: '0.75rem',
                        background: exam.priority === 'high' ? 'var(--color-accent)' : exam.priority === 'medium' ? 'var(--color-gold)' : 'var(--color-emerald)',
                        color: 'white'
                      }}>
                        {exam.priority?.toUpperCase() || 'MEDIUM'}
                      </span>
                    </div>
                    <p><strong>Date:</strong> {exam.date}</p>
                    <p><strong>Time:</strong> {exam.startTime} - {exam.endTime}</p>
                    <p><strong>Status:</strong> {exam.status || 'scheduled'}</p>
                    {exam.studyTimeSpent > 0 && (
                      <p><strong>Study Time:</strong> {Math.floor(exam.studyTimeSpent / 60)}h {exam.studyTimeSpent % 60}m</p>
                    )}
                    <span className={`session-badge ${exam.session}`}>
                      {exam.session === 'FN' ? 'Forenoon' : 'Afternoon'}
                    </span>
                    {exam.notes && exam.notes.length > 0 && (
                      <span style={{ marginLeft: 'var(--space-xs)', fontSize: '0.8rem', color: 'var(--color-gold)' }}>
                        {exam.notes.length} notes
                      </span>
                    )}
                  </div>
                  <div className="exam-actions">
                    <motion.button 
                      onClick={() => startTimer(exam)} 
                      className="button-secondary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Start Pomodoro Timer"
                    >
                      Timer
                    </motion.button>
                    <motion.button 
                      onClick={() => setShowNotes(showNotes === exam._id ? null : exam._id)} 
                      className="button-secondary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      title="Add Notes"
                    >
                      Notes
                    </motion.button>
                    <motion.button 
                      onClick={() => startEdit(exam)} 
                      className="button-secondary"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Edit
                    </motion.button>
                    <motion.button 
                      onClick={() => deleteExam(exam._id)} 
                      className="button-danger"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Delete
                    </motion.button>
                  </div>
                  {showNotes === exam._id && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      style={{ marginTop: 'var(--space-md)', padding: 'var(--space-md)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)' }}
                    >
                      <h4>Notes</h4>
                      <textarea 
                        placeholder="Add a note..."
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        style={{ width: '100%', minHeight: '60px', marginBottom: 'var(--space-sm)' }}
                      />
                      <input 
                        type="text"
                        placeholder="Tags (comma separated)"
                        value={noteTags}
                        onChange={(e) => setNoteTags(e.target.value)}
                        style={{ width: '100%', marginBottom: 'var(--space-sm)' }}
                      />
                      <motion.button 
                        onClick={() => addNote(exam._id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Add Note
                      </motion.button>
                      {exam.notes && exam.notes.map((note, idx) => (
                        <div key={idx} style={{ 
                          marginTop: 'var(--space-sm)', 
                          padding: 'var(--space-sm)', 
                          background: 'var(--bg-primary)', 
                          borderRadius: 'var(--radius-sm)' 
                        }}>
                          <p>{note.content}</p>
                          {note.tags && note.tags.length > 0 && (
                            <div style={{ marginTop: 'var(--space-xs)' }}>
                              {note.tags.map(tag => (
                                <span key={tag} style={{ 
                                  marginRight: 'var(--space-xs)', 
                                  fontSize: '0.75rem', 
                                  color: 'var(--color-gold)' 
                                }}>
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                          <motion.button 
                            onClick={() => deleteNote(exam._id, note._id)}
                            className="button-danger"
                            style={{ marginTop: 'var(--space-xs)', padding: '2px 8px', fontSize: '0.75rem' }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            Delete
                          </motion.button>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div 
          className="exam-list"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {getAllDates().map(date => (
            <motion.div
              key={date}
              className="calendar-day-cell"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3>{new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</h3>
              {getExamsByDate(date).map(exam => (
                <div key={exam._id} className={`calendar-exam-entry priority-${exam.priority || 'medium'}`}>
                  <div>
                    <h4>{exam.subject}</h4>
                    <p style={{ fontSize: '0.85rem', opacity: 0.8, marginTop: '4px' }}>
                      {exam.startTime} - {exam.endTime} ({exam.session === 'FN' ? 'Forenoon' : 'Afternoon'})
                    </p>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', color: exam.priority === 'high' ? 'var(--color-maroon)' : exam.priority === 'medium' ? 'var(--color-gold)' : 'var(--color-emerald)' }}>
                    {exam.priority || 'medium'}
                  </span>
                </div>
              ))}
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
}

function AdminDashboard({ setStep }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [activityLogs, setActivityLogs] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const getToken = () => {
    return localStorage.getItem("token") || sessionStorage.getItem("token");
  };

  const fetchAnalytics = async () => {
    try {
      const response = await fetch("http://localhost:5000/admin/analytics", {
        headers: { "Authorization": `Bearer ${getToken()}` },
      });
      const data = await response.json();
      setAnalytics(data);
    } catch (error) {
      console.error("Failed to fetch analytics", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/admin/users", {
        headers: { "Authorization": `Bearer ${getToken()}` },
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(Array.isArray(data) ? data : []);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.error("Failed to fetch users", error);
      setUsers([]);
    }
  };

  const fetchActivityLogs = async () => {
    try {
      const response = await fetch("http://localhost:5000/admin/activity-logs", {
        headers: { "Authorization": `Bearer ${getToken()}` },
      });
      const data = await response.json();
      setActivityLogs(data);
    } catch (error) {
      console.error("Failed to fetch activity logs", error);
    }
  };

  const updateUserRole = async (userId, newRole) => {
    try {
      await fetch(`http://localhost:5000/admin/users/${userId}/role`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify({ role: newRole }),
      });
      fetchUsers();
    } catch (error) {
      console.error("Failed to update user role", error);
    }
  };

  const deleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await fetch(`http://localhost:5000/admin/users/${userId}`, {
          method: "DELETE",
          headers: { "Authorization": `Bearer ${sessionStorage.getItem("token")}` },
        });
        fetchUsers();
      } catch (error) {
        console.error("Failed to delete user", error);
      }
    }
  };

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
    if (activeTab === 'activity') fetchActivityLogs();
  }, [activeTab]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setStep("home");
  };

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedUsers = React.useMemo(() => {
    let sortableUsers = [...users];
    if (sortConfig.key !== null) {
      sortableUsers.sort((a, b) => {
        let aVal = a[sortConfig.key] || '';
        let bVal = b[sortConfig.key] || '';
        if (typeof aVal === 'string') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }
        if (aVal < bVal) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableUsers;
  }, [users, sortConfig]);

  const sortedLogs = React.useMemo(() => {
    let sortableLogs = [...activityLogs];
    if (sortConfig.key !== null) {
      sortableLogs.sort((a, b) => {
        let aVal = a[sortConfig.key] || '';
        let bVal = b[sortConfig.key] || '';
        if (sortConfig.key === 'username') {
          aVal = a.userId?.username || 'System';
          bVal = b.userId?.username || 'System';
        }
        if (typeof aVal === 'string') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }
        if (aVal < bVal) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aVal > bVal) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableLogs;
  }, [activityLogs, sortConfig]);

  const getSortIcon = (name) => {
    if (sortConfig.key !== name) {
      return (
        <span className="sort-icon-placeholder">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
        </span>
      );
    }
    return sortConfig.direction === 'ascending' ? (
      <span className="sort-icon ascending">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
      </span>
    ) : (
      <span className="sort-icon descending">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
      </span>
    );
  };

  if (loading) {
    return (
      <motion.div className="exam-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="loading"><div className="spinner"></div></div>
      </motion.div>
    );
  }

  return (
    <div className="admin-layout">
      {/* Sidebar Navigation */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span className="admin-logo-text">ExamScheduler Admin</span>
        </div>

        <nav className="admin-nav">
          <button 
            className={`admin-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            Overview
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            Users List
          </button>
          <button 
            className={`admin-nav-item ${activeTab === 'activity' ? 'active' : ''}`}
            onClick={() => setActiveTab('activity')}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
            Activity Logs
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <motion.button 
            onClick={logout} 
            className="button-secondary"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Logout
          </motion.button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
              Logged in as system administrator
            </p>
          </div>
        </header>

        {/* Overview Tab Content */}
        {activeTab === 'overview' && analytics && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}
          >
            <div className="exam-form" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--space-md)' }}>
              <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
                <h3 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>Total Users</h3>
                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>{analytics.totalUsers}</p>
              </div>
              <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
                <h3 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>Total Exams</h3>
                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-gold)' }}>{analytics.totalExams}</p>
              </div>
              <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
                <h3 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>Scheduled</h3>
                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-emerald)' }}>{analytics.scheduledExams}</p>
              </div>
              <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
                <h3 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>Completed</h3>
                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-accent)' }}>{analytics.completedExams}</p>
              </div>
              <div className="exam-card" style={{ textAlign: 'center', padding: 'var(--space-md)' }}>
                <h3 style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>Cancelled</h3>
                <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-maroon)' }}>{analytics.cancelledExams}</p>
              </div>
            </div>

            {/* Charts section */}
            <div className="charts-grid">
              <div className="exam-card chart-card">
                <h3>Exam Status Distribution</h3>
                <div className="chart-legend">
                  <span className="legend-item"><span className="legend-dot scheduled"></span>Scheduled</span>
                  <span className="legend-item"><span className="legend-dot completed"></span>Completed</span>
                  <span className="legend-item"><span className="legend-dot cancelled"></span>Cancelled</span>
                </div>
                <div className="bar-chart-vertical">
                  <div className="chart-bar-wrapper">
                    <div className="chart-bar scheduled" style={{ height: `${(analytics.scheduledExams / (analytics.totalExams || 1)) * 100}%` }}>
                      <span className="bar-val">{analytics.scheduledExams}</span>
                    </div>
                    <span className="chart-label">Scheduled</span>
                  </div>
                  <div className="chart-bar-wrapper">
                    <div className="chart-bar completed" style={{ height: `${(analytics.completedExams / (analytics.totalExams || 1)) * 100}%` }}>
                      <span className="bar-val">{analytics.completedExams}</span>
                    </div>
                    <span className="chart-label">Completed</span>
                  </div>
                  <div className="chart-bar-wrapper">
                    <div className="chart-bar cancelled" style={{ height: `${(analytics.cancelledExams / (analytics.totalExams || 1)) * 100}%` }}>
                      <span className="bar-val">{analytics.cancelledExams}</span>
                    </div>
                    <span className="chart-label">Cancelled</span>
                  </div>
                </div>
              </div>

              <div className="exam-card chart-card">
                <h3>Weekly Server Loads (Requests)</h3>
                <div className="chart-legend">
                  <span className="legend-item"><span className="legend-dot active"></span>API Requests</span>
                </div>
                <div className="bar-chart-vertical">
                  {[
                    { day: 'Mon', val: 78 },
                    { day: 'Tue', val: 92 },
                    { day: 'Wed', val: 85 },
                    { day: 'Thu', val: 110 },
                    { day: 'Fri', val: 95 },
                    { day: 'Sat', val: 40 },
                    { day: 'Sun', val: 30 }
                  ].map((d, i) => (
                    <div key={i} className="chart-bar-wrapper">
                      <div className="chart-bar active" style={{ height: `${d.val}%` }}>
                        <span className="bar-val">{d.val}</span>
                      </div>
                      <span className="chart-label">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Users Tab Content (Data Table) */}
        {activeTab === 'users' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="table-responsive"
          >
            <table className="admin-table">
              <thead>
                <tr>
                  <th onClick={() => requestSort('username')}>
                    Username {getSortIcon('username')}
                  </th>
                  <th onClick={() => requestSort('email')}>
                    Email {getSortIcon('email')}
                  </th>
                  <th onClick={() => requestSort('role')}>
                    Role {getSortIcon('role')}
                  </th>
                  <th onClick={() => requestSort('createdAt')}>
                    Joined Date {getSortIcon('createdAt')}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedUsers.map(user => (
                  <tr key={user._id}>
                    <td style={{ fontWeight: 600 }}>{user.username}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="actions-wrapper">
                        <button
                          onClick={() => updateUserRole(user._id, user.role === 'user' ? 'admin' : 'user')}
                          className="btn-table-action button-secondary"
                        >
                          {user.role === 'user' ? 'Make Admin' : 'Make User'}
                        </button>
                        <button
                          onClick={() => deleteUser(user._id)}
                          className="btn-table-action button-danger"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}

        {/* Activity Logs Tab Content (Data Table) */}
        {activeTab === 'activity' && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="table-responsive"
          >
            <table className="admin-table">
              <thead>
                <tr>
                  <th onClick={() => requestSort('action')}>
                    Action {getSortIcon('action')}
                  </th>
                  <th onClick={() => requestSort('username')}>
                    User {getSortIcon('username')}
                  </th>
                  <th onClick={() => requestSort('timestamp')}>
                    Timestamp {getSortIcon('timestamp')}
                  </th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {sortedLogs.map(log => (
                  <tr key={log._id}>
                    <td style={{ fontWeight: 600 }}>{log.action}</td>
                    <td>{log.userId?.username || 'System'}</td>
                    <td>{new Date(log.timestamp).toLocaleString()}</td>
                    <td style={{ fontSize: '0.8rem', fontFamily: 'monospace', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {JSON.stringify(log.details)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState("home");
  const [examsData, setExamsData] = useState(null);
  const [theme, setTheme] = useState("light");
  const [userRole, setUserRole] = useState(null);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const isPostLogin = step === "examScheduler" || step === "adminDashboard";

  return (
    <div className="App">
      {isPostLogin && <StudyBackground />}
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <AnimatePresence mode="wait">
        {step === "home" && <Home key="home" setStep={setStep} />}
        {step === "signup" && <SignUp key="signup" setStep={setStep} />}
        {step === "signin" && <SignIn key="signin" setStep={setStep} setUserRole={setUserRole} setUserData={setUserData} />}
        {step === "examScheduler" && <ExamScheduler key="examScheduler" examsData={examsData} setStep={setStep} userData={userData} />}
        {step === "adminDashboard" && <AdminDashboard key="adminDashboard" setStep={setStep} />}
      </AnimatePresence>
    </div>
  );
}
