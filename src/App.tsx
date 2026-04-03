/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Check, Clock, ChevronRight, Palette, Volume2, Pause, Bell, BellOff } from 'lucide-react';
import { toPng } from 'html-to-image';

const MunnaAmeenLogo = ({ className = "w-48 h-48", isDark = false }: { className?: string, isDark?: boolean }) => {
  const greenColor = isDark ? "#34d399" : "#0f603a"; // emerald-400 or dark green
  const goldColor = isDark ? "#fbbf24" : "#c19b54"; // amber-400 or muted gold
  
  return (
    <svg viewBox="0 0 200 200" className={className}>
      <defs>
        <path id="duasPath" d="M 45 165 A 85 85 0 0 0 155 165" />
      </defs>

      {/* Outer Green Arcs */}
      <path d="M 85 18 A 85 85 0 0 0 40 160" fill="none" stroke={greenColor} strokeWidth="4" strokeLinecap="round" />
      <path d="M 115 18 A 85 85 0 0 1 160 160" fill="none" stroke={greenColor} strokeWidth="4" strokeLinecap="round" />

      {/* Gold Crescent */}
      <path d="M 105 18 A 16 16 0 1 0 105 50 A 20 20 0 1 1 105 18 Z" fill={goldColor} />

      {/* Gold 8-Pointed Star */}
      <path d="M 110 28 L 112 32 L 116 32 L 113 35 L 114 39 L 110 37 L 106 39 L 107 35 L 104 32 L 108 32 Z" fill={goldColor} />

      {/* Urdu Text */}
      <text x="100" y="95" textAnchor="middle" fontSize="44" fontWeight="bold" fill={greenColor} fontFamily="'Noto Nastaliq Urdu', 'Amiri', serif">مُنَّا آمین</text>

      {/* Gold Hands (Stylized) */}
      <g fill="none" stroke={goldColor} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {/* Left Hand */}
        <path d="M 25 80 C 25 130, 50 160, 85 165 C 95 167, 100 160, 100 160" />
        <path d="M 35 85 C 37 125, 55 145, 80 155" />
        <path d="M 45 95 C 47 125, 60 140, 80 148" />
        <path d="M 55 105 C 57 125, 65 135, 80 140" />
        <path d="M 75 115 C 80 125, 90 130, 100 130" />

        {/* Right Hand */}
        <path d="M 175 80 C 175 130, 150 160, 115 165 C 105 167, 100 160, 100 160" />
        <path d="M 165 85 C 163 125, 145 145, 120 155" />
        <path d="M 155 95 C 153 125, 140 140, 120 148" />
        <path d="M 145 105 C 143 125, 135 135, 120 140" />
        <path d="M 125 115 C 120 125, 110 130, 100 130" />
      </g>

      {/* English Text DUAS */}
      <text fill={greenColor} fontSize="24" fontWeight="900" fontFamily="'Inter', sans-serif" letterSpacing="5">
        <textPath href="#duasPath" startOffset="50%" textAnchor="middle">DUAS</textPath>
      </text>
    </svg>
  );
};

