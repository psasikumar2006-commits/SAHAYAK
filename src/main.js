import { createClient } from '@supabase/supabase-js';
import './styles.css';
import { createWorker } from 'tesseract.js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = (SUPABASE_URL && SUPABASE_ANON_KEY)
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const translations = {
  en: {
    home: 'Home', services: 'Services', profile: 'My Profile', accessibility: 'Accessibility',
    help: 'Help', logout: 'Logout', welcome: 'How can I help you today?',
    subtitle: 'Complete digital services with voice, simple language and step-by-step guidance.',
    speak: 'Speak to Sahayak', typeRequest: 'Type your request', start: 'Start',
    scholarship: 'Scholarship Application', income: 'Income Certificate',
    scholarshipDesc: 'Get guided help with a scholarship application.',
    incomeDesc: 'Get guided help with an income certificate application.',
    next: 'Next', back: 'Back', confirm: 'Confirm', tryAgain: 'Try again',
    review: 'Review your information', edit: 'Edit', finish: 'Confirm & prepare',
    completed: 'Your application information has been successfully prepared.',
    demo: 'This is a demonstration. It has not been submitted to a government department.',
    listen: 'Listen', stop: 'Stop', explain: 'What does this mean?',
    simple: 'Simple language', large: 'Large text', contrast: 'High contrast',
    voice: 'Voice', speed: 'Speech speed', save: 'Save preferences',
    login: 'Login', signup: 'Create account', email: 'Email', password: 'Password',
    name: 'Name', forgot: 'Forgot password?', create: 'Create account',
    haveAccount: 'Already have an account?', noAccount: "Don't have an account?",
    logoutConfirm: 'Are you sure you want to log out?',
    micDenied: 'Voice input is unavailable. You can type your answer instead.',
    listening: 'Listening…', processing: 'Processing…', welcomeBack: 'Welcome back',
    requestPlaceholder: 'For example: I want to apply for a scholarship',
    account: 'Account', language: 'Language', simpleMode: 'Simple mode',
    needHelp: 'Need human help?', helpText: 'Use a nearby assistance center as a backup if you cannot complete a task.',
    comingSoon: 'Coming soon', banking: 'Demo Banking Helper',
    bankingText: 'This demo uses fake data only. No real bank credentials are required.',
    balance: 'Current balance', recent: 'Recent transactions',
    empty: 'Nothing here yet.', required: 'Please answer this question.',
    invalidEmail: 'Please enter a valid email address.',
    passwordShort: 'Password must be at least 6 characters.',
    saved: 'Preferences saved.', noConfig: 'Supabase is not configured yet.',
    invalidName: 'Please enter a valid name using letters, spaces, hyphens or apostrophes.',
invalidPhone: 'Please enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.',
invalidIncome: 'Please enter your income using numbers only.',
invalidBank: 'Please enter a valid demo bank account number with 9 to 18 digits.',
invalidDob: 'Please enter a valid date that is not in the future.',
invalidAddress: 'Please enter a valid address.',
invalidAnswer: 'Please enter a valid answer.',
  },
  hi: {
    home: 'होम', services: 'सेवाएँ', profile: 'मेरी प्रोफ़ाइल', accessibility: 'सुलभता',
    help: 'मदद', logout: 'लॉग आउट', welcome: 'आज मैं आपकी कैसे मदद कर सकता हूँ?',
    subtitle: 'आवाज़, आसान भाषा और चरण-दर-चरण मदद से डिजिटल सेवाएँ पूरी करें।',
    speak: 'सहायक से बोलें', typeRequest: 'अपनी जरूरत लिखें', start: 'शुरू करें',
    scholarship: 'छात्रवृत्ति आवेदन', income: 'आय प्रमाण पत्र',
    scholarshipDesc: 'छात्रवृत्ति आवेदन के लिए चरण-दर-चरण मदद।',
    incomeDesc: 'आय प्रमाण पत्र आवेदन के लिए चरण-दर-चरण मदद।',
    next: 'आगे', back: 'पीछे', confirm: 'पुष्टि करें', tryAgain: 'फिर कोशिश करें',
    review: 'अपनी जानकारी जाँचें', edit: 'बदलें', finish: 'पुष्टि करें और तैयार करें',
    completed: 'आपकी आवेदन जानकारी सफलतापूर्वक तैयार हो गई है।',
    demo: 'यह एक डेमो है। इसे किसी सरकारी विभाग में जमा नहीं किया गया है।',
    listen: 'सुनें', stop: 'रोकें', explain: 'इसका मतलब क्या है?',
    simple: 'आसान भाषा', large: 'बड़ा टेक्स्ट', contrast: 'हाई कॉन्ट्रास्ट',
    voice: 'आवाज़', speed: 'बोलने की गति', save: 'सेटिंग सेव करें',
    login: 'लॉग इन', signup: 'खाता बनाएँ', email: 'ईमेल', password: 'पासवर्ड',
    name: 'नाम', forgot: 'पासवर्ड भूल गए?', create: 'खाता बनाएँ',
    haveAccount: 'पहले से खाता है?', noAccount: 'खाता नहीं है?',
    logoutConfirm: 'क्या आप लॉग आउट करना चाहते हैं?',
    micDenied: 'आवाज़ उपलब्ध नहीं है। आप अपना उत्तर लिख सकते हैं।',
    listening: 'सुन रहा है…', processing: 'समझ रहा है…', welcomeBack: 'वापसी पर स्वागत है',
    requestPlaceholder: 'उदाहरण: मुझे छात्रवृत्ति के लिए आवेदन करना है',
    account: 'खाता', language: 'भाषा', simpleMode: 'आसान मोड',
    needHelp: 'मानवीय मदद चाहिए?', helpText: 'अगर आप काम पूरा नहीं कर पा रहे हैं तो सहायता केंद्र का उपयोग करें।',
    comingSoon: 'जल्द आ रहा है', banking: 'डेमो बैंकिंग सहायक',
    bankingText: 'यह केवल नकली डेटा का डेमो है। असली बैंक जानकारी की जरूरत नहीं है।',
    balance: 'मौजूदा बैलेंस', recent: 'हाल के लेनदेन',
    empty: 'अभी कुछ नहीं है।', required: 'कृपया इस सवाल का जवाब दें।',
    invalidEmail: 'कृपया सही ईमेल डालें।', passwordShort: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
    saved: 'सेटिंग सेव हो गई।', noConfig: 'Supabase अभी कॉन्फ़िगर नहीं है।',
    invalidName: 'कृपया अक्षरों, खाली जगह, हाइफ़न या एपोस्ट्रॉफी का उपयोग करके सही नाम लिखें।',
invalidPhone: 'कृपया 6, 7, 8 या 9 से शुरू होने वाला 10 अंकों का सही मोबाइल नंबर डालें।',
invalidIncome: 'कृपया अपनी आय केवल अंकों में डालें।',
invalidBank: 'कृपया डेमो बैंक खाते का 9 से 18 अंकों का नंबर डालें।',
invalidDob: 'कृपया ऐसी सही जन्म तारीख डालें जो भविष्य की न हो।',
invalidAddress: 'कृपया सही पता डालें।',
invalidAnswer: 'कृपया सही उत्तर डालें।',
  },
  kn: {
    home: 'ಮುಖಪುಟ', services: 'ಸೇವೆಗಳು', profile: 'ನನ್ನ ಪ್ರೊಫೈಲ್', accessibility: 'ಪ್ರವೇಶಸಾಧ್ಯತೆ',
    help: 'ಸಹಾಯ', logout: 'ಲಾಗ್ ಔಟ್', welcome: 'ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?',
    subtitle: 'ಧ್ವನಿ, ಸರಳ ಭಾಷೆ ಮತ್ತು ಹಂತ ಹಂತದ ಮಾರ್ಗದರ್ಶನದಿಂದ ಡಿಜಿಟಲ್ ಸೇವೆಗಳನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
    speak: 'ಸಹಾಯಕರೊಂದಿಗೆ ಮಾತನಾಡಿ', typeRequest: 'ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ಬರೆಯಿರಿ', start: 'ಪ್ರಾರಂಭಿಸಿ',
    scholarship: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ', income: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
    scholarshipDesc: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗೆ ಹಂತ ಹಂತದ ಸಹಾಯ.',
    incomeDesc: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಅರ್ಜಿಗೆ ಹಂತ ಹಂತದ ಸಹಾಯ.',
    next: 'ಮುಂದೆ', back: 'ಹಿಂದೆ', confirm: 'ದೃಢೀಕರಿಸಿ', tryAgain: 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
    review: 'ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ', edit: 'ಬದಲಿಸಿ', finish: 'ದೃಢೀಕರಿಸಿ ಮತ್ತು ಸಿದ್ಧಪಡಿಸಿ',
    completed: 'ನಿಮ್ಮ ಅರ್ಜಿ ಮಾಹಿತಿಯನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ.',
    demo: 'ಇದು ಡೆಮೊ. ಇದನ್ನು ಯಾವುದೇ ಸರ್ಕಾರಿ ಇಲಾಖೆಗೆ ಸಲ್ಲಿಸಲಾಗಿಲ್ಲ.',
    listen: 'ಆಲಿಸಿ', stop: 'ನಿಲ್ಲಿಸಿ', explain: 'ಇದರ ಅರ್ಥವೇನು?',
    simple: 'ಸರಳ ಭಾಷೆ', large: 'ದೊಡ್ಡ ಪಠ್ಯ', contrast: 'ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್',
    voice: 'ಧ್ವನಿ', speed: 'ಮಾತಿನ ವೇಗ', save: 'ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಿ',
    login: 'ಲಾಗಿನ್', signup: 'ಖಾತೆ ತೆರೆಯಿರಿ', email: 'ಇಮೇಲ್', password: 'ಪಾಸ್‌ವರ್ಡ್',
    name: 'ಹೆಸರು', forgot: 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?', create: 'ಖಾತೆ ತೆರೆಯಿರಿ',
    haveAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?', noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?',
    logoutConfirm: 'ಲಾಗ್ ಔಟ್ ಮಾಡಬೇಕೇ?',
    micDenied: 'ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಬರೆಯಬಹುದು.',
    listening: 'ಆಲಿಸಲಾಗುತ್ತಿದೆ…', processing: 'ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲಾಗುತ್ತಿದೆ…', welcomeBack: 'ಮತ್ತೆ ಸ್ವಾಗತ',
    requestPlaceholder: 'ಉದಾಹರಣೆ: ನಾನು ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು',
    account: 'ಖಾತೆ', language: 'ಭಾಷೆ', simpleMode: 'ಸರಳ ಮೋಡ್',
    needHelp: 'ಮಾನವ ಸಹಾಯ ಬೇಕೇ?', helpText: 'ಕೆಲಸ ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ಸಹಾಯ ಕೇಂದ್ರವನ್ನು ಬಳಸಿ.',
    comingSoon: 'ಶೀಘ್ರದಲ್ಲೇ', banking: 'ಡೆಮೊ ಬ್ಯಾಂಕಿಂಗ್ ಸಹಾಯಕ',
    bankingText: 'ಇದು ನಕಲಿ ಡೇಟಾ ಡೆಮೊ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ಬೇಡ.',
    balance: 'ಪ್ರಸ್ತುತ ಬ್ಯಾಲೆನ್ಸ್', recent: 'ಇತ್ತೀಚಿನ ವ್ಯವಹಾರಗಳು',
    empty: 'ಇನ್ನೂ ಏನೂ ಇಲ್ಲ.', required: 'ದಯವಿಟ್ಟು ಈ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಿ.',
    invalidEmail: 'ಸರಿಯಾದ ಇಮೇಲ್ ನಮೂದಿಸಿ.', passwordShort: 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.',
    saved: 'ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ.', noConfig: 'Supabase ಇನ್ನೂ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ.',
    invalidName: 'ದಯವಿಟ್ಟು ಅಕ್ಷರಗಳು, ಖಾಲಿ ಜಾಗ, ಹೈಫನ್ ಅಥವಾ ಅಪಾಸ್ಟ್ರಫಿ ಬಳಸಿ ಸರಿಯಾದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
invalidPhone: 'ದಯವಿಟ್ಟು 6, 7, 8 ಅಥವಾ 9ರಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಸರಿಯಾದ 10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
invalidIncome: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಆದಾಯವನ್ನು ಅಂಕಿಗಳಲ್ಲಿ ಮಾತ್ರ ನಮೂದಿಸಿ.',
invalidBank: 'ದಯವಿಟ್ಟು 9ರಿಂದ 18 ಅಂಕಿಗಳ ಡೆಮೊ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
invalidDob: 'ದಯವಿಟ್ಟು ಭವಿಷ್ಯದ ದಿನಾಂಕವಲ್ಲದ ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ.',
invalidAddress: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.',
invalidAnswer: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಉತ್ತರವನ್ನು ನಮೂದಿಸಿ.',
  }
};

