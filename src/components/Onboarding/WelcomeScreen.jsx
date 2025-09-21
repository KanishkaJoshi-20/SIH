import React from 'react';
import { motion } from 'framer-motion';
import { Shield, ArrowRight, Sparkles, Globe, BadgeCheck, BookOpen } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

export default function WelcomeScreen() {
  const { state, dispatch } = useApp();
  const { language } = state;

  const text = {
    en: {
      welcome: 'Welcome to',
      title: 'Aapada Mitra',
      subtitle: 'Your Disaster Preparedness Companion',
      description: 'Master disaster readiness with bite-sized lessons, scenario-based challenges, and a vibrant community. Empower yourself and others.',
      features: [
        { icon: <BookOpen className="h-5 w-5 md:h-6 md:w-6 text-indigo-500" />, label: 'Bite-sized Lessons' },
        { icon: <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-pink-500" />, label: 'Scenario Challenges' },
        { icon: <BadgeCheck className="h-5 w-5 md:h-6 md:w-6 text-green-500" />, label: 'Earn Badges' },
        { icon: <Globe className="h-5 w-5 md:h-6 md:w-6 text-blue-500" />, label: 'Community Support' },
        { icon: <Shield className="h-5 w-5 md:h-6 md:w-6 text-yellow-500" />, label: 'Personalized Dashboard' }
      ],
      getStarted: 'Start Your Journey',
      learnMore: 'Discover More'
    },
    hi: {
      welcome: 'आपका स्वागत है',
      title: 'आपदा मित्र में',
      subtitle: 'आपका आपदा तैयारी साथी',
      description: 'संक्षिप्त पाठ, परिदृश्य चुनौतियाँ और एक जीवंत समुदाय के साथ आपदा तैयारी में महारत हासिल करें। खुद को और दूसरों को सशक्त बनाएं।',
      features: [
        { icon: <BookOpen className="h-5 w-5 md:h-6 md:w-6 text-indigo-500" />, label: 'संक्षिप्त पाठ' },
        { icon: <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-pink-500" />, label: 'परिदृश्य चुनौतियाँ' },
        { icon: <BadgeCheck className="h-5 w-5 md:h-6 md:w-6 text-green-500" />, label: 'बैज अर्जित करें' },
        { icon: <Globe className="h-5 w-5 md:h-6 md:w-6 text-blue-500" />, label: 'समुदाय समर्थन' },
        { icon: <Shield className="h-5 w-5 md:h-6 md:w-6 text-yellow-500" />, label: 'व्यक्तिगत डैशबोर्ड' }
      ],
      getStarted: 'अपनी यात्रा शुरू करें',
      learnMore: 'और जानें'
    }
  };

  const handleGetStarted = () => {
    dispatch({ type: 'SET_VIEW', payload: 'user-registration' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-indigo-100 via-white to-pink-100 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Top Decorative Wave */}
      <svg className="absolute top-0 left-0 w-full h-40 z-0" viewBox="0 0 1440 320">
        <path fill="#a5b4fc" fillOpacity="0.3" d="M0,160L60,154.7C120,149,240,139,360,154.7C480,171,600,213,720,218.7C840,224,960,192,1080,176C1200,160,1320,160,1380,160L1440,160L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path>
      </svg>

      {/* Card Container */}
      <motion.div
        className="relative z-10 bg-white/90 rounded-3xl shadow-2xl max-w-3xl w-full px-8 py-12 flex flex-col md:flex-row gap-10 items-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Left: Illustration & Title */}
        <div className="flex-1 flex flex-col items-center md:items-start">
          <motion.div
            className="bg-gradient-to-br from-indigo-400 to-pink-400 rounded-full p-4 mb-6 shadow-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          >
            <Shield className="h-14 w-14 text-white" />
          </motion.div>
          <motion.h1
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 text-center md:text-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-indigo-500">{text[language].welcome}</span>
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
              {text[language].title}
            </span>
          </motion.h1>
          <motion.p
            className="text-lg text-gray-700 mb-3 font-medium text-center md:text-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            {text[language].subtitle}
          </motion.p>
          <motion.p
            className="text-base text-gray-600 mb-6 text-center md:text-left"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            {text[language].description}
          </motion.p>
          <motion.button
            onClick={handleGetStarted}
            className="mt-2 inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-semibold px-8 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-base tracking-wide"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>{text[language].getStarted}</span>
            <ArrowRight className="h-5 w-5" />
          </motion.button>
          <a
            href="#learn-more"
            className="mt-3 inline-block text-indigo-600 hover:underline font-medium transition"
          >
            {text[language].learnMore}
          </a>
        </div>

        {/* Right: Features List */}
        <motion.div
          className="flex-1 flex flex-col gap-4"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-pink-400" />
            Features
          </h3>
          <ul className="space-y-3">
            {text[language].features.map((feature, idx) => (
              <motion.li
                key={idx}
                className="flex items-center gap-3 bg-indigo-50/60 rounded-lg px-4 py-3 shadow-sm hover:bg-pink-50/80 transition"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + idx * 0.1 }}
              >
                {feature.icon}
                <span className="text-gray-700 font-medium">{feature.label}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </motion.div>

      {/* Bottom Decorative Wave */}
      <svg className="absolute bottom-0 left-0 w-full h-32 z-0" viewBox="0 0 1440 320">
        <path fill="#f472b6" fillOpacity="0.15" d="M0,288L60,272C120,256,240,224,360,197.3C480,171,600,149,720,154.7C840,160,960,192,1080,197.3C1200,203,1320,181,1380,170.7L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
      </svg>
    </div>
  );
}