const DUAS = [
  {
    urdu: "اے ہمارے رب! ہمیں دنیا میں بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما اور ہمیں آگ کے عذاب سے بچا۔",
    reference: "Surah Al-Baqarah: 201"
  },
  {
    urdu: "اے میرے رب! مجھے نماز قائم کرنے والا بنا اور میری اولاد میں سے بھی۔ اے ہمارے رب! اور میری دعا قبول فرما۔",
    reference: "Surah Ibrahim: 40"
  },
  {
    urdu: "اے ہمارے رب! ہمیں ہماری بیویوں اور ہماری اولاد کی طرف سے آنکھوں کی ٹھنڈک عطا فرما اور ہمیں پرہیزگاروں کا امام بنا۔",
    reference: "Surah Al-Furqan: 74"
  },
  {
    urdu: "اے ہمارے رب! ہمارے دلوں کو ٹیڑھا نہ کر اس کے بعد کہ تو نے ہمیں ہدایت دی ہے، اور ہمیں اپنے پاس سے رحمت عطا فرما، بے شک تو ہی بہت عطا کرنے والا ہے۔",
    reference: "Surah Aal-e-Imran: 8"
  },
  {
    urdu: "اے میرے رب! تو جو کچھ بھلائی میری طرف اتارے گا، میں اس کا محتاج ہوں۔",
    reference: "Surah Al-Qasas: 24"
  },
  {
    urdu: "اے ہمارے رب! ہم نے اپنی جانوں پر ظلم کیا، اور اگر تو نے ہمیں نہ بخشا اور ہم پر رحم نہ کیا تو ہم ضرور نقصان اٹھانے والوں میں سے ہو جائیں گے۔",
    reference: "Surah Al-A'raf: 23"
  },
  {
    urdu: "اے میرے رب! میرے علم میں اضافہ فرما۔",
    reference: "Surah Ta-Ha: 114"
  },
  {
    urdu: "اے میرے رب! میرا سینہ میرے لیے کھول دے۔ اور میرا کام میرے لیے آسان کر دے۔ اور میری زبان کی گرہ کھول دے۔ تاکہ وہ میری بات سمجھ سکیں۔",
    reference: "Surah Ta-Ha: 25-28"
  },
  {
    urdu: "اے ہمارے رب! ہم پر صبر انڈیل دے، ہمارے قدم جمائے رکھ اور کافروں کی قوم پر ہماری مدد فرما۔",
    reference: "Surah Al-Baqarah: 250"
  },
  {
    urdu: "اے ہمارے رب! اگر ہم بھول جائیں یا ہم سے چوک ہو جائے تو ہماری گرفت نہ فرما۔",
    reference: "Surah Al-Baqarah: 286"
  },
  {
    urdu: "اے ہمارے رب! اور ہم پر بھاری بوجھ نہ ڈال جیسا تو نے ہم سے پہلے لوگوں پر ڈالا تھا۔",
    reference: "Surah Al-Baqarah: 286"
  },
  {
    urdu: "اے ہمارے رب! اور ہم سے وہ بوجھ نہ اٹھوا جس کی ہم میں طاقت نہیں، اور ہمیں معاف فرما دے، اور ہمیں بخش دے، اور ہم پر رحم فرما، تو ہی ہمارا کارساز ہے، پس کافروں کی قوم پر ہماری مدد فرما۔",
    reference: "Surah Al-Baqarah: 286"
  },
  {
    urdu: "اے ہمارے رب! ہم ایمان لائے، پس ہمیں بخش دے اور ہم پر رحم فرما، اور تو سب رحم کرنے والوں سے بہتر رحم کرنے والا ہے۔",
    reference: "Surah Al-Mu'minun: 109"
  },
  {
    urdu: "اے میرے رب! بخش دے اور رحم فرما، اور تو سب رحم کرنے والوں سے بہتر رحم کرنے والا ہے۔",
    reference: "Surah Al-Mu'minun: 118"
  },
  {
    urdu: "اے ہمارے رب! ہم سے جہنم کا عذاب پھیر دے، بے شک اس کا عذاب چمٹ جانے والا ہے۔",
    reference: "Surah Al-Furqan: 65"
  },
  {
    urdu: "اے میرے رب! میں شیطانوں کے وسوسوں سے تیری پناہ مانگتا ہوں۔ اور اے میرے رب! میں تیری پناہ مانگتا ہوں اس سے کہ وہ میرے پاس آئیں۔",
    reference: "Surah Al-Mu'minun: 97-98"
  },
  {
    urdu: "اے ہمارے رب! ہمیں بخش دے اور ہمارے ان بھائیوں کو بھی جو ہم سے پہلے ایمان لائے، اور ہمارے دلوں میں ایمان والوں کے لیے کوئی کینہ نہ رکھ، اے ہمارے رب! بے شک تو بہت شفقت کرنے والا، نہایت مہربان ہے۔",
    reference: "Surah Al-Hashr: 10"
  },
  {
    urdu: "اے میرے رب! مجھے برکت والی جگہ اتار، اور تو سب سے بہتر اتارنے والا ہے۔",
    reference: "Surah Al-Mu'minun: 29"
  },
  {
    urdu: "اے ہمارے رب! ہمارے لیے ہمارا نور مکمل کر دے اور ہمیں بخش دے، بے شک تو ہر چیز پر پوری قدرت رکھنے والا ہے۔",
    reference: "Surah At-Tahrim: 8"
  },
  {
    urdu: "اے میرے رب! مجھے بخش دے اور میرے والدین کو اور جو بھی میرے گھر میں مومن ہو کر داخل ہو، اور سب مومن مردوں اور مومن عورتوں کو۔",
    reference: "Surah Nuh: 28"
  },
  {
    urdu: "اے ہمارے رب! ہماری طرف سے قبول فرما، بے شک تو ہی سب کچھ سننے والا، سب کچھ جاننے والا ہے۔",
    reference: "Surah Al-Baqarah: 127"
  },
  {
    urdu: "ہمیں اللہ کافی ہے اور وہ بہترین کارساز ہے۔",
    reference: "Surah Aal-e-Imran: 173"
  },
  {
    urdu: "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی ظالموں میں سے تھا۔",
    reference: "Surah Al-Anbiya: 87"
  },
  {
    urdu: "اے میرے رب! مجھے اپنے پاس سے پاکیزہ اولاد عطا فرما، بے شک تو ہی دعا سننے والا ہے۔",
    reference: "Surah Aal-e-Imran: 38"
  }
];

