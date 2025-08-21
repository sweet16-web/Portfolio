'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuickOptions, setShowQuickOptions] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage = i18n.language === 'tr' 
        ? "Merhaba! Ben Eda Saner. Grafik tasarımcı ve tercüman adayıyım. Benimle sohbet etmek istediğiniz için teşekkürler! Size kendim hakkında, projelerim ve yeteneklerim hakkında bilgi verebilirim."
        : "Hello! I'm Eda Saner, a graphics designer and aspiring interpreter. Thank you for wanting to chat with me! I can tell you about myself, my projects, and my skills.";
      
      addBotMessage(welcomeMessage);
      setShowQuickOptions(true);
    }
  }, [isOpen, i18n.language]);

  const portfolioData = {
    tr: {
      quickOptions: [
        "Yeteneklerin neler?",
        "Projelerini göster",
        "Deneyimin nasıl?",
        "İletişim bilgilerin"
      ],
      skills: {
        design: ['Photoshop', 'Illustrator', 'Figma', 'InDesign'],
        languages: ['İngilizce', 'İspanyolca', 'Fransızca', 'Almanca'],
        professional: ['Tercümanlık', 'Çeviri', 'Marka Kimliği', 'UI/UX Tasarım']
      },
      projects: [
        {
          name: 'Brew & Bean Kahve Dükkanı Markalaması',
          description: 'Yerel bir kahve dükkanı için eksiksiz marka kimliği tasarımı',
          skills: ['Marka Kimliği', 'Logo Tasarımı', 'Ambalaj']
        },
        {
          name: 'Wanderlust Seyahat Uygulaması',
          description: 'Seyahat rezervasyon uygulamasının UI/UX yeniden tasarımı',
          skills: ['UI/UX', 'Mobil Uygulama', 'Seyahat']
        },
        {
          name: 'Mistik Orman Kitap Kapağı',
          description: 'Fantastik roman için illüstrasyonlu kitap kapağı',
          skills: ['İllüstrasyon', 'Kitap Tasarımı', 'Fantezi']
        },
        {
          name: 'Kurumsal Yıllık Rapor',
          description: 'Teknoloji şirketi için modern yıllık rapor tasarımı',
          skills: ['Basılı Tasarım', 'Kurumsal', 'Veri Görselleştirme']
        }
      ],
      about: 'Ben görsel iletişimin kültürler ve diller arasında köprü kurma gücüne inanan tutkulu bir grafik tasarımcı ve tercüman adayıyım. Tasarım becerilerimi dilsel yeteneklerle birleştirerek kültürel açıdan hassas içerikler yaratıyorum.',
      experience: '3+ yıl tasarım deneyimi, 50+ tamamlanmış proje, 5+ dil bilgisi',
      skillsWithProgress: {
        'Photoshop': 95,
        'Illustrator': 90,
        'Figma': 88,
        'InDesign': 85,
        'İngilizce': 95,
        'İspanyolca': 80,
        'Fransızca': 75,
        'Almanca': 70,
        'Tercümanlık': 78,
        'Çeviri': 85,
        'Marka Kimliği': 92,
        'UI/UX Tasarım': 80
      }
    },
    en: {
      quickOptions: [
        "What are your skills?",
        "Show me your projects",
        "Tell me about your experience",
        "Contact information"
      ],
      skills: {
        design: ['Photoshop', 'Illustrator', 'Figma', 'InDesign'],
        languages: ['English', 'Spanish', 'French', 'German'],
        professional: ['Interpretation', 'Translation', 'Branding', 'UI/UX Design']
      },
      projects: [
        {
          name: 'Brew & Bean Coffee Shop Branding',
          description: 'Complete brand identity design for a local coffee shop',
          skills: ['Branding', 'Logo Design', 'Packaging']
        },
        {
          name: 'Wanderlust Travel App Redesign',
          description: 'UI/UX redesign for travel booking application',
          skills: ['UI/UX', 'Mobile App', 'Travel']
        },
        {
          name: 'The Mystic Forest Book Cover',
          description: 'Illustrated book cover for fantasy novel',
          skills: ['Illustration', 'Book Design', 'Fantasy']
        },
        {
          name: 'Corporate Annual Report',
          description: 'Modern annual report design for technology company',
          skills: ['Print Design', 'Corporate', 'Data Visualization']
        }
      ],
      about: 'I am a passionate graphics designer and aspiring interpreter who believes in the power of visual communication to bridge cultures and languages. I combine my design skills with linguistic abilities to create culturally sensitive content.',
      experience: '3+ years design experience, 50+ completed projects, 5+ languages spoken',
      skillsWithProgress: {
        'Photoshop': 95,
        'Illustrator': 90,
        'Figma': 88,
        'InDesign': 85,
        'English': 95,
        'Spanish': 80,
        'French': 75,
        'German': 70,
        'Interpretation': 78,
        'Translation': 85,
        'Branding': 92,
        'UI/UX Design': 80
      }
    }
  };

  const addBotMessage = (text: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isBot: true,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (text: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isBot: false,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, message]);
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    const isTurkish = i18n.language === 'tr';
    const data = portfolioData[isTurkish ? 'tr' : 'en'];

    setShowQuickOptions(false);

    // Skills related questions
    if (input.includes('skill') || input.includes('yetenek') || input.includes('beceri')) {
      if (isTurkish) {
        return `Yeteneklerim şunlardır:
        
🎨 **Tasarım Araçları:**
${Object.entries(data.skillsWithProgress).filter(([skill]) => ['Photoshop', 'Illustrator', 'Figma', 'InDesign'].includes(skill)).map(([skill, level]) => `• ${skill}: %${level}`).join('\n')}

🌍 **Diller:**
${Object.entries(data.skillsWithProgress).filter(([skill]) => ['İngilizce', 'İspanyolca', 'Fransızca', 'Almanca'].includes(skill)).map(([skill, level]) => `• ${skill}: %${level}`).join('\n')}

💼 **Profesyonel Beceriler:**
${Object.entries(data.skillsWithProgress).filter(([skill]) => ['Tercümanlık', 'Çeviri', 'Marka Kimliği', 'UI/UX Tasarım'].includes(skill)).map(([skill, level]) => `• ${skill}: %${level}`).join('\n')}

Hangi alan hakkında daha fazla bilgi almak istersiniz?`;
      } else {
        return `My skills include:
        
🎨 **Design Tools:**
${Object.entries(data.skillsWithProgress).filter(([skill]) => ['Photoshop', 'Illustrator', 'Figma', 'InDesign'].includes(skill)).map(([skill, level]) => `• ${skill}: ${level}%`).join('\n')}

🌍 **Languages:**
${Object.entries(data.skillsWithProgress).filter(([skill]) => ['English', 'Spanish', 'French', 'German'].includes(skill)).map(([skill, level]) => `• ${skill}: ${level}%`).join('\n')}

💼 **Professional Skills:**
${Object.entries(data.skillsWithProgress).filter(([skill]) => ['Interpretation', 'Translation', 'Branding', 'UI/UX Design'].includes(skill)).map(([skill, level]) => `• ${skill}: ${level}%`).join('\n')}

Which area would you like to know more about?`;
      }
    }

    // Projects related questions
    if (input.includes('project') || input.includes('proje') || input.includes('work') || input.includes('çalışma')) {
      if (isTurkish) {
        return `Öne çıkan projelerim:

${data.projects.map((project, index) => 
  `${index + 1}. ${project.name}
   ${project.description}
   Kullanılan beceriler: ${project.skills.join(', ')}`
).join('\n\n')}

Hangi proje hakkında daha fazla bilgi almak istersiniz?`;
      } else {
        return `My featured projects:

${data.projects.map((project, index) => 
  `${index + 1}. ${project.name}
   ${project.description}
   Skills used: ${project.skills.join(', ')}`
).join('\n\n')}

Which project would you like to know more about?`;
      }
    }

    // About/Experience questions
    if (input.includes('about') || input.includes('hakkında') || input.includes('experience') || input.includes('deneyim')) {
      if (isTurkish) {
        return `${data.about}

📊 Deneyim: ${data.experience}

Hem yaratıcı tasarım hem de dil becerileriyle müşterilerime benzersiz çözümler sunuyorum.`;
      } else {
        return `${data.about}

📊 Experience: ${data.experience}

I offer unique solutions to clients through both creative design and language skills.`;
      }
    }

    // Contact questions
    if (input.includes('contact') || input.includes('iletişim') || input.includes('hire') || input.includes('işe al')) {
      if (isTurkish) {
        return `Benimle iletişime geçmek için:

📧 E-posta: edasaner3@gmail.com
📱 Telefon: +90 552 565 42 65
📍 Konum: Istanbul, Turkey

Ayrıca sayfanın alt kısmındaki iletişim formunu da kullanabilirsiniz. Genellikle 24 saat içinde yanıt veririm!`;
      } else {
        return `To get in touch with me:

📧 Email: edasaner3@gmail.com
📱 Phone: +90 552 565 42 65
📍 Location: Istanbul, Turkey

You can also use the contact form at the bottom of the page. I typically respond within 24 hours!`;
      }
    }

    // Languages questions
    if (input.includes('language') || input.includes('dil') || input.includes('interpret') || input.includes('tercüman')) {
      if (isTurkish) {
        return `Dil becerilerim:

🇺🇸 İngilizce - İleri seviye (95%)
🇪🇸 İspanyolca - Orta-ileri seviye (80%)
🇫🇷 Fransızca - Orta seviye (75%)
🇩🇪 Almanca - Orta seviye (70%)
🇹🇷 Türkçe - Ana dil

Ayrıca profesyonel tercümanlık sertifikası almaya devam ediyorum ve kültürlerarası iletişim konusunda uzmanlaşıyorum.`;
      } else {
        return `My language skills:

🇺🇸 English - Advanced (95%)
🇪🇸 Spanish - Upper-intermediate (80%)
🇫🇷 French - Intermediate (75%)
🇩🇪 German - Intermediate (70%)
🇹🇷 Turkish - Native

I'm also pursuing professional interpretation certification and specializing in cross-cultural communication.`;
      }
    }

    // Default responses
    const defaultResponses = isTurkish ? [
      "Bu konuda size nasıl yardımcı olabilirim? Yeteneklerim, projelerim, deneyimim veya iletişim bilgilerim hakkında sorular sorabilirsiniz.",
      "Portfolyom hakkında daha spesifik bir soru sorabilir misiniz? Örneğin yeteneklerim, projelerim veya deneyimim hakkında.",
      "Size tasarım çalışmalarım, dil becerilerim veya profesyonel deneyimim hakkında bilgi verebilirim. Ne öğrenmek istersiniz?"
    ] : [
      "How can I help you with that? You can ask about my skills, projects, experience, or contact information.",
      "Could you ask a more specific question about my portfolio? For example, about my skills, projects, or experience.",
      "I can tell you about my design work, language skills, or professional experience. What would you like to know?"
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleQuickOption = (option: string) => {
    addUserMessage(option);
    setShowQuickOptions(false);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = generateBotResponse(option);
      addBotMessage(botResponse);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue.trim();
    addUserMessage(userMessage);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(userMessage);
      addBotMessage(botResponse);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 ${
          isOpen 
            ? 'bg-red-500 hover:bg-red-600' 
            : 'bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90'
        }`}
      >
        {isOpen ? (
          <X className="text-white" size={24} />
        ) : (
          <MessageCircle className="text-white" size={24} />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-80 h-96 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white/30">
                <img
                  src="/edasaner.jpg"
                  alt="Eda Saner"
                  className="w-full h-full object-cover profile-image-rotate"
                />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Eda Saner</h3>
                <p className="text-xs text-white/80">
                  {i18n.language === 'tr' ? 'Grafik Tasarımcı & Tercüman Adayı' : 'Graphics Designer & Aspiring Interpreter'}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-xs text-white/80">
                    {i18n.language === 'tr' ? 'Çevrimiçi' : 'Online'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Options */}
          {showQuickOptions && (
            <div className="p-4 bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                {i18n.language === 'tr' ? 'Hızlı sorular:' : 'Quick questions:'}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {portfolioData[i18n.language === 'tr' ? 'tr' : 'en'].quickOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickOption(option)}
                    className="text-xs p-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors duration-300 text-left"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.isBot
                      ? 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                      : 'bg-gradient-to-r from-primary to-secondary text-white'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {message.isBot && (
                      <div className="w-6 h-6 rounded-full overflow-hidden flex-shrink-0 mt-1">
                        <img
                          src="/edasaner.jpg"
                          alt="Eda"
                          className="w-full h-full object-cover profile-image-rotate"
                        />
                      </div>
                    )}
                    {!message.isBot && (
                      <User size={16} className="mt-1 flex-shrink-0" />
                    )}
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        src="/edasaner.jpg"
                        alt="Eda"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={i18n.language === 'tr' ? 'Mesajınızı yazın...' : 'Type your message...'}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary focus:border-primary"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                className="px-3 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg hover:from-primary/90 hover:to-secondary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}