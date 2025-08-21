import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      blog: 'Blog',
      contact: 'Contact',
      
      // Hero Section
      heroTitle: 'Eda Saner',
      heroRoles: ['Graphics Designer', 'Aspiring Interpreter', 'Visual Storyteller'],
      heroDescription: 'Passionate about creating beautiful visual experiences and bridging language barriers through design and interpretation.',
      viewResume: 'View Resume',
      contactMe: 'Contact Me',
      
      // About Section
      aboutTitle: 'About Me',
      aboutText1: 'Welcome to my creative world! I\'m Eda Saner, a passionate graphics designer and aspiring interpreter who believes in the power of visual communication to bridge cultures and languages.',
      aboutText2: 'My journey began with a fascination for colors, shapes, and the way they can convey emotions and ideas. Over the years, I\'ve developed expertise in creating compelling visual narratives while pursuing my dream of becoming a professional interpreter.',
      aboutText3: 'I combine my design skills with linguistic abilities to create culturally sensitive and visually appealing content that resonates across different audiences and markets.',
      projectsCompleted: 'Projects Completed',
      languagesSpoken: 'Languages Spoken',
      
      // Skills Section
      skillsTitle: 'My Skills',
      skillsDescription: 'A comprehensive overview of my technical abilities, language proficiency, and professional competencies.',
      designTools: 'Design Tools',
      languages: 'Languages',
      professional: 'Professional',
      continuousLearning: 'Continuous Learning',
      continuousLearningText: 'I believe in staying updated with the latest design trends and continuously improving my language skills. Currently pursuing advanced interpretation certifications and exploring new design technologies.',
      
      // Projects Section
      projectsTitle: 'Featured Projects',
      projectsDescription: 'A showcase of my best work across various design disciplines and creative projects.',
      viewDetails: 'View Details',
      viewAllProjects: 'View All Projects',
      
      // Blog Section
      blogTitle: 'Latest Articles',
      blogDescription: 'Insights on design, language, creativity, and the intersection of visual communication and cultural understanding.',
      readMore: 'Read More',
      viewAllArticles: 'View All Articles',
      
      // Contact Section
      contactTitle: 'Get In Touch',
      contactDescription: 'Ready to bring your vision to life? Let\'s discuss your next project and create something amazing together.',
      letsConnect: 'Let\'s Connect',
      contactText: 'I\'m always excited to work on new projects and collaborate with creative minds. Whether you need graphic design services, interpretation assistance, or just want to chat about creative ideas, I\'d love to hear from you!',
      email: 'Email',
      phone: 'Phone',
      location: 'Location',
      responseTime: 'Response Time',
      responseTimeText: 'I typically respond to all inquiries within 24 hours. For urgent projects, please mention it in your message and I\'ll prioritize your request.',
      fullName: 'Full Name',
      emailAddress: 'Email Address',
      subject: 'Subject',
      message: 'Message',
      sendMessage: 'Send Message',
      messageSent: 'Message Sent!',
      thankYou: 'Thank you for reaching out. I\'ll get back to you within 24 hours.',
      
      // Testimonials Section
      testimonialsTitle: 'Client Testimonials',
      testimonialsDescription: 'What clients and collaborators say about working with me and the impact of our creative partnerships.',
      readyToStart: 'Ready to start your project?',
      letsWorkTogether: 'Let\'s Work Together',
      
      // Achievements Section
      achievementsTitle: 'Achievements & Certifications',
      achievementsDescription: 'Recognition, certifications, and milestones that mark my professional journey and commitment to excellence.',
      interestedWorking: 'Interested in working with a certified professional?',
      downloadResume: 'Download Resume',
      getInTouch: 'Get In Touch',
      
      // Hobbies Section
      hobbiesTitle: 'Hobbies & Interests',
      hobbiesDescription: 'Beyond work, these passions fuel my creativity and provide endless inspiration for my professional projects.',
      
      // Footer
      stayUpdated: 'Stay updated with my latest work',
      subscribe: 'Subscribe',
      allRightsReserved: 'All rights reserved.',
      madeWith: 'Made with',
      creativity: 'and lots of creativity',
    }
  },
  tr: {
    translation: {
      // Navigation
      about: 'Hakkımda',
      skills: 'Yetenekler',
      projects: 'Projeler',
      blog: 'Blog',
      contact: 'İletişim',
      
      // Hero Section
      heroTitle: 'Eda Saner',
      heroRoles: ['Grafik Tasarımcı', 'Tercüman Adayı', 'Görsel Hikaye Anlatıcısı'],
      heroDescription: 'Güzel görsel deneyimler yaratma ve tasarım ile tercümanlık aracılığıyla dil engellerini aşma konusunda tutkulu.',
      viewResume: 'Özgeçmişi Görüntüle',
      contactMe: 'İletişime Geç',
      
      // About Section
      aboutTitle: 'Hakkımda',
      aboutText1: 'Yaratıcı dünyama hoş geldiniz! Ben Eda Saner, görsel iletişimin kültürler ve diller arasında köprü kurma gücüne inanan tutkulu bir grafik tasarımcı ve tercüman adayıyım.',
      aboutText2: 'Yolculuğum renkler, şekiller ve bunların duyguları ve fikirleri nasıl aktarabileceği konusundaki büyülenmeyle başladı. Yıllar içinde, profesyonel tercüman olma hayalimi sürdürürken etkileyici görsel anlatılar yaratma konusunda uzmanlık geliştirdim.',
      aboutText3: 'Tasarım becerilerimi dilsel yeteneklerle birleştirerek, farklı kitleler ve pazarlarda yankı uyandıran kültürel açıdan hassas ve görsel olarak çekici içerikler yaratıyorum.',
      projectsCompleted: 'Tamamlanan Proje',
      languagesSpoken: 'Konuşulan Dil',
      
      // Skills Section
      skillsTitle: 'Yeteneklerim',
      skillsDescription: 'Teknik yeteneklerim, dil yeterliliğim ve profesyonel yetkinliklerimin kapsamlı bir genel bakışı.',
      designTools: 'Tasarım Araçları',
      languages: 'Diller',
      professional: 'Profesyonel',
      continuousLearning: 'Sürekli Öğrenme',
      continuousLearningText: 'En son tasarım trendlerini takip etmeye ve dil becerilerimi sürekli geliştirmeye inanıyorum. Şu anda ileri düzey tercümanlık sertifikaları alıyor ve yeni tasarım teknolojilerini keşfediyorum.',
      
      // Projects Section
      projectsTitle: 'Öne Çıkan Projeler',
      projectsDescription: 'Çeşitli tasarım disiplinleri ve yaratıcı projeler arasındaki en iyi çalışmalarımın bir vitrini.',
      viewDetails: 'Detayları Görüntüle',
      viewAllProjects: 'Tüm Projeleri Görüntüle',
      
      // Blog Section
      blogTitle: 'Son Makaleler',
      blogDescription: 'Tasarım, dil, yaratıcılık ve görsel iletişim ile kültürel anlayışın kesişimi hakkında görüşler.',
      readMore: 'Devamını Oku',
      viewAllArticles: 'Tüm Makaleleri Görüntüle',
      
      // Contact Section
      contactTitle: 'İletişime Geçin',
      contactDescription: 'Vizyonunuzu hayata geçirmeye hazır mısınız? Bir sonraki projenizi tartışalım ve birlikte harika bir şey yaratalım.',
      letsConnect: 'Bağlantı Kuralım',
      contactText: 'Yeni projeler üzerinde çalışmak ve yaratıcı zihinlerle işbirliği yapmak beni her zaman heyecanlandırır. Grafik tasarım hizmetlerine, tercümanlık yardımına ihtiyacınız olsun ya da sadece yaratıcı fikirler hakkında sohbet etmek isteyin, sizden haber almayı çok isterim!',
      email: 'E-posta',
      phone: 'Telefon',
      location: 'Konum',
      responseTime: 'Yanıt Süresi',
      responseTimeText: 'Genellikle tüm sorulara 24 saat içinde yanıt veririm. Acil projeler için lütfen mesajınızda belirtin, talebinize öncelik vereceğim.',
      fullName: 'Ad Soyad',
      emailAddress: 'E-posta Adresi',
      subject: 'Konu',
      message: 'Mesaj',
      sendMessage: 'Mesaj Gönder',
      messageSent: 'Mesaj Gönderildi!',
      thankYou: 'İletişime geçtiğiniz için teşekkürler. 24 saat içinde size geri döneceğim.',
      
      // Testimonials Section
      testimonialsTitle: 'Müşteri Görüşleri',
      testimonialsDescription: 'Müşteriler ve işbirlikçilerin benimle çalışma ve yaratıcı ortaklıklarımızın etkisi hakkında söyledikleri.',
      readyToStart: 'Projenize başlamaya hazır mısınız?',
      letsWorkTogether: 'Birlikte Çalışalım',
      
      // Achievements Section
      achievementsTitle: 'Başarılar ve Sertifikalar',
      achievementsDescription: 'Profesyonel yolculuğumu ve mükemmellik taahhüdümü işaret eden tanınma, sertifikalar ve kilometre taşları.',
      interestedWorking: 'Sertifikalı bir profesyonelle çalışmakla ilgileniyor musunuz?',
      downloadResume: 'Özgeçmişi İndir',
      getInTouch: 'İletişime Geç',
      
      // Hobbies Section
      hobbiesTitle: 'Hobiler ve İlgi Alanları',
      hobbiesDescription: 'İşin ötesinde, bu tutkular yaratıcılığımı besliyor ve profesyonel projelerim için sonsuz ilham sağlıyor.',
      
      // Footer
      stayUpdated: 'En son çalışmalarımdan haberdar olun',
      subscribe: 'Abone Ol',
      allRightsReserved: 'Tüm hakları saklıdır.',
      madeWith: 'İle yapıldı',
      creativity: 've bol yaratıcılık',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'tr', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;