const BACKGROUNDS = [
  // Solid Colors
  { id: 'solid-white', name: 'Pure White', className: 'bg-white', textClass: 'text-gray-800', accentClass: 'text-emerald-600', isDark: false },
  { id: 'solid-blue', name: 'Dark Blue', className: 'bg-slate-900', textClass: 'text-white', accentClass: 'text-emerald-400', isDark: true },
  { id: 'solid-emerald', name: 'Emerald', className: 'bg-emerald-800', textClass: 'text-white', accentClass: 'text-emerald-200', isDark: true },
  // Gradients
  { id: 'grad-pink', name: 'Pastel Pink', className: 'bg-gradient-to-br from-pink-50 to-white', textClass: 'text-gray-800', accentClass: 'text-pink-600', isDark: false },
  { id: 'grad-sunset', name: 'Sunset Orange', className: 'bg-gradient-to-br from-orange-400 to-rose-500', textClass: 'text-white', accentClass: 'text-orange-100', isDark: true },
  { id: 'grad-ocean', name: 'Green & Blue', className: 'bg-gradient-to-br from-emerald-400 to-cyan-500', textClass: 'text-white', accentClass: 'text-emerald-50', isDark: true },
  { id: 'grad-purple', name: 'Deep Purple', className: 'bg-gradient-to-br from-indigo-900 to-purple-800', textClass: 'text-white', accentClass: 'text-purple-200', isDark: true },
  { id: 'grad-gold', name: 'Golden Light', className: 'bg-gradient-to-br from-amber-100 to-orange-50', textClass: 'text-gray-800', accentClass: 'text-amber-600', isDark: false },
  // Patterns
  { id: 'pat-geo', name: 'Geometric', className: 'bg-emerald-50', textClass: 'text-emerald-950', accentClass: 'text-emerald-600', style: { backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20h2V0h2v20h2V0h2v20h2V0h2v20h2V0h2v20h2v2H20v-1.5zM0 20h2v20H0V20zm4 0h2v20H4V20zm4 0h2v20H8V20zm4 0h2v20h-2V20zm4 0h2v20h-2V20zm4 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2zm0 4h20v2H20v-2z\' fill=\'%23059669\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E")' }, isDark: false },
  { id: 'pat-clouds', name: 'Soft Clouds', className: 'bg-sky-50', textClass: 'text-sky-950', accentClass: 'text-sky-600', style: { backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z\' fill=\'%230ea5e9\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E")' }, isDark: false },
  { id: 'pat-spiritual', name: 'Spiritual Abstract', className: 'bg-indigo-950', textClass: 'text-indigo-50', accentClass: 'text-indigo-300', style: { backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M54.627 0l.83.83-1.66 1.66-.83-.83.83-.83zm-1.66 1.66l.83.83-1.66 1.66-.83-.83.83-.83zm-1.66 1.66l.83.83-1.66 1.66-.83-.83.83-.83zm-1.66 1.66l.83.83-1.66 1.66-.83-.83.83-.83zm-1.66 1.66l.83.83-1.66 1.66-.83-.83.83-.83zM10.485 10.485L9.657 9.657l1.657-1.657.828.828-1.657 1.657zm1.657-1.657l-.828-.828 1.657-1.657.828.828-1.657 1.657zm1.657-1.657l-.828-.828 1.657-1.657.828.828-1.657 1.657zm1.657-1.657l-.828-.828 1.657-1.657.828.828-1.657 1.657zm1.657-1.657l-.828-.828 1.657-1.657.828.828-1.657 1.657zM30 30c-5.523 0-10-4.477-10-10s4.477-10 10-10 10 4.477 10 10-4.477 10-10 10zm0-2c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z\' fill=\'%23ffffff\' fill-opacity=\'0.05\' fill-rule=\'evenodd\'/%3E")' }, isDark: true },
  { id: 'pat-stars', name: 'Starry Night', className: 'bg-slate-900', textClass: 'text-white', accentClass: 'text-yellow-200', style: { backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }, isDark: true }
];

