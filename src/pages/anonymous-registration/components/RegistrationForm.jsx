import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const RegistrationForm = ({ onRegistrationSuccess }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    displayName: '',
    institution: '',
    ageGroup: '',
    gender: '',
    yearOfStudy: '',
    preferredLanguage: 'english',
    agreedToTerms: false,
    agreedToPrivacy: false
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const institutions = [
    { value: 'iit-delhi', label: 'Indian Institute of Technology Delhi' },
    { value: 'iit-bombay', label: 'Indian Institute of Technology Bombay' },
    { value: 'iit-madras', label: 'Indian Institute of Technology Madras' },
    { value: 'iisc-bangalore', label: 'Indian Institute of Science Bangalore' },
    { value: 'du', label: 'University of Delhi' },
    { value: 'jnu', label: 'Jawaharlal Nehru University' },
    { value: 'bhu', label: 'Banaras Hindu University' },
    { value: 'jadavpur', label: 'Jadavpur University' },
    { value: 'anna-university', label: 'Anna University' },
    { value: 'mumbai-university', label: 'University of Mumbai' },
    { value: 'other', label: 'Other Institution' }
  ];

  const ageGroups = [
    { value: '18-20', label: '18-20 years' },
    { value: '21-23', label: '21-23 years' },
    { value: '24-26', label: '24-26 years' },
    { value: '27+', label: '27+ years' }
  ];

  const genderOptions = [
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
    { value: 'non-binary', label: 'Non-binary' },
    { value: 'prefer-not-to-say', label: 'Prefer not to say' }
  ];

  const yearOfStudyOptions = [
    { value: 'first-year', label: 'First Year' },
    { value: 'second-year', label: 'Second Year' },
    { value: 'third-year', label: 'Third Year' },
    { value: 'fourth-year', label: 'Fourth Year' },
    { value: 'postgraduate', label: 'Postgraduate' },
    { value: 'phd', label: 'PhD/Research Scholar' }
  ];

  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'हिंदी (Hindi)' },
    { value: 'tamil', label: 'தமிழ் (Tamil)' },
    { value: 'telugu', label: 'తెలుగు (Telugu)' },
    { value: 'bengali', label: 'বাংলা (Bengali)' },
    { value: 'marathi', label: 'मराठी (Marathi)' },
    { value: 'gujarati', label: 'ગુજરાતી (Gujarati)' },
    { value: 'kannada', label: 'ಕನ್ನಡ (Kannada)' },
    { value: 'malayalam', label: 'മലയാളം (Malayalam)' },
    { value: 'punjabi', label: 'ਪੰਜਾਬੀ (Punjabi)' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.displayName?.trim()) {
      newErrors.displayName = 'Display name is required';
    } else if (formData?.displayName?.trim()?.length < 2) {
      newErrors.displayName = 'Display name must be at least 2 characters';
    }

    if (!formData?.institution) {
      newErrors.institution = 'Please select your institution';
    }

    if (!formData?.ageGroup) {
      newErrors.ageGroup = 'Please select your age group';
    }

    if (!formData?.gender) {
      newErrors.gender = 'Please select your gender';
    }

    if (!formData?.yearOfStudy) {
      newErrors.yearOfStudy = 'Please select your year of study';
    }

    if (!formData?.agreedToTerms) {
      newErrors.agreedToTerms = 'You must agree to the terms of service';
    }

    if (!formData?.agreedToPrivacy) {
      newErrors.agreedToPrivacy = 'You must agree to the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const generateAnonymousId = () => {
    const timestamp = Date.now()?.toString(36);
    const randomStr = Math.random()?.toString(36)?.substr(2, 9);
    return `anon_${timestamp}_${randomStr}`;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate registration process
      await new Promise(resolve => setTimeout(resolve, 2000));

      const anonymousId = generateAnonymousId();
      const registrationData = {
        ...formData,
        anonymousId,
        registrationDate: new Date()?.toISOString(),
        lastActive: new Date()?.toISOString()
      };

      // Store in localStorage (in real app, this would be sent to backend)
      localStorage.setItem('mindfulCampusUser', JSON.stringify(registrationData));
      localStorage.setItem('currentLanguage', formData?.preferredLanguage);

      onRegistrationSuccess(registrationData);
      navigate('/student-dashboard');
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="conversation-card">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <Icon name="UserPlus" size={32} color="var(--color-primary)" />
          </div>
          <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
            Create Your Anonymous Account
          </h2>
          <p className="text-muted-foreground font-caption">
            Join thousands of students in a safe, confidential mental health community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Display Name */}
          <Input
            label="Preferred Display Name"
            type="text"
            placeholder="How would you like to be addressed?"
            description="This name will be visible to counselors and in forums (not your real name)"
            value={formData?.displayName}
            onChange={(e) => handleInputChange('displayName', e?.target?.value)}
            error={errors?.displayName}
            required
            maxLength={50}
          />

          {/* Institution */}
          <Select
            label="Educational Institution"
            placeholder="Select your institution"
            description="This helps us provide relevant campus resources"
            options={institutions}
            value={formData?.institution}
            onChange={(value) => handleInputChange('institution', value)}
            error={errors?.institution}
            required
            searchable
          />

          {/* Demographics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Age Group"
              placeholder="Select age range"
              options={ageGroups}
              value={formData?.ageGroup}
              onChange={(value) => handleInputChange('ageGroup', value)}
              error={errors?.ageGroup}
              required
            />

            <Select
              label="Gender"
              placeholder="Select gender"
              options={genderOptions}
              value={formData?.gender}
              onChange={(value) => handleInputChange('gender', value)}
              error={errors?.gender}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Year of Study"
              placeholder="Select your year"
              options={yearOfStudyOptions}
              value={formData?.yearOfStudy}
              onChange={(value) => handleInputChange('yearOfStudy', value)}
              error={errors?.yearOfStudy}
              required
            />

            <Select
              label="Preferred Language"
              placeholder="Select language"
              description="Choose your preferred language for the interface"
              options={languageOptions}
              value={formData?.preferredLanguage}
              onChange={(value) => handleInputChange('preferredLanguage', value)}
              required
            />
          </div>

          {/* Agreement Checkboxes */}
          <div className="space-y-4 p-4 bg-muted/30 rounded-soft">
            <Checkbox
              label="I agree to the Terms of Service"
              description="By checking this, you agree to our platform guidelines and usage terms"
              checked={formData?.agreedToTerms}
              onChange={(e) => handleInputChange('agreedToTerms', e?.target?.checked)}
              error={errors?.agreedToTerms}
              required
            />

            <Checkbox
              label="I agree to the Privacy Policy"
              description="I understand how my anonymous data will be used and protected"
              checked={formData?.agreedToPrivacy}
              onChange={(e) => handleInputChange('agreedToPrivacy', e?.target?.checked)}
              error={errors?.agreedToPrivacy}
              required
            />
          </div>

          {/* Submit Error */}
          {errors?.submit && (
            <div className="p-4 bg-error/10 border border-error/20 rounded-soft">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={16} color="var(--color-error)" />
                <span className="text-sm text-error font-medium">{errors?.submit}</span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isSubmitting}
            disabled={isSubmitting}
            iconName="Shield"
            iconPosition="left"
            className="mt-8"
          >
            {isSubmitting ? 'Creating Your Anonymous Account...' : 'Create Anonymous Account'}
          </Button>
        </form>

        {/* Additional Links */}
        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground font-caption mb-4">
            By creating an account, you'll receive a unique anonymous ID that protects your identity
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6">
            <button
              type="button"
              className="text-sm text-primary hover:text-primary/80 transition-colors"
              onClick={() => console.log('Privacy Policy')}
            >
              Read Privacy Policy
            </button>
            <button
              type="button"
              className="text-sm text-primary hover:text-primary/80 transition-colors"
              onClick={() => console.log('Terms of Service')}
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;