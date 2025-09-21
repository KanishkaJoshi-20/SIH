export const mockUser = {
  id: '1',
  name: 'Alex Kumar',
  email: 'alex@example.com',
  role: 'student',
  institution: 'Delhi Public School',
  grade: '10th',
  language: 'en',
  joinDate: '2024-01-15'
};

export const mockProgress = {
  userId: '1',
  totalPoints: 1250,
  streak: 7,
  level: 5,
  completedModules: ['flood-basics', 'flood-safety'],
  badges: [
    {
      id: 'first-steps',
      title: { en: 'First Steps', hi: 'पहले कदम' },
      description: { en: 'Completed your first lesson', hi: 'अपना पहला पाठ पूरा किया' },
      icon: '🌟',
      rarity: 'common',
      unlockedAt: '2024-01-16'
    },
    {
      id: 'flood-hero',
      title: { en: 'Flood Hero', hi: 'बाढ़ नायक' },
      description: { en: 'Mastered flood preparedness', hi: 'बाढ़ की तैयारी में महारत हासिल की' },
      icon: '🌊',
      rarity: 'rare',
      unlockedAt: '2024-01-20'
    }
  ],
  lastActive: '2024-01-22'
};

export const floodQuestions = [
  {
    id: 'q1',
    question: { 
      en: 'What should you do first when you hear a flood warning?', 
      hi: 'बाढ़ की चेतावनी सुनने पर सबसे पहले क्या करना चाहिए?' 
    },
    options: { 
      en: ['Ignore it', 'Move to higher ground', 'Go swimming', 'Call friends'],
      hi: ['इसे नज़रअंदाज करें', 'ऊंची जगह पर चले जाएं', 'तैराकी करने जाएं', 'दोस्तों को फोन करें']
    },
    correctAnswer: 1,
    explanation: { 
      en: 'Moving to higher ground is the safest immediate action during a flood warning.',
      hi: 'बाढ़ की चेतावनी के दौरान ऊंची जगह पर जाना सबसे सुरक्षित तत्काल कार्य है।'
    },
    points: 10
  },
  {
    id: 'q2',
    question: { 
      en: 'Which items should be in your emergency kit?', 
      hi: 'आपातकालीन किट में कौन सी वस्तुएं होनी चाहिए?' 
    },
    options: { 
      en: ['Water and food', 'First aid supplies', 'Flashlight and radio', 'All of the above'],
      hi: ['पानी और भोजन', 'प्राथमिक चिकित्सा आपूर्ति', 'टॉर्च और रेडियो', 'उपरोक्त सभी']
    },
    correctAnswer: 3,
    explanation: { 
      en: 'A complete emergency kit should include water, food, first aid supplies, flashlight, and radio.',
      hi: 'एक पूर्ण आपातकालीन किट में पानी, भोजन, प्राथमिक चिकित्सा आपूर्ति, टॉर्च और रेडियो होना चाहिए।'
    },
    points: 15
  },
  {
    id: 'q3',
    question: { 
      en: 'How deep is too deep to drive through flood water?', 
      hi: 'बाढ़ के पानी से कितनी गहराई में गाड़ी चलाना खतरनाक है?' 
    },
    options: { 
      en: ['6 inches', '1 foot', '2 feet', 'Any depth is dangerous'],
      hi: ['6 इंच', '1 फुट', '2 फुट', 'कोई भी गहराई खतरनाक है']
    },
    correctAnswer: 0,
    explanation: { 
      en: 'Just 6 inches of moving water can knock you down, and 12 inches can carry away a vehicle.',
      hi: 'केवल 6 इंच बहता पानी आपको गिरा सकता है, और 12 इंच आपके वाहन को बहा सकता है।'
    },
    points: 15
  }
];