export default function App() {
  const [downloading, setDownloading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(new Date().getHours());
  const [isManual, setIsManual] = useState(false);
  const [selectedBg, setSelectedBg] = useState(BACKGROUNDS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check initial notification permission
    if ('Notification' in window && Notification.permission === 'granted') {
      setNotificationsEnabled(true);
    }
  }, []);

  useEffect(() => {
    // Stop audio when Dua changes or component unmounts
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [currentIndex]);

  useEffect(() => {
    const interval = setInterval(() => {
      const currentHour = new Date().getHours();
      if (!isManual && currentIndex !== currentHour) {
        setCurrentIndex(currentHour);
        
        // Trigger notification if enabled
        if (notificationsEnabled && 'Notification' in window && Notification.permission === 'granted') {
          new Notification('Munna Ameen: Dua of the Hour', {
            body: DUAS[currentHour].urdu,
            icon: '/favicon.ico' // Fallback to favicon or app icon
          });
        }
      }
    }, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [isManual, notificationsEnabled, currentIndex]);

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert('This browser does not support desktop notifications');
      return;
    }

    if (Notification.permission === 'granted') {
      setNotificationsEnabled(!notificationsEnabled);
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      setNotificationsEnabled(true);
      new Notification('Notifications Enabled!', {
        body: 'You will now receive a new Dua every hour.',
      });
    }
  };

  const currentDua = DUAS[currentIndex];

  const toggleAudio = () => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const executePlay = (voices: SpeechSynthesisVoice[]) => {
      // Natural Pauses: Replace commas and full stops with ellipsis for delay
      let textWithPauses = currentDua.urdu
        .replace(/[،۔।]/g, ' ... ')
        .replace(/ اور /g, ' اور ... ')
        .replace(/ پس /g, ' پس ... ')
        .replace(/ تاکہ /g, ' تاکہ ... ')
        .replace(/ بے شک /g, ' بے شک ... ')
        .replace(/ اے میرے رب!/g, ' اے میرے رب! ... ')
        .replace(/ اے ہمارے رب!/g, ' اے ہمارے رب! ... ');

      const utterance = new SpeechSynthesisUtterance(textWithPauses);
      utterance.lang = 'ur-PK';
      
      // Extreme Pitch Drop & Rate to force a deep, slow male voice as requested
      utterance.rate = 0.8;
      utterance.pitch = 0.5;

      // Filter Voices: Prioritize 'male', 'man', 'Asif', or 'Google Urdu'
      const preferredVoices = voices.filter(v => {
        const name = v.name.toLowerCase();
        return name.includes('male') || name.includes('man') || name.includes('asif') || name.includes('google urdu');
      });

      if (preferredVoices.length > 0) {
        utterance.voice = preferredVoices[0];
      } else {
        const urduVoices = voices.filter(v => v.lang.startsWith('ur') || v.lang.startsWith('hi'));
        if (urduVoices.length > 0) {
          utterance.voice = urduVoices[0];
        }
      }

      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      
      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    };

    const voices = window.speechSynthesis.getVoices();
    
    // Chrome Fix: If voices aren't loaded yet, wait for them
    if (voices.length === 0) {
      window.speechSynthesis.onvoiceschanged = () => {
        executePlay(window.speechSynthesis.getVoices());
      };
    } else {
      executePlay(voices);
    }
  };

  const handleDownload = async () => {
    if (!cardRef.current) return;
    try {
      setDownloading(true);
      const dataUrl = await toPng(cardRef.current, { 
        cacheBust: true, 
        quality: 1, 
        pixelRatio: 2,
        style: { transform: 'scale(1)', margin: '0' },
        filter: (node) => {
          if (node.classList && node.classList.contains('exclude-from-capture')) {
            return false;
          }
          return true;
        }
      });
      const link = document.createElement('a');
      link.download = `dua-${currentIndex + 1}.png`;
      link.href = dataUrl;
      link.click();
      setTimeout(() => setDownloading(false), 2000);
    } catch (err) {
      console.error('Failed to generate image: ', err);
      setDownloading(false);
    }
  };

  const handleNext = () => {
    setIsManual(true);
    setCurrentIndex((prev) => (prev + 1) % DUAS.length);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-12 px-4 sm:px-8 overflow-y-auto">
      
      {/* Capture Area */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-2xl flex justify-center"
      >
        <div 
          ref={cardRef}
          className={`w-full shadow-2xl rounded-3xl p-10 md:p-16 text-center relative overflow-hidden flex flex-col items-center transition-all duration-500 ${selectedBg.className}`}
          style={selectedBg.style}
        >
          {/* Subtle inner border for elegance */}
          <div className="absolute inset-4 border border-white/20 rounded-2xl pointer-events-none" />

          <div className="relative z-10 w-full">
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="flex flex-col items-center justify-center mb-10 relative"
            >
              <MunnaAmeenLogo isDark={selectedBg.isDark} />
              
              {!isManual && (
                <div className="absolute top-0 right-1/4 bg-amber-500 text-white p-1.5 rounded-full shadow-md">
                  <Clock className="w-4 h-4" />
                </div>
              )}
              
              {isManual && (
                <p className={`text-sm mt-4 font-medium px-3 py-1 rounded-full inline-block ${selectedBg.isDark ? 'bg-white/10 text-white/80' : 'bg-black/5 text-gray-600'}`}>
                  Dua {currentIndex + 1} of {DUAS.length}
                </p>
              )}
            </motion.div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="min-h-[200px] flex flex-col justify-center items-center w-full relative"
              >
                <div className="relative w-full flex justify-center items-center mb-8">
                  <p 
                    className={`text-3xl md:text-5xl leading-relaxed font-bold ${selectedBg.textClass} px-12`} 
                    dir="rtl" 
                    style={{ fontFamily: "'Noto Nastaliq Urdu', serif", lineHeight: '2.2' }}
                  >
                    {currentDua.urdu}
                  </p>
                  
                  <button
                    onClick={toggleAudio}
                    className={`exclude-from-capture absolute top-0 right-0 md:right-4 p-3 rounded-full transition-all ${selectedBg.isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/5 hover:bg-black/10 text-gray-700'}`}
                    title={isPlaying ? "Stop Recitation" : "Play Recitation"}
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
                  </button>
                </div>
                
                <div className={`mt-auto pt-8 flex flex-col items-center gap-4 ${selectedBg.isDark ? 'text-emerald-400' : 'text-emerald-600'}`}>
                  <div className="text-xl md:text-2xl font-bold" dir="rtl" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
                    آمین یا رب العالمین <span className="inline-block ml-2 text-3xl">🤲</span>
                  </div>
                  <div className={`text-sm md:text-base font-medium px-5 py-2 rounded-full border ${selectedBg.isDark ? 'border-emerald-400/30 bg-emerald-900/20 text-emerald-300' : 'border-emerald-600/20 bg-emerald-50 text-emerald-700'}`}>
                    {currentDua.reference}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* Controls Area (Not captured in image) */}
      <div className="mt-12 max-w-2xl w-full flex flex-col gap-8">
        
        {/* Action Buttons (Now at the top of controls) */}
        <div className="flex flex-col gap-4 w-full">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-medium transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {downloading ? <Check className="w-5 h-5" /> : <Download className="w-5 h-5" />}
              <span>{downloading ? 'Image Downloaded!' : 'Share Prayer'}</span>
            </button>

            <button
              onClick={handleNext}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-gray-50 text-gray-800 rounded-full font-medium transition-all duration-200 shadow-sm border border-gray-200 hover:shadow-md active:scale-95 w-full sm:w-auto"
            >
              <span>Next Dua</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Notification Toggle */}
          <button
            onClick={requestNotificationPermission}
            className={`flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium transition-all duration-200 shadow-sm border active:scale-95 w-full ${
              notificationsEnabled 
                ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100' 
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {notificationsEnabled ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
            <span>{notificationsEnabled ? 'Dua Notifications On' : 'Turn on Dua Notifications'}</span>
          </button>
        </div>

        {/* Background Customization Panel (Now at the bottom) */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-4 text-gray-700 font-semibold">
            <Palette className="w-5 h-5" />
            <h2>Customize Background</h2>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {BACKGROUNDS.map((bg) => (
              <button
                key={bg.id}
                onClick={() => setSelectedBg(bg)}
                title={bg.name}
                className={`h-12 rounded-xl border-2 transition-all duration-200 ${selectedBg.id === bg.id ? 'border-emerald-500 scale-105 shadow-md' : 'border-transparent hover:scale-105 hover:shadow-sm'} ${bg.className}`}
                style={bg.style}
              />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
