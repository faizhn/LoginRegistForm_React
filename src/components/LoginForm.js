import React, { useState } from "react";
import styles from "../LoginForm.module.css";
import { FaGoogle, FaFacebook } from "react-icons/fa";

const LoginForm = ({ onToggleView }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState({ type: "", message: "" });
  
  const [loginAttempts, setLoginAttempts] = useState(0);
  const MAX_ATTEMPTS = 5;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (touched[name]) {
      const fieldError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const fieldError = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));
  };

  const validateField = (fieldName, value) => {
    switch (fieldName) {
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address";
        return "";
      case "password":
        if (!value.trim()) return "Password is required";
        return "";
      default:
        return "";
    }
  };

  const validateForm = () => {
    const newErrors = {};
    const { email, password } = formData;
    const emailError = validateField("email", email);
    const passwordError = validateField("password", password);
    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionFeedback({ type: "", message: "" });

    if (!validateForm()) {
      setTouched({ email: true, password: true });
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (formData.email === "user@example.com" && formData.password === "Password123") {
       setSubmissionFeedback({ type: "success", message: "Login successful!" });
        setLoginAttempts(0);
        setIsLoading(false); 
      } else {
        const newAttempts = loginAttempts + 1;
        setLoginAttempts(newAttempts);
        const attemptsLeft = MAX_ATTEMPTS - newAttempts;
        let errorMessage = `Invalid credentials. You have ${attemptsLeft} attempts left.`;
        if (attemptsLeft <= 0) {
          errorMessage = "Too many failed login attempts. Your account is temporarily locked.";
        }
        setSubmissionFeedback({ type: "error", message: errorMessage });
        setIsLoading(false);
      }
    }, 1000);
  };

  const isLocked = loginAttempts >= MAX_ATTEMPTS;

  return (
    <div className={styles.container}>
     <h1 className={styles.title}>Login</h1>
      <p className={styles.subtitle}>Welcome back! Please sign in.</p>
      
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.formGroup}>
          <label className={styles.label}>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className={`${styles.input} ${errors.email ? styles.error : ""}`}
            placeholder="your.email@example.com"
            disabled={isLoading || isLocked}
          />
          {errors.email && <span className={styles.errorText}>{errors.email}</span>}
        </div>
        
        <div className={styles.formGroup}>
          <label className={styles.label}>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            onBlur={handleBlur}
            className={`${styles.input} ${errors.password ? styles.error : ""}`}
            placeholder="Enter your password"
            disabled={isLoading || isLocked}
          />
          {errors.password && <span className={styles.errorText}>{errors.password}</span>}
        </div>
        
        <div className={styles.extraOptions}>
          <label className={styles.checkboxGroup}>
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleInputChange}
              className={styles.checkbox}
              disabled={isLoading || isLocked}
            />
            <span className={styles.checkboxLabel}>Remember me</span>
          </label>
          <a href="#" className={styles.toggleLink}>Forgot password?</a>
        </div>
        
        {submissionFeedback.message && (
            <div className={submissionFeedback.type === 'success' ? styles.successMessage : styles.submissionError}>
                {submissionFeedback.message}
            </div>
        )}
        
        <button 
          type="submit" 
          className={styles.submitButton} 
          disabled={isLoading || isLocked}
        >
          {isLoading ? 'Logging in...' : (isLocked ? 'Account Locked' : 'Login')}
        </button>

        <div className={styles.socialLogin}>
          <div className={styles.separator}>Or sign in with</div>
          <div className={styles.socialButtons}>
            <button type="button" className={`${styles.socialButton} ${styles.google}`}>
              <FaGoogle /> Google
            </button>
            <button type="button" className={`${styles.socialButton} ${styles.facebook}`}>
              <FaFacebook /> Facebook
            </button>
          </div>
        </div>

        <div className={styles.toggleText}>
          Don't have an account?{' '}
          <span className={styles.toggleLink} onClick={onToggleView}>
            Register here
          </span>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;