const services = {
  scholarship: {
    key: 'scholarship',
    fields: [
      [
        'fullName',
        'Full name',
        'आपका पूरा नाम क्या है?',
        'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ಏನು?',
        'For example: enter your full name.',
        'उदाहरण: अपना पूरा नाम लिखें।',
        'ಉದಾಹರಣೆ: ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
      ],
      [
        'dob',
        'Date of birth',
        'आपकी जन्म तारीख क्या है?',
        'ನಿಮ್ಮ ಜನ್ಮ ದಿನಾಂಕ ಏನು?',
        'Enter your date of birth.',
        'अपनी जन्म तारीख लिखें।',
        'ನಿಮ್ಮ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ.'
      ],
      [
        'phone',
        'Mobile number',
        'आपका मोबाइल नंबर क्या है?',
        'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಏನು?',
        'Enter your 10-digit mobile number.',
        'अपना 10 अंकों का मोबाइल नंबर लिखें।',
        'ನಿಮ್ಮ 10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.'
      ],
      [
        'education',
        'Current education level',
        'आप अभी क्या पढ़ रहे हैं?',
        'ನೀವು ಈಗ ಏನು ಓದುತ್ತಿದ್ದೀರಿ?',
        'For example: BCA, B.Tech, Class 12.',
        'उदाहरण: BCA, B.Tech या 12वीं कक्षा।',
        'ಉದಾಹರಣೆ: BCA, B.Tech ಅಥವಾ 12ನೇ ತರಗತಿ.'
      ],
      [
        'income',
        'Annual family income',
        'आपके परिवार की सालाना आय कितनी है?',
        'ನಿಮ್ಮ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಎಷ್ಟು?',
        'Enter your annual family income in rupees.',
        'अपने परिवार की सालाना आय रुपये में लिखें।',
        'ನಿಮ್ಮ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯವನ್ನು ರೂಪಾಯಿಗಳಲ್ಲಿ ನಮೂದಿಸಿ.'
      ],
      [
        'bank',
        'Bank account number (demo)',
        'डेमो के लिए अपना बैंक खाता नंबर डालें।',
        'ಡೆಮೊಗಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
        'Enter a demo bank account number. Do not enter a real bank password or PIN.',
        'डेमो बैंक खाता नंबर डालें। असली बैंक पासवर्ड या PIN न डालें।',
        'ಡೆಮೊ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ PIN ನಮೂದಿಸಬೇಡಿ.'
      ]
    ],
    documents: [
      'Identity proof',
      'Student ID',
      'Income certificate',
      'Previous marksheet'
    ]
  },

  income: {
    key: 'income',
    fields: [
      [
        'fullName',
        'Full name',
        'आपका पूरा नाम क्या है?',
        'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು ಏನು?',
        'For example: enter your full name.',
        'उदाहरण: अपना पूरा नाम लिखें।',
        'ಉದಾಹರಣೆ: ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.'
      ],
      [
        'dob',
        'Date of birth',
        'आपकी जन्म तारीख क्या है?',
        'ನಿಮ್ಮ ಜನ್ಮ ದಿನಾಂಕ ಏನು?',
        'Enter your date of birth.',
        'अपनी जन्म तारीख लिखें।',
        'ನಿಮ್ಮ ಜನ್ಮ ದಿನಾಂಕವನ್ನು ನಮೂದಿಸಿ.'
      ],
      [
        'phone',
        'Mobile number',
        'आपका मोबाइल नंबर क्या है?',
        'ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಏನು?',
        'Enter your 10-digit mobile number.',
        'अपना 10 अंकों का मोबाइल नंबर लिखें।',
        'ನಿಮ್ಮ 10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.'
      ],
      [
        'address',
        'Residential address',
        'आपका रहने का पता क्या है?',
        'ನಿಮ್ಮ ವಾಸದ ವಿಳಾಸ ಏನು?',
        'Enter the address where you currently live.',
        'जहाँ आप अभी रहते हैं, वह पता लिखें।',
        'ನೀವು ಈಗ ವಾಸಿಸುವ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.'
      ],
      [
        'income',
        'Annual income',
        'आपकी सालाना आय कितनी है?',
        'ನಿಮ್ಮ ವಾರ್ಷಿಕ ಆದಾಯ ಎಷ್ಟು?',
        'Enter your annual income in rupees.',
        'अपनी सालाना आय रुपये में लिखें।',
        'ನಿಮ್ಮ ವಾರ್ಷಿಕ ಆದಾಯವನ್ನು ರೂಪಾಯಿಗಳಲ್ಲಿ ನಮೂದಿಸಿ.'
      ],
      [
        'occupation',
        'Occupation',
        'आप क्या काम करते हैं?',
        'ನೀವು ಯಾವ ಕೆಲಸ ಮಾಡುತ್ತೀರಿ?',
        'Enter your work or occupation.',
        'आप क्या काम करते हैं, वह लिखें।',
        'ನೀವು ಮಾಡುವ ಕೆಲಸ ಅಥವಾ ಉದ್ಯೋಗವನ್ನು ನಮೂದಿಸಿ.'
      ]
    ],
    documents: [
      'Identity proof',
      'Address proof',
      'Income-related document'
    ]
  }
};