export const floodSafetyQuestions = [
  {
    id: 'fsq1',
    question: { 
      en: 'What is the safest place during a flood?', 
      hi: 'बाढ़ के दौरान सबसे सुरक्षित स्थान कौन सा है?' 
    },
    options: { 
      en: ['Basement', 'Higher ground', 'River bank', 'Open water'],
      hi: ['बेसमेंट', 'ऊंची जगह', 'नदी किनारा', 'खुला पानी']
    },
    correctAnswer: 1,
    explanation: { 
      en: 'Higher ground is safest during floods to avoid water hazards.',
      hi: 'बाढ़ के दौरान ऊँची जगह सबसे सुरक्षित होती है।'
    },
    points: 10
  },
  {
    id: 'fsq2',
    question: { 
      en: 'Should you touch electrical equipment during a flood?', 
      hi: 'बाढ़ के दौरान क्या आपको इलेक्ट्रिकल उपकरण को छूना चाहिए?' 
    },
    options: { 
      en: ['Yes', 'No', 'Only if dry', 'Only if outside'],
      hi: ['हाँ', 'नहीं', 'सिर्फ अगर सूखा हो', 'सिर्फ बाहर होने पर']
    },
    correctAnswer: 1,
    explanation: { 
      en: 'Electrical equipment can be extremely dangerous during floods due to risk of electrocution.',
      hi: 'बाढ़ के दौरान इलेक्ट्रिकल उपकरण बहुत खतरनाक हो सकते हैं।'
    },
    points: 10
  }
];
export const earthquakeQuestions = [
  {
    id: 'eq1',
    question: { 
      en: 'What should you do during an earthquake?',
      hi: 'भूकंप के दौरान आपको क्या करना चाहिए?'
    },
    options: {
      en: ['Run outside', 'Drop, Cover, and Hold On', 'Stand in a doorway', 'Lie flat on the ground'],
      hi: ['बाहर भागें', 'झुकें, ढकें, और पकड़ें', 'दरवाज़े में खड़े हों', 'ज़मीन पर लेट जाएं']
    },
    correctAnswer: 1,
    explanation: {
      en: 'The safest action during an earthquake is to Drop, Cover, and Hold On.',
      hi: 'भूकंप के दौरान सबसे सुरक्षित कार्य है झुकना, ढकना, और पकड़ना।'
    },
    points: 10
  },
]

      export const mockModules = [
  {
    id: 'flood-basics',
    title: { en: 'Flood Basics', hi: 'बाढ़ की बुनियादी बातें' },
    description: { en: 'Learn the fundamentals of flood preparedness', hi: 'बाढ़ की तैयारी की बुनियादी बातें सीखें' },
    icon: '🌊',
    difficulty: 'beginner',
    estimatedTime: 15,
    prerequisiteModules: [],
    isLocked: false,
    category: 'flood',
    lessons: [
      {
        id: 'lesson-1',
        moduleId: 'flood-basics',
        title: { en: 'Understanding Floods', hi: 'बाढ़ को समझना' },
        content: { 
          en: 'Floods are one of the most common natural disasters. They can occur suddenly and cause significant damage to property and threaten lives. Understanding flood types, causes, and early warning signs is crucial for effective preparedness.',
          hi: 'बाढ़ सबसे आम प्राकृतिक आपदाओं में से एक है। वे अचानक हो सकती हैं और संपत्ति को महत्वपूर्ण नुकसान पहुंचा सकती हैं तथा जीवन को खतरे में डाल सकती हैं। प्रभावी तैयारी के लिए बाढ़ के प्रकार, कारण और प्रारंभिक चेतावनी संकेतों को समझना महत्वपूर्ण है।'
        },
        type: 'content',
        points: 50,
        isCompleted: true
      },
      {
        id: 'lesson-2',
        moduleId: 'flood-basics',
        title: { en: 'Flood Story Comic', hi: 'बाढ़ की कहानी कॉमिक' },
        content: { 
          en: '/comics/flood-safety-1.png', 
          hi: '/assets/comics/flood-story.png' 
        },
        type: 'comic',
        points: 30,
        isCompleted: false
      },
      {
        id: 'lesson-3',
        moduleId: 'flood-basics',
        title: { en: 'Flood Safety Video', hi: 'बाढ़ सुरक्षा वीडियो' },
        content: { 
          en: '/videos/flood-basics.mp4', 
          hi: '/videos/flood-safety-02.mp4' 
        },
        type: 'video',
        points: 40,
        isCompleted: false
      },
      {
        id: 'lesson-4',
        moduleId: 'flood-basics',
        title: { en: 'Important Safety Notes', hi: 'महत्वपूर्ण सुरक्षा नोट्स' },
        content: { 
          en: '• Move to higher ground\n• Avoid floodwaters\n• Keep an emergency kit\n• Stay tuned to local alerts',
          hi: '• ऊँचे स्थान पर जाएं\n• बाढ़ के पानी से बचें\n• आपातकालीन किट तैयार रखें\n• स्थानीय अलर्ट पर ध्यान दें'
        },
        type: 'notes',
        points: 20,
        isCompleted: false
      },
      {
        id: 'lesson-5',
        moduleId: 'flood-basics',
        title: { en: 'Flood Safety Quiz', hi: 'बाढ़ सुरक्षा प्रश्नोत्तरी' },
        content: { en: '', hi: '' },
        type: 'quiz',
        points: 100,
        questions: floodQuestions,
        isCompleted: false
      }
    ]
  },
  {
    id: 'flood-safety',
    title: { en: 'Flood Safety', hi: 'बाढ़ सुरक्षा' },
    description: { en: 'Advanced flood safety and response techniques', hi: 'उन्नत बाढ़ सुरक्षा और प्रतिक्रिया तकनीकें' },
    icon: '🛡️',
    difficulty: 'intermediate',
    estimatedTime: 25,
    prerequisiteModules: ['flood-basics'],
    isLocked: false,
    category: 'flood',
    lessons:[
  {
    id: 'lesson-1',
    moduleId: 'flood-safety',
    title: { en: 'Staying Safe During Floods', hi: 'बाढ़ के दौरान सुरक्षित रहना' },
    content: {
      en: 'During floods, avoid walking or driving through floodwaters. Move to higher ground and follow official instructions. Safety should always come first.',
      hi: 'बाढ़ के दौरान, बाढ़ के पानी में चलने या वाहन चलाने से बचें। ऊँचे स्थान पर जाएं और आधिकारिक निर्देशों का पालन करें। सुरक्षा हमेशा सबसे पहले होनी चाहिए।'
    },
    type: 'content',
    points: 50,
    isCompleted: false
  },
  {
    id: 'lesson-2',
    moduleId: 'flood-safety',
    title: { en: 'Flood Safety Comic', hi: 'बाढ़ सुरक्षा कॉमिक' },
    content: { 
      en: '/comics/flood-safety-1.png',
      hi: '/comics/flood-safety-2-hi.png'
    },
    type: 'comic',
    points: 30,
    isCompleted: false
  },
  {
    id: 'lesson-3',
    moduleId: 'flood-safety',
    title: { en: 'Flood Safety Video', hi: 'बाढ़ सुरक्षा वीडियो' },
    content: { 
      en: '/videos/flood-safety.mp4',
      hi: '/videos/flood-safety-02.mp4'
    },
    type: 'video',
    points: 40,
    isCompleted: false
  },
  {
    id: 'lesson-4',
    moduleId: 'flood-safety',
    title: { en: 'Emergency Kit Checklist', hi: 'आपातकालीन किट की सूची' },
    content: { 
      en: '• Drinking water & food\n• Flashlight & batteries\n• First aid kit\n• Important documents',
      hi: '• पीने का पानी और भोजन\n• टॉर्च और बैटरी\n• प्राथमिक उपचार किट\n• महत्वपूर्ण दस्तावेज़'
    },
    type: 'notes',
    points: 20,
    isCompleted: false
  },
  {
    id: 'lesson-5',
    moduleId: 'flood-safety',
    title: { en: 'Flood Safety Quiz', hi: 'बाढ़ सुरक्षा प्रश्नोत्तरी' },
    content: { en: '', hi: '' },
    type: 'quiz',
    points: 100,
    questions: floodSafetyQuestions,
    isCompleted: false
  }
]
  },
  {
    id: 'earthquake-basics',
    title: { en: 'Earthquake Preparedness', hi: 'भूकंप की तैयारी' },
    description: { en: 'Essential earthquake safety knowledge', hi: 'आवश्यक भूकंप सुरक्षा ज्ञान' },
    icon: '🏗️',
    difficulty: 'beginner',
    estimatedTime: 20,
    prerequisiteModules: [],
    isLocked: false,
    category: 'earthquake',
    lessons:[
  {
    id: 'lesson-1',
    moduleId: 'earthquake-basics',
    title: { en: 'Understanding Earthquakes', hi: 'भूकंप को समझना' },
    content: {
      en: 'Earthquakes are caused by sudden movements of the earth’s tectonic plates. They can damage buildings, roads, and threaten lives. Knowing what causes earthquakes helps in preparedness.',
      hi: 'भूकंप पृथ्वी की टेक्टोनिक प्लेटों की अचानक हलचल के कारण आते हैं। ये इमारतों, सड़कों को नुकसान पहुंचा सकते हैं और जीवन को खतरे में डाल सकते हैं। भूकंप के कारणों को समझना तैयारी में मदद करता है।'
    },
    type: 'content',
    points: 50,
    isCompleted: false
  },
  {
    id: 'lesson-2',
    moduleId: 'earthquake-basics',
    title: { en: 'Earthquake Story Comic', hi: 'भूकंप की कहानी कॉमिक' },
    content: { 
      en: '/comics/earthquake-basics.png',
      hi: '/comics/earthquake-basics-hi.png'
    },
    type: 'comic',
    points: 30,
    isCompleted: false
  },
  {
    id: 'lesson-3',
    moduleId: 'earthquake-basics',
    title: { en: 'Earthquake Safety Video', hi: 'भूकंप सुरक्षा वीडियो' },
    content: { 
      en: '/videos/earthquake-safety.mp4',
      hi: '/videos/earthquake-safety-hi.mp4'
    },
    type: 'video',
    points: 40,
    isCompleted: false
  },
  {
    id: 'lesson-4',
    moduleId: 'earthquake-basics',
    title: { en: 'Safety Notes', hi: 'सुरक्षा नोट्स' },
    content: { 
      en: '• Drop, Cover, and Hold On\n• Stay indoors until shaking stops\n• Move away from windows\n• Keep emergency supplies',
      hi: '• झुको, ढको और पकड़े रहो\n• जब तक झटके रुक न जाएं, अंदर ही रहें\n• खिड़कियों से दूर रहें\n• आपातकालीन सामग्री रखें'
    },
    type: 'notes',
    points: 20,
    isCompleted: false
  },
  {
    id: 'lesson-5',
    moduleId: 'earthquake-basics',
    title: { en: 'Earthquake Safety Quiz', hi: 'भूकंप सुरक्षा प्रश्नोत्तरी' },
    content: { en: '', hi: '' },
    type: 'quiz',
    points: 100,
    questions: earthquakeQuestions,
    isCompleted: false
  }
]

  },
  {
    id: 'fire-safety',
    title: { en: 'Fire Safety', hi: 'अग्नि सुरक्षा' },
    description: { en: 'Fire prevention and response strategies', hi: 'अग्नि रोकथाम और प्रतिक्रिया रणनीतियां' },
    icon: '🔥',
    difficulty: 'beginner',
    estimatedTime: 18,
    prerequisiteModules: [],
    isLocked: true,
    category: 'fire',
    lessons: []
  }
];

export const mockLeaderboard = [
  { userId: '1', name: 'Alex Kumar', institution: 'Delhi Public School', points: 1250, streak: 7, rank: 1 },
  { userId: '2', name: 'Priya Sharma', institution: 'Delhi Public School', points: 1180, streak: 5, rank: 2 },
  { userId: '3', name: 'Rahul Singh', institution: 'Delhi Public School', points: 1050, streak: 12, rank: 3 },
  { userId: '4', name: 'Sneha Patel', institution: 'Delhi Public School', points: 890, streak: 3, rank: 4 },
  { userId: '5', name: 'Arjun Mehta', institution: 'Delhi Public School', points: 820, streak: 8, rank: 5 },
  { userId: '6', name: 'Kavya Reddy', institution: 'Delhi Public School', points: 780, streak: 4, rank: 6 },
  { userId: '7', name: 'Rohit Gupta', institution: 'Delhi Public School', points: 720, streak: 9, rank: 7 },
  { userId: '8', name: 'Anita Das', institution: 'Delhi Public School', points: 680, streak: 2, rank: 8 }
];