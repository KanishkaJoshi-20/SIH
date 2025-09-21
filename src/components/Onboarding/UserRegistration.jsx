import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, School, GraduationCap, ArrowRight, ArrowLeft, MapPin, Landmark } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function UserRegistration() {
  const { state, dispatch } = useApp();
  const { language } = state;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'student',
    institution: '',
    grade: '',
    city: '',
    state: '',
    address: '',
    phone: ''
  });

  const [errors, setErrors] = useState({});

  const text = {
    en: {
      title: 'Create Your Profile',
      subtitle: 'Tell us about yourself to personalize your learning experience',
      name: 'Full Name',
      email: 'Email Address',
      role: 'Your Role',
      institution: 'Institution/School',
      grade: 'Grade/Class',
      student: 'Student',
      teacher: 'Teacher',
      public: 'General Public',
      continue: 'Continue',
      back: 'Back',
      optional: 'Optional',
      nameRequired: 'Name is required',
      emailRequired: 'Email is required',
      emailInvalid: 'Please enter a valid email',
      institutionRequired: 'Institution is required for students and teachers',
      city: 'City',
      state: 'State',
      address: 'Address',
      phone: 'Phone Number',
      cityRequired: 'City is required',
      stateRequired: 'State is required'
    },
    hi: {
      title: 'अपना प्रोफ़ाइल बनाएं',
      subtitle: 'अपने सीखने के अनुभव को व्यक्तिगत बनाने के लिए अपने बारे में बताएं',
      name: 'पूरा नाम',
      email: 'ईमेल पता',
      role: 'आपकी भूमिका',
      institution: 'संस्थान/स्कूल',
      grade: 'कक्षा',
      student: 'छात्र',
      teacher: 'शिक्षक',
      public: 'आम जनता',
      continue: 'जारी रखें',
      back: 'वापस',
      optional: 'वैकल्पिक',
      nameRequired: 'नाम आवश्यक है',
      emailRequired: 'ईमेल आवश्यक है',
      emailInvalid: 'कृपया एक वैध ईमेल दर्ज करें',
      institutionRequired: 'छात्रों और शिक्षकों के लिए संस्थान आवश्यक है',
      city: 'शहर',
      state: 'राज्य',
      address: 'पता',
      phone: 'फ़ोन नंबर',
      cityRequired: 'शहर आवश्यक है',
      stateRequired: 'राज्य आवश्यक है'
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = text[language].nameRequired;
    }

    if (!formData.email.trim()) {
      newErrors.email = text[language].emailRequired;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = text[language].emailInvalid;
    }

    if ((formData.role === 'student' || formData.role === 'teacher') && !formData.institution.trim()) {
      newErrors.institution = text[language].institutionRequired;
    }

    if (!formData.city.trim()) {
      newErrors.city = text[language].cityRequired;
    }

    if (!formData.state.trim()) {
      newErrors.state = text[language].stateRequired;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const user = {
        id: Date.now().toString(),
        ...formData,
        language,
        joinDate: new Date().toISOString().split('T')[0]
      };
      dispatch({ type: 'SET_USER', payload: user });
      dispatch({ type: 'SET_VIEW', payload: 'module-selection' });
    }
  };

  const handleBack = () => {
    dispatch({ type: 'SET_VIEW', payload: 'onboarding' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <motion.div
        className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{text[language].title}</h2>
          <p className="text-gray-600">{text[language].subtitle}</p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {text[language].name}
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                  errors.name ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={text[language].name}
              />
            </div>
            {errors.name && (
              <motion.p 
                className="text-red-500 text-sm mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {errors.name}
              </motion.p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {text[language].email}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                  errors.email ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={text[language].email}
              />
            </div>
            {errors.email && (
              <motion.p 
                className="text-red-500 text-sm mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {errors.email}
              </motion.p>
            )}
          </div>

          {/* Role */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {text[language].role}
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: 'student', label: text[language].student, icon: GraduationCap },
                { value: 'teacher', label: text[language].teacher, icon: User },
                { value: 'public', label: text[language].public, icon: User }
              ].map(({ value, label, icon: Icon }) => (
                <motion.button
                  key={value}
                  type="button"
                  onClick={() => handleInputChange('role', value)}
                  className={`p-3 border rounded-lg text-center transition-all ${
                    formData.role === value
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : 'border-gray-300 hover:border-emerald-300'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon className="h-5 w-5 mx-auto mb-1" />
                  <div className="text-sm font-medium">{label}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Institution */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {text[language].institution}
              {formData.role === 'public' && (
                <span className="text-gray-500 text-xs ml-1">({text[language].optional})</span>
              )}
            </label>
            <div className="relative">
              <School className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={formData.institution}
                onChange={(e) => handleInputChange('institution', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                  errors.institution ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={text[language].institution}
              />
            </div>
            {errors.institution && (
              <motion.p 
                className="text-red-500 text-sm mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {errors.institution}
              </motion.p>
            )}
          </div>

          {/* Grade (only for students) */}
          {formData.role === 'student' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
            >
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {text[language].grade}
              </label>
              <select
                value={formData.grade}
                onChange={(e) => handleInputChange('grade', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              >
                <option value="">Select Grade</option>
                {[6, 7, 8, 9, 10, 11, 12].map(grade => (
                  <option key={grade} value={`${grade}th`}>{grade}th Grade</option>
                ))}
                <option value="undergraduate">Undergraduate</option>
                <option value="graduate">Graduate</option>
              </select>
            </motion.div>
          )}

          {/* City */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {text[language].city}
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                  errors.city ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={text[language].city}
              />
            </div>
            {errors.city && (
              <motion.p 
                className="text-red-500 text-sm mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {errors.city}
              </motion.p>
            )}
          </div>

          {/* State */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {text[language].state}
            </label>
            <div className="relative">
              <Landmark className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                value={formData.state}
                onChange={(e) => handleInputChange('state', e.target.value)}
                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                  errors.state ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder={text[language].state}
              />
            </div>
            {errors.state && (
              <motion.p 
                className="text-red-500 text-sm mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {errors.state}
              </motion.p>
            )}
          </div>

          {/* Address */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {text[language].address} <span className="text-gray-500 text-xs ml-1">({text[language].optional})</span>
            </label>
            <textarea
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              placeholder={text[language].address}
              rows={2}
            />
          </div>

          {/* Phone */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {text[language].phone} <span className="text-gray-500 text-xs ml-1">({text[language].optional})</span>
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
              placeholder={text[language].phone}
            />
          </div>

          <div className="md:col-span-2 text-center mt-2">
            <span className="text-gray-600 text-sm">
              {language === 'en' ? "Already registered?" : "पहले से पंजीकृत?"}
              <button
                type="button"
                className="ml-2 text-emerald-600 hover:underline font-medium"
                onClick={() => dispatch({ type: 'SET_VIEW', payload: 'login' })}
              >
                {language === 'en' ? "Login here" : "यहाँ लॉगिन करें"}
              </button>
            </span>
          </div>

          {/* Buttons */}
          <div className="md:col-span-2 flex space-x-4 pt-6">
            <motion.button
              type="button"
              onClick={handleBack}
              className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{text[language].back}</span>
            </motion.button>

            <motion.button
              type="submit"
              className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-emerald-500 to-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{text[language].continue}</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.form>
      </motion.div>
    </div>
  );
}