let state = {
  session: null,
  page: 'home',
  authMode: 'login',
  user: null,
  profile: {name:'', language:'en', large:false, contrast:false, voice:true, simple:true, speed:1},
  service: null,
  step: 0,
  answers: {},
  listening: false,
  request: ''
};

const root = document.querySelector('#root');
const t = (key) => (translations[state.profile.language] || translations.en)[key] || translations.en[key] || key;

const fieldQuestion = (field) => {
  if (state.profile.language === 'hi') return field[2];

  if (state.profile.language === 'kn') return field[3];

  return state.profile.simple ? field[4] : field[1];
};

const fieldExplanation = (field) => {
  if (state.profile.language === 'hi') return field[5];

  if (state.profile.language === 'kn') return field[6];

  return field[4];
};
const fieldPlaceholder = (field) => {
  const key = field[0];

  const placeholders = {
    fullName: 'Example: Rahul Kumar',
    dob: 'Example: 15/08/2005',
    phone: 'Example: 9876543210',
    education: 'Example: B.Tech Computer Science',
    income: 'Example: 250000',
    bank: 'Example: 123456789012',
    address: 'Example: 12 Main Road, Bengaluru',
    occupation: 'Example: Student'
  };

  return placeholders[key] || '';
};
const validateField = (field, value) => {
  const key = field[0];
  const trimmed = value.trim();

  if (!trimmed) {
    return 'required';
  }

  switch (key) {
    case 'fullName':
      if (!/^[\p{L}][\p{L} .'-]{1,49}$/u.test(trimmed)) {
        return 'name';
      }
      break;

    case 'phone':
      if (!/^[6-9]\d{9}$/.test(trimmed)) {
        return 'phone';
      }
      break;

    case 'dob': {
      const date = new Date(trimmed);
      const today = new Date();

      if (Number.isNaN(date.getTime()) || date > today) {
        return 'dob';
      }
      break;
    }

    case 'income':
      if (!/^\d{1,9}$/.test(trimmed)) {
        return 'income';
      }
      break;

    case 'bank':
      if (!/^\d{9,18}$/.test(trimmed)) {
        return 'bank';
      }
      break;

    case 'address':
      if (trimmed.length < 5 || trimmed.length > 150) {
        return 'address';
      }
      break;

    case 'education':
    case 'occupation':
      if (trimmed.length < 2 || trimmed.length > 100) {
        return key;
      }
      break;
  }

  return null;
};

function esc(v='') {
  return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function applyA11y() {
  document.documentElement.lang = state.profile.language;
  document.body.classList.toggle('large-text', state.profile.large);
  document.body.classList.toggle('high-contrast', state.profile.contrast);
}

function speak(text) {
  if (!state.profile.voice || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = state.profile.language === 'hi' ? 'hi-IN' : state.profile.language === 'kn' ? 'kn-IN' : 'en-IN';
  u.rate = Number(state.profile.speed || 1);
  window.speechSynthesis.speak(u);
}

function authRequired() {
  if (!supabase) {
    state.page = 'auth';
    render();
    return false;
  }
  return true;
}

async function loadUser(session) {
  state.session = session;
  state.user = session?.user || null;
  if (state.user) {
    const meta = state.user.user_metadata || {};
    state.profile.name = meta.name || state.user.email?.split('@')[0] || '';
    state.profile.language = meta.language || 'en';
    await loadProfile();
  }
}

async function loadProfile() {
  if (!supabase || !state.user) return;
  const { data } = await supabase.from('profiles').select('*').eq('id', state.user.id).maybeSingle();
  if (data) {
    state.profile = {
      ...state.profile,
      name: data.name || state.profile.name,
      language: data.language || 'en',
      large: !!data.large_text,
      contrast: !!data.high_contrast,
      voice: data.voice_enabled !== false,
      simple: data.simple_language !== false,
      speed: Number(data.speech_speed || 1)
    };
  }
  applyA11y();
}

async function saveProfile() {
  if (!supabase || !state.user) return;
  const payload = {
    id: state.user.id,
    name: state.profile.name,
    language: state.profile.language,
    large_text: state.profile.large,
    high_contrast: state.profile.contrast,
    voice_enabled: state.profile.voice,
    simple_language: state.profile.simple,
    speech_speed: state.profile.speed,
    updated_at: new Date().toISOString()
  };
  const { error } = await supabase.from('profiles').upsert(payload);
  if (error) alert(error.message);
  else alert(t('saved'));
}

function nav() {
  return `
  <header class="topbar">
    <button class="brand" data-page="home" aria-label="Sahayak home">Sahayak</button>
    <nav aria-label="Main navigation">
      <button data-page="home">${t('home')}</button>
      <button data-page="services">${t('services')}</button>
      <button data-page="profile">${t('profile')}</button>
      <button data-page="accessibility">${t('accessibility')}</button>
      <button data-page="help">${t('help')}</button>
      <button id="logoutBtn" class="outline">${t('logout')}</button>
    </nav>
  </header>`;
}

function authView() {
  const signup = state.authMode === 'signup';
  return `
  <main class="auth-wrap">
    <section class="auth-card" aria-labelledby="auth-title">
      <div class="logo-mark">S</div>
      <h1 id="auth-title">${signup ? t('signup') : t('login')}</h1>
      <p class="muted">Sahayak — accessible digital services</p>
      ${signup ? `<label>${t('name')}<input id="authName" autocomplete="name" /></label>` : ''}
      <label>${t('email')}<input id="authEmail" type="email" autocomplete="email" /></label>
      <label>${t('password')}<input id="authPassword" type="password" autocomplete="${signup?'new-password':'current-password'}" /></label>
      ${signup ? `<label>${t('language')}
        <select id="authLanguage"><option value="en">English</option><option value="hi">हिन्दी</option><option value="kn">ಕನ್ನಡ</option></select>
      </label>` : ''}
      <p id="authError" class="error" role="alert"></p>
      <button id="authSubmit" class="primary full">${signup ? t('create') : t('login')}</button>
      ${!signup ? `
  <div class="oauth-divider">
    <span>OR</span>
  </div>

  <button id="googleAuth" class="google-btn" type="button">
    🌐 Continue with Google
  </button>
` : ''}
      ${!signup ? `<button id="forgotBtn" class="link-btn">${t('forgot')}</button>` : ''}
      <p class="switch">${signup ? t('haveAccount') : t('noAccount')}
        <button id="switchAuth" class="link-btn">${signup ? t('login') : t('signup')}</button>
      </p>
      ${!supabase ? `<p class="notice">${t('noConfig')} Add your Supabase keys to <code>.env</code> before using authentication.</p>` : ''}
    </section>
  </main>`;
}

function homeView() {
  return `
  ${nav()}
  <main class="container">
    <section class="hero">
      <div>
        <span class="eyebrow">ACCESSIBLE DIGITAL SERVICES</span>
        <h1>${t('welcome')}</h1>
        <p>${t('subtitle')}</p>
        <div class="hero-actions">
          <button id="talkBtn" class="primary big">🎤 ${t('speak')}</button>
          <button data-page="services" class="secondary big">${t('services')}</button>
        </div>
        <div class="request-box">
          <label for="requestInput">${t('typeRequest')}</label>
          <div class="input-row">
            <input id="requestInput" value="${esc(state.request)}" placeholder="${t('requestPlaceholder')}" />
            <button id="requestBtn" class="primary">${t('start')}</button>
          </div>
        </div>
      </div>
      <div class="hero-card">
        <div class="hero-icon">🧑‍🦯</div>
        <h2>Designed around the user</h2>
        <p>Voice, simple words, regional languages and step-by-step help in one place.</p>
        <div class="mini-list">
          <span>✓ Voice assistance</span><span>✓ Hindi & Kannada</span><span>✓ Large text</span><span>✓ Simple explanations</span>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-head"><h2>${t('services')}</h2><button data-page="services" class="link-btn">View all →</button></div>
      <div class="cards">${serviceCard('scholarship')}${serviceCard('income')}</div>
    </section>
    <section class="section">
  <div class="section-head">
    <h2>🤖 Sahayak AI Assistant</h2>
  </div>

  <div class="chatbot-card">
    <div id="chatMessages" class="chat-messages">
      <div class="chat-message bot">
        <strong>Sahayak</strong>
        <p>Hello! I'm Sahayak. How can I help you with digital services today?</p>
      </div>
    </div>

    <div class="chat-input-row">
      <input
        id="chatInput"
        type="text"
        placeholder="Ask Sahayak anything..."
        autocomplete="off"
      />
      <button id="chatSendBtn" class="primary">Send</button>
    </div>

    <p id="chatStatus" class="voice-status" aria-live="polite"></p>
  </div>
</section>
  </main>`;
}

function serviceCard(key) {
  const s = services[key];
  return `<article class="card service-card">
    <div class="icon">${key === 'scholarship' ? '🎓' : '📄'}</div>
    <h3>${t(key)}</h3>
    <p>${t(key+'Desc')}</p>
    <button class="primary" data-service="${key}">${t('start')}</button>
  </article>`;
}

function servicesView() {
  return `${nav()}<main class="container">
    <div class="page-title"><span class="eyebrow">SERVICES</span><h1>${t('services')}</h1><p>Choose a service and Sahayak will guide you one step at a time.</p></div>
    <div class="cards">${serviceCard('scholarship')}${serviceCard('income')}</div>
    <article class="card extra-card"><div><span class="icon">🏦</span><h3>${t('banking')}</h3><p>${t('bankingText')}</p></div><button data-page="banking" class="secondary">${t('start')}</button></article>
  </main>`;
}

function formView() {
  const s = services[state.service];
  const [key, label] = s.fields[state.step];

const question = fieldQuestion(s.fields[state.step]);
  const value = state.answers[key] || '';
  const percent = Math.round(((state.step) / s.fields.length) * 100);
  return `${nav()}<main class="container narrow">
    <div class="form-top"><button id="formBack" class="link-btn">← ${t('back')}</button><span>${t(state.service)} · ${state.step+1}/${s.fields.length}</span></div>
    <div class="progress"><div style="width:${percent}%"></div></div>
    <section class="form-card">
      <span class="eyebrow">STEP ${state.step+1} OF ${s.fields.length}</span>
      <h1>${esc(question)}</h1>
      <button id="listenQuestion" class="listen">🔊 ${t('listen')}</button>
      <div class="ocr-box">
  <div>
    <strong>📄 Auto-fill from document</strong>
    <p class="muted">
      Upload or take a photo of a document to extract information automatically.
    </p>
  </div>

  <label class="secondary ocr-upload">
    📷 Upload / Take Photo
    <input
      id="documentInput"
      type="file"
      accept="image/*"
      capture="environment"
      hidden
    />
  </label>

  <p id="ocrStatus" class="voice-status" aria-live="polite"></p>
</div>
${state.ocrFields ? `
  <div class="ocr-results">
    <h2>Information detected</h2>

    ${state.ocrFields.fullName ? `
      <div class="ocr-result-row">
        <span>Full name</span>
        <strong>${esc(state.ocrFields.fullName)}</strong>
      </div>
    ` : ''}

    ${state.ocrFields.address ? `
      <div class="ocr-result-row">
        <span>Address</span>
        <strong>${esc(state.ocrFields.address)}</strong>
      </div>
    ` : ''}
    ${state.ocrFields.dob ? `
  <div class="ocr-result-row">
    <span>Date of birth</span>
    <strong>${esc(state.ocrFields.dob)}</strong>
  </div>
` : ''}

    ${state.ocrFields.phone ? `
      <div class="ocr-result-row">
        <span>Mobile number</span>
        <strong>${esc(state.ocrFields.phone)}</strong>
      </div>
    ` : ''}

    ${state.ocrFields.aadhaar ? `
      <div class="ocr-result-row">
        <span>Aadhaar number</span>
        <strong>${esc(state.ocrFields.aadhaar)}</strong>
      </div>
    ` : ''}

    <p class="muted">
      Please check the detected information before using it.
    </p>

    ${state.ocrFields.dob ? `
  <div class="ocr-result-row">
    <span>Date of birth</span>
    <strong>${esc(state.ocrFields.dob)}</strong>
  </div>
` : ''}

    <button id="useOcrBtn" class="primary">
      Use these details
    </button>
  </div>
` : ''}
      <div class="answer-row">
        <input id="answerInput" value="${esc(value)}" placeholder="${esc(fieldPlaceholder(s.fields[state.step]))}" aria-label="${esc(question)}" autocomplete="off" />
        <button id="voiceAnswer" class="primary mic" aria-label="Start voice input">🎤</button>
      </div>
      <p id="voiceStatus" class="voice-status" aria-live="polite">${state.listening ? t('listening') : ''}</p>
      <div class="explain-box">
        <button id="explainBtn" class="link-btn">❓ ${t('explain')}</button>
        <p id="explanation" hidden></p>
      </div>
      <p id="formError" class="error" role="alert"></p>
      <div class="form-actions">
        <button id="prevBtn" class="secondary" ${state.step===0?'disabled':''}>${t('back')}</button>
        <button id="nextBtn" class="primary">${state.step===s.fields.length-1?t('review'):t('next')}</button>
      </div>
    </section>
  </main>`;
}

function reviewView() {
  const s = services[state.service];
  return `${nav()}<main class="container narrow">
    <section class="form-card">
      <span class="eyebrow">${t('review')}</span>
      <h1>${t('review')}</h1>
      <p>Check the information before preparing the demo application.</p>
      <div class="review-list">${s.fields.map(([key,label]) => `<div><span>${esc(label)}</span><strong>${esc(state.answers[key] || '—')}</strong></div>`).join('')}</div>
      <div class="form-actions">
        <button id="reviewBack" class="secondary">${t('back')}</button>
        <button id="finishBtn" class="primary">${t('finish')}</button>
      </div>
    </section>
  </main>`;
}

function completeView() {
  return `${nav()}<main class="container narrow"><section class="success-card">
    <div class="success-icon">✓</div><h1>${t('completed')}</h1>
    <p>${t('demo')}</p>
    <div class="form-actions">
      <button data-page="services" class="primary">${t('services')}</button>
      <button data-page="home" class="secondary">${t('home')}</button>
    </div>
  </section></main>`;
}

function profileView() {
  return `${nav()}<main class="container narrow">
    <div class="page-title"><span class="eyebrow">${t('account')}</span><h1>${t('profile')}</h1></div>
    <section class="card">
      <label>${t('name')}<input id="profileName" value="${esc(state.profile.name)}" /></label>
      <label>${t('email')}<input value="${esc(state.user?.email || '')}" disabled /></label>
      <button id="saveProfileBtn" class="primary">${t('save')}</button>
    </section>
  </main>`;
}

function accessibilityView() {
  return `${nav()}<main class="container narrow">
    <div class="page-title"><span class="eyebrow">${t('accessibility')}</span><h1>${t('accessibility')}</h1><p>These settings are saved to your account.</p></div>
    <section class="card settings">
      ${toggle('large', t('large'))}
      ${toggle('contrast', t('contrast'))}
      ${toggle('voice', t('voice'))}
      ${toggle('simple', t('simple'))}
      <label>${t('language')}
        <select id="langSelect"><option value="en" ${state.profile.language==='en'?'selected':''}>English</option><option value="hi" ${state.profile.language==='hi'?'selected':''}>हिन्दी</option><option value="kn" ${state.profile.language==='kn'?'selected':''}>ಕನ್ನಡ</option></select>
      </label>
      <label>${t('speed')}
        <select id="speedSelect"><option value="0.75" ${state.profile.speed===0.75?'selected':''}>Slow</option><option value="1" ${state.profile.speed===1?'selected':''}>Normal</option><option value="1.25" ${state.profile.speed===1.25?'selected':''}>Fast</option></select>
      </label>
      <button id="saveAccessibility" class="primary">${t('save')}</button>
    </section>
  </main>`;
}

function toggle(key,label) {
  return `<label class="setting-row"><span>${label}</span><input type="checkbox" data-setting="${key}" ${state.profile[key]?'checked':''} /><span class="switch" aria-hidden="true"></span></label>`;
}

function helpView() {
  return `${nav()}<main class="container narrow"><div class="page-title"><span class="eyebrow">${t('help')}</span><h1>${t('help')}</h1></div>
  <section class="card">
    <h2>${t('needHelp')}</h2><p>${t('helpText')}</p>
    <button class="secondary" id="showHelpCenters">Find demo assistance centers</button>
    <div id="helpCenters" class="help-centers" hidden>
      <div><strong>Community Digital Help Center</strong><br>Demo location · Bengaluru</div>
      <div><strong>Senior Digital Support Desk</strong><br>Demo location · Mysuru</div>
    </div>
  </section>
  </main>`;
}

function bankingView() {
  const tx = [['Grocery Store','- ₹1,250'],['Electricity Bill','- ₹1,100'],['Scholarship Deposit','+ ₹5,000'],['Pharmacy','- ₹450']];
  return `${nav()}<main class="container narrow"><div class="page-title"><span class="eyebrow">EXTRA FEATURE</span><h1>${t('banking')}</h1><p>${t('bankingText')}</p></div>
  <section class="bank-balance"><span>${t('balance')}</span><strong>₹24,650</strong></section>
  <section class="card"><h2>${t('recent')}</h2>${tx.map(x=>`<div class="transaction"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join('')}</section>
  </main>`;
}

function render() {
  applyA11y();
  if (!state.user) {
    root.innerHTML = authView();
    bindAuth();
    return;
  }
  let html;
  if (state.page === 'home') html = homeView();
  else if (state.page === 'services') html = servicesView();
  else if (state.page === 'form') html = formView();
  else if (state.page === 'review') html = reviewView();
  else if (state.page === 'complete') html = completeView();
  else if (state.page === 'profile') html = profileView();
  else if (state.page === 'accessibility') html = accessibilityView();
  else if (state.page === 'help') html = helpView();
  else if (state.page === 'banking') html = bankingView();
  else html = homeView();
  root.innerHTML = html;
  bindCommon();
}

function bindCommon() {
  document.querySelectorAll('[data-page]').forEach(b => b.onclick = () => { state.page = b.dataset.page; render(); });
  document.querySelectorAll('[data-service]').forEach(b => b.onclick = () => startService(b.dataset.service));
  document.querySelector('#logoutBtn')?.addEventListener('click', async () => {
    if (!confirm(t('logoutConfirm'))) return;
    if (supabase) await supabase.auth.signOut();
    state.user = null; state.session = null; state.page = 'home'; render();
  });

  const talk = document.querySelector('#talkBtn');
  talk?.addEventListener('click', () => startRequestVoice());
  document.querySelector('#requestBtn')?.addEventListener('click', () => handleRequest(document.querySelector('#requestInput').value));
  document.querySelector('#requestInput')?.addEventListener('keydown', e => { if(e.key==='Enter') handleRequest(e.currentTarget.value); });
  document.querySelector('#chatSendBtn')?.addEventListener('click', sendChatMessage);

document.querySelector('#chatInput')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    sendChatMessage();
  }
});
async function sendChatMessage() {
  const input = document.querySelector('#chatInput');
  const messages = document.querySelector('#chatMessages');
  const status = document.querySelector('#chatStatus');

  if (!input || !messages) return;

  const message = input.value.trim();

  if (!message) return;

  // Show user's message
  messages.insertAdjacentHTML(
    'beforeend',
    `<div class="chat-message user">
      <strong>You</strong>
      <p>${esc(message)}</p>
    </div>`
  );

  input.value = '';

  status.textContent = 'Sahayak is thinking...';

  try {
    const { data, error } = await supabase.functions.invoke(
      'clever-handler',
      {
        body: {
          message: message
        }
      }
    );
    console.log('CHAT RESPONSE:', data);
console.log('CHAT ERROR:', error);

    if (error) {
      throw error;
    }

    if (!data?.reply) {
      throw new Error('No reply received.');
    }

    const replyId = `chatReply-${Date.now()}`;

messages.insertAdjacentHTML(
  'beforeend',
  `<div class="chat-message bot">
    <strong>Sahayak</strong>

    <div id="${replyId}" class="chat-text">
      ${formatChatMessage(data.reply)}
    </div>

    <button
      class="listen-chat-btn secondary"
      data-reply-id="${replyId}"
      type="button"
    >
      🔊 Listen
    </button>
  </div>`
);
document
  .querySelector(`[data-reply-id="${replyId}"]`)
  ?.addEventListener('click', () => {
    const replyElement = document.querySelector(`#${replyId}`);

    if (!replyElement) return;

    const text = replyElement.innerText;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang =
      state.language === 'hi'
        ? 'hi-IN'
        : state.language === 'kn'
          ? 'kn-IN'
          : 'en-IN';

    speechSynthesis.speak(utterance);
  });

    status.textContent = '';

    messages.scrollTop = messages.scrollHeight;

  } catch (error) {
    console.error('Chatbot error:', error);

    status.textContent = 'Unable to connect to Sahayak AI. Please try again.';
  }
}
function formatChatMessage(text) {
  let html = esc(text);

  html = html.replace(/\\\*\\\*(.*?)\\\*\\\*/g, '<strong>$1</strong>');
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  html = html.replace(/^\\### (.*)$/gm, '<h3>$1</h3>');
  html = html.replace(/^### (.*)$/gm, '<h3>$1</h3>');

  html = html.replace(/^\\---$/gm, '<hr>');
  html = html.replace(/^---$/gm, '<hr>');

  html = html.replace(/^\\\* (.*)$/gm, '<li>$1</li>');
  html = html.replace(/^\* (.*)$/gm, '<li>$1</li>');

  html = html.replace(/\\(\d+)\. /g, '$1. ');

  html = html.replace(/\n/g, '<br>');

  return html;
}

  if (state.page === 'form') bindForm();
  if (state.page === 'review') document.querySelector('#reviewBack').onclick = () => { state.page='form'; state.step=services[state.service].fields.length-1; render(); };
  document.querySelector('#finishBtn')?.addEventListener('click', () => { state.page='complete'; render(); });
  document.querySelector('#profileName')?.addEventListener('change', e => state.profile.name=e.target.value);
  document.querySelector('#saveProfileBtn')?.addEventListener('click', saveProfile);
  document.querySelector('#saveAccessibility')?.addEventListener('click', async () => {
    document.querySelectorAll('[data-setting]').forEach(x => state.profile[x.dataset.setting]=x.checked);
    state.profile.language=document.querySelector('#langSelect').value;
    state.profile.speed=Number(document.querySelector('#speedSelect').value);
    applyA11y(); await saveProfile(); render();
  });
  document.querySelector('#showHelpCenters')?.addEventListener('click', e => {
    const box=document.querySelector('#helpCenters'); box.hidden=false; e.currentTarget.hidden=true;
  });
}

function extractDocumentFields(text) {
  const fields = {};

  const cleanText = text
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .trim();

  // Detect Aadhaar number
  const aadhaarMatch = cleanText.match(/\b\d{4}\s?\d{4}\s?\d{4}\b/);

  if (aadhaarMatch) {
    fields.aadhaar = aadhaarMatch[0].replace(/\s/g, '');
  }

  // Detect Indian mobile number
  const mobileMatch = cleanText.match(
    /(?:\+91[\s-]?)?[6-9]\d{9}\b/
  );

  if (mobileMatch) {
    fields.phone = mobileMatch[0]
      .replace(/\D/g, '')
      .slice(-10);
  }

  // Detect name from common Aadhaar-style layout.
  const lines = cleanText
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);

  const nameIndex = lines.findIndex(line =>
    /^(name|नाम|ಹೆಸರು)\s*[:\-]/i.test(line)
  );

  if (nameIndex !== -1) {
    fields.fullName = lines[nameIndex]
      .replace(/^(name|नाम|ಹೆಸರು)\s*[:\-]\s*/i, '')
      .trim();
  } else {
    const possibleName = lines.find(line =>
      /^[A-Za-z][A-Za-z .'-]{2,49}$/.test(line) &&
      !/aadhaar/i.test(line) &&
      !/male|female/i.test(line)
    );

    if (possibleName) {
      fields.fullName = possibleName;
    }
  }

  // Detect address from an explicit label.
  const addressIndex = lines.findIndex(line =>
    /^(address|पता|ವಿಳಾಸ)\s*[:\-]/i.test(line)
  );
  if (!fields.address) {
  const possibleAddress = lines.find(line =>
    /,/.test(line) &&
    line.length >= 8 &&
    !/aadhaar/i.test(line) &&
    !/male|female/i.test(line) &&
    !/^\d{4}\s?\d{4}\s?\d{4}$/.test(line)
  );

  if (possibleAddress) {
    fields.address = possibleAddress;
  }
}

  if (addressIndex !== -1) {
    fields.address = lines[addressIndex]
      .replace(/^(address|पता|ವಿಳಾಸ)\s*[:\-]\s*/i, '')
      .trim();
  }
  // Detect date of birth
const dobMatch = cleanText.match(
  /(?:date\s*of\s*birth|dob|जन्म\s*तिथि|ಜನ್ಮ\s*ದಿನಾಂಕ)?\s*[:\-]?\s*(\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{4})/i
);

if (dobMatch) {
  fields.dob = dobMatch[1].replace(/\./g, '/').replace(/-/g, '/');
}

  return fields;
}

function bindForm() {
  const s = services[state.service];
  const [key,label] = s.fields[state.step];
  const question = fieldQuestion(s.fields[state.step]);
  const input = document.querySelector('#answerInput');
  const documentInput = document.querySelector('#documentInput');

documentInput?.addEventListener('change', async () => {
  const file = documentInput.files?.[0];

  if (!file) return;

  const status = document.querySelector('#ocrStatus');

  status.textContent = 'Reading document...';

  try {
    const worker = await createWorker('eng');

    const result = await worker.recognize(file);

    const text = result.data.text;

    await worker.terminate();

    console.log('OCR TEXT:', text);
    console.log('ABOUT TO EXTRACT FIELDS');
    const detectedFields = extractDocumentFields(text);

console.log('DETECTED FIELDS:', detectedFields);
state.ocrFields = detectedFields;
render();

    status.textContent = 'Document read successfully.';
  } catch (error) {
    console.error(error);
    status.textContent = 'Could not read the document. Please try again.';
  }
});
document.querySelector('#useOcrBtn')?.addEventListener('click', () => {
  const fields = state.ocrFields;

  if (!fields) return;

  if (fields.fullName) {
    state.answers.fullName = fields.fullName;
  }

  if (fields.phone) {
    state.answers.phone = fields.phone;
  }

  if (fields.address) {
    state.answers.address = fields.address;
  }

  if (fields.dob) {
  state.answers.dob = fields.dob;
}

  state.ocrFields = null;

  render();
});
  document.querySelector('#listenQuestion')?.addEventListener('click', () => speak(input.closest('.form-card').querySelector('h1').textContent));
  document.querySelector('#voiceAnswer')?.addEventListener('click', () => listenForAnswer());
  document.querySelector('#explainBtn')?.addEventListener('click', () => {
    const p=document.querySelector('#explanation');
    p.hidden=false;
    p.textContent = `${t('simpleMeaning')}: ${fieldExplanation(s.fields[state.step])}`;
    speak(p.textContent);
  });
  document.querySelector('#prevBtn')?.addEventListener('click', () => {
    if(state.step>0){ state.answers[key]=input.value; state.step--; render(); }
  });
  document.querySelector('#formBack')?.addEventListener('click', () => { state.page='services'; state.service=null; render(); });
  document.querySelector('#nextBtn')?.addEventListener('click', () => {
  const value = input.value.trim();

  if (!value) {
    document.querySelector('#formError').textContent = t('required');
    return;
  }

  if (key === 'fullName') {
    if (!/^[\p{L}][\p{L} .'-]{1,49}$/u.test(value)) {
      document.querySelector('#formError').textContent =
        'Please enter a valid name using letters, spaces, hyphens or apostrophes.';
      return;
    }
  }

  if (key === 'phone') {
    const phone = value.replace(/\s+/g, '');

    if (!/^[6-9]\d{9}$/.test(phone)) {
      document.querySelector('#formError').textContent =
        'Please enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.';
      return;
    }
  }

  if (key === 'income') {
    if (!/^\d{1,9}$/.test(value)) {
      document.querySelector('#formError').textContent =
        'Please enter your income using numbers only.';
      return;
    }
  }

  if (key === 'bank') {
    if (!/^\d{9,18}$/.test(value)) {
      document.querySelector('#formError').textContent =
        'Please enter a valid demo bank account number with 9 to 18 digits.';
      return;
    }
  }

  if (key === 'dob') {
    const date = new Date(value);
    const today = new Date();

    if (Number.isNaN(date.getTime()) || date > today) {
      document.querySelector('#formError').textContent =
        'Please enter a valid date that is not in the future.';
      return;
    }
  }

  if (key === 'address') {
    if (value.length < 5 || value.length > 150) {
      document.querySelector('#formError').textContent =
        'Please enter a valid address.';
      return;
    }
  }

  if (key === 'education' || key === 'occupation') {
    if (value.length < 2 || value.length > 100) {
      document.querySelector('#formError').textContent =
        'Please enter a valid answer.';
      return;
    }
  }

  state.answers[key] = value;

  if (state.step === s.fields.length - 1) {
    state.page = 'review';
  } else {
    state.step++;
  }

  render();
});
}

function startService(key) {
  state.service=key; state.step=0; state.answers={}; state.page='form'; render();
}

function handleRequest(value) {
  state.request=value.trim();
  const v=value.toLowerCase();
  if(v.includes('scholar') || v.includes('छात्र') || v.includes('ವಿದ್ಯಾರ್ಥಿ')) startService('scholarship');
  else if(v.includes('income') || v.includes('certificate') || v.includes('आय') || v.includes('ಪ್ರಮಾಣ')) startService('income');
  else {
    alert('Try saying "I want to apply for a scholarship" or choose a service.');
    speak('Please choose scholarship or income certificate.');
  }
}

function startRequestVoice() {
  listenForText((text) => { document.querySelector('#requestInput').value=text; handleRequest(text); });
}

function listenForAnswer() {
  const status=document.querySelector('#voiceStatus');
  if(!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)){
    status.textContent=t('micDenied'); return;
  }
  const R=window.SpeechRecognition || window.webkitSpeechRecognition;
  const r=new R();
  r.lang=state.profile.language==='hi'?'hi-IN':state.profile.language==='kn'?'kn-IN':'en-IN';
  r.interimResults=false; r.maxAlternatives=1;
  state.listening=true; status.textContent=t('listening');
  r.onresult=e=>{
    const text=e.results[0][0].transcript;
    document.querySelector('#answerInput').value=text;
    status.textContent=`We heard: ${text}`;
    state.listening=false;
  };
  r.onerror=()=>{state.listening=false; status.textContent=t('micDenied');};
  r.onend=()=>{state.listening=false;};
  r.start();
}

function listenForText(cb) {
  if(!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)){
    alert(t('micDenied')); return;
  }
  const R=window.SpeechRecognition || window.webkitSpeechRecognition;
  const r=new R();
  r.lang=state.profile.language==='hi'?'hi-IN':state.profile.language==='kn'?'kn-IN':'en-IN';
  r.interimResults=false; r.maxAlternatives=1;
  r.onresult=e=>cb(e.results[0][0].transcript);
  r.onerror=()=>alert(t('micDenied'));
  r.start();
}

function bindAuth() {
  document.querySelector('#switchAuth')?.addEventListener('click',()=>{state.authMode=state.authMode==='login'?'signup':'login';render();});
  document.querySelector('#authSubmit')?.addEventListener('click', async ()=>{
    const email=document.querySelector('#authEmail').value.trim();
    const password=document.querySelector('#authPassword').value;
    const error=document.querySelector('#authError');
    error.textContent='';
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){error.textContent=t('invalidEmail');return;}
    if(password.length<6){error.textContent=t('passwordShort');return;}
    if(!supabase){error.textContent=t('noConfig');return;}
    if(state.authMode==='signup'){
      const name=document.querySelector('#authName').value.trim();
      const language=document.querySelector('#authLanguage').value;
      const {data,error:e}=await supabase.auth.signUp({email,password,options:{data:{name,language}}});
      if(e){error.textContent=e.message;return;}
      if(data.session){await loadUser(data.session);state.page='home';render();}
      else {error.textContent='Account created. Check your email to confirm your account.';}
    } else {
      const {data,error:e}=await supabase.auth.signInWithPassword({email,password});
      if(e){error.textContent=e.message;return;}
      await loadUser(data.session);state.page='home';render();
    }
  });
  document.querySelector('#googleAuth')?.addEventListener('click', async () => {
  const error = document.querySelector('#authError');

  error.textContent = '';

  if (!supabase) {
    error.textContent = t('noConfig');
    return;
  }

  const { error: e } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: window.location.origin
    }
  });

  if (e) {
    error.textContent = e.message;
  }
});
  document.querySelector('#forgotBtn')?.addEventListener('click', async ()=>{
    const email=document.querySelector('#authEmail').value.trim();
    if(!supabase){alert(t('noConfig'));return;}
    if(!email){alert('Enter your email first.');return;}
    const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin});
    alert(error ? error.message : 'Password reset email sent.');
  });
}

(async function init(){
  if(supabase){
    const {data:{session}}=await supabase.auth.getSession();
    await loadUser(session);
    supabase.auth.onAuthStateChange(async (_event, session) => { await loadUser(session); if(!session) state.page='home'; render(); });
  }
  render();
})();
