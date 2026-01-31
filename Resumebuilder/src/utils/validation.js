export const validation = {
  // Email validation
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Password validation
  isValidPassword(password) {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
  },

  // Phone validation
  isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
  },

  // URL validation
  isValidURL(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  // Required field validation
  isRequired(value) {
    return value !== null && value !== undefined && value.toString().trim() !== '';
  },

  // Min length validation
  minLength(value, min) {
    return value && value.length >= min;
  },

  // Max length validation
  maxLength(value, max) {
    return value && value.length <= max;
  },

  // Validate resume data
  validateResumeData(data) {
    const errors = {};

    // Personal Info
    if (!this.isRequired(data.personal_info?.full_name)) {
      errors.full_name = 'Full name is required';
    }

    if (!this.isRequired(data.personal_info?.email)) {
      errors.email = 'Email is required';
    } else if (!this.isValidEmail(data.personal_info.email)) {
      errors.email = 'Invalid email format';
    }

    if (data.personal_info?.phone && !this.isValidPhone(data.personal_info.phone)) {
      errors.phone = 'Invalid phone format';
    }

    if (data.personal_info?.linkedin && !this.isValidURL(data.personal_info.linkedin)) {
      errors.linkedin = 'Invalid LinkedIn URL';
    }

    if (data.personal_info?.portfolio && !this.isValidURL(data.personal_info.portfolio)) {
      errors.portfolio = 'Invalid portfolio URL';
    }

    // Title
    if (!this.isRequired(data.title)) {
      errors.title = 'Resume title is required';
    }

    // Summary
    if (data.summary && !this.minLength(data.summary, 50)) {
      errors.summary = 'Summary should be at least 50 characters';
    }

    if (data.summary && !this.maxLength(data.summary, 500)) {
      errors.summary = 'Summary should not exceed 500 characters';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  },

  // Get error message
  getErrorMessage(field, value, rules = {}) {
    if (rules.required && !this.isRequired(value)) {
      return `${field} is required`;
    }

    if (rules.email && !this.isValidEmail(value)) {
      return 'Invalid email format';
    }

    if (rules.password && !this.isValidPassword(value)) {
      return 'Password must be at least 8 characters with uppercase, lowercase, and number';
    }

    if (rules.phone && !this.isValidPhone(value)) {
      return 'Invalid phone number';
    }

    if (rules.url && !this.isValidURL(value)) {
      return 'Invalid URL format';
    }

    if (rules.minLength && !this.minLength(value, rules.minLength)) {
      return `Minimum ${rules.minLength} characters required`;
    }

    if (rules.maxLength && !this.maxLength(value, rules.maxLength)) {
      return `Maximum ${rules.maxLength} characters allowed`;
    }

    return '';
  }
};