'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Briefcase, 
  Users, 
  TrendingUp, 
  Award,
  Mail,
  Phone,
  Linkedin,
  Download,
  ChevronRight,
  CheckCircle,
  Target,
  Lightbulb,
  BarChart,
  Clock,
  DollarSign
} from 'lucide-react';

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDownloadingCV, setIsDownloadingCV] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  const downloadCV = async () => {
    setIsDownloadingCV(true);
    try {
      // Import jsPDF dynamically
      const { jsPDF } = await import('jspdf');
    
    // Create PDF with better formatting
    const doc = new jsPDF();
    
    // Set fonts for ATS compatibility
    doc.setFont('helvetica');
    
    // Page dimensions
    const pageWidth = doc.internal.pageSize.width;
    const pageHeight = doc.internal.pageSize.height;
    const margin = 20;
    const contentWidth = pageWidth - 2 * margin;
    let yPosition = margin;
    
    // Helper function to add new page if needed
    const checkPageBreak = (requiredHeight: number) => {
      if (yPosition + requiredHeight > pageHeight - margin) {
        doc.addPage();
        yPosition = margin;
      }
    };
    
    // Helper function to add section header with better spacing
    const addSectionHeader = (title: string) => {
      checkPageBreak(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text(title, margin, yPosition);
      yPosition += 8;
      return yPosition;
    };
    
    // Helper function to add horizontal line
    const addHorizontalLine = () => {
      checkPageBreak(4);
      doc.setDrawColor(200, 200, 200);
      doc.setLineWidth(0.5);
      doc.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 8;
      return yPosition;
    };
    
    // Helper function to add justified text with automatic line breaks
    const addJustifiedText = (text: string, fontSize: number = 11, fontStyle: string = 'normal') => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', fontStyle as any);
      const words = text.split(' ');
      const lines: string[] = [];
      let currentLine = '';
      
      // Build lines with proper word wrapping
      words.forEach(word => {
        const testLine = currentLine + (currentLine ? ' ' : '') + word;
        const testWidth = doc.getTextWidth(testLine);
        
        if (testWidth <= contentWidth) {
          currentLine = testLine;
        } else {
          if (currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            lines.push(word);
          }
        }
      });
      
      if (currentLine) {
        lines.push(currentLine);
      }
      
      const lineHeight = fontSize * 0.35;
      
      checkPageBreak(lines.length * lineHeight);
      
      // Render each line with proper justification
      lines.forEach((line: string, index: number) => {
        const isLastLine = index === lines.length - 1;
        const wordsInLine = line.split(' ');
        
        if (wordsInLine.length > 1 && !isLastLine) {
          // Justified text for multi-word lines (except last line)
          const totalWordsWidth = wordsInLine.reduce((sum, word) => sum + doc.getTextWidth(word), 0);
          const totalSpaces = wordsInLine.length - 1;
          const availableSpace = contentWidth - totalWordsWidth;
          const spaceWidth = availableSpace / totalSpaces;
          
          let xPos = margin;
          wordsInLine.forEach((word, wordIndex) => {
            doc.text(word, xPos, yPosition);
            xPos += doc.getTextWidth(word);
            if (wordIndex < wordsInLine.length - 1) {
              xPos += spaceWidth;
            }
          });
        } else {
          // Left-aligned for single words or last line
          doc.text(line, margin, yPosition);
        }
        
        yPosition += lineHeight;
      });
      
      return yPosition;
    };
    
    // Helper function to add text with automatic line breaks (left-aligned)
    const addText = (text: string, fontSize: number = 11, fontStyle: string = 'normal') => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', fontStyle as any);
      const lines = doc.splitTextToSize(text, contentWidth);
      const lineHeight = fontSize * 0.35;
      
      checkPageBreak(lines.length * lineHeight);
      
      lines.forEach((line: string) => {
        doc.text(line, margin, yPosition);
        yPosition += lineHeight;
      });
      
      return yPosition;
    };
    
    // Helper function to add bullet points with better formatting
    const addBulletPoint = (text: string, fontSize: number = 10) => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', 'normal');
      const bullet = '• ';
      const indent = 8;
      const bulletWidth = doc.getTextWidth(bullet);
      const availableWidth = contentWidth - indent;
      
      // Split text into words for proper wrapping
      const words = text.split(' ');
      const lines: string[] = [];
      let currentLine = '';
      
      words.forEach(word => {
        const testLine = currentLine + (currentLine ? ' ' : '') + word;
        const testWidth = doc.getTextWidth(testLine);
        
        if (testWidth <= availableWidth) {
          currentLine = testLine;
        } else {
          if (currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            lines.push(word);
          }
        }
      });
      
      if (currentLine) {
        lines.push(currentLine);
      }
      
      const lineHeight = fontSize * 0.35;
      
      checkPageBreak(lines.length * lineHeight);
      
      // Render each line with bullet on first line
      lines.forEach((line: string, index: number) => {
        if (index === 0) {
          // First line with bullet
          doc.text(bullet, margin, yPosition);
          doc.text(line, margin + bulletWidth, yPosition);
        } else {
          // Subsequent lines with indentation
          doc.text(line, margin + indent, yPosition);
        }
        yPosition += lineHeight;
      });
      
      return yPosition;
    };
    
    // HEADER SECTION
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('M. WAHYU HERIYANTO', margin, yPosition);
    yPosition += 8;
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.text('Procurement & E-Procurement Specialist', margin, yPosition);
    yPosition += 10;
    
    addHorizontalLine();
    
    // CONTACT INFORMATION
    addSectionHeader('CONTACT INFORMATION');
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    const contactInfo = [
      'Email: pandanca7@gmail.com',
      'Phone: +62 896-7200-3771',
      'Location: Jakarta, Indonesia',
      'LinkedIn: linkedin.com/in/wahyu-heriyanto'
    ];
    
    contactInfo.forEach(info => {
      doc.text(info, margin, yPosition);
      yPosition += 4;
    });
    
    yPosition += 6;
    
    addHorizontalLine();
    
    // PROFESSIONAL SUMMARY
    addSectionHeader('PROFESSIONAL SUMMARY');
    
    const summary = 'Procurement specialist dengan pengalaman lebih dari 7 tahun di bidang pengadaan barang dan jasa tidak langsung (Indirect Procurement). Memiliki keahlian dalam mengelola berbagai kategori seperti OPEX, Services, dan CAPEX. Dengan latar belakang pendidikan Teknik Informatika, saya menggabungkan pemahaman mendalam tentang proses procurement dengan kemampuan teknis dalam mengembangkan solusi otomasi. Terbukti mencapai efisiensi biaya 8-10% dan transparansi proses 100% melalui implementasi sistem e-Procurement.';
    
    yPosition = addJustifiedText(summary, 10, 'normal');
    yPosition += 4;
    
    addHorizontalLine();
    
    // CORE COMPETENCIES
    addSectionHeader('CORE COMPETENCIES');
    
    // Procurement & Sourcing
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Procurement & Sourcing:', margin, yPosition);
    yPosition += 4;
    
    const procurementSkills = [
      'Indirect Procurement & Strategic Sourcing',
      'Manajemen Kategori (OPEX, Services, CAPEX)',
      'Negosiasi Kontrak & Vendor Management',
      'Spend Analysis & Cost Optimization',
      'Tender Management & RFQ Process',
      'Compliance & Risk Management'
    ];
    
    procurementSkills.forEach(skill => {
      yPosition = addBulletPoint(skill, 9);
    });
    
    yPosition += 3;
    
    // Technical & Systems
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Technical & Systems:', margin, yPosition);
    yPosition += 4;
    
    const technicalSkills = [
      'Web Development (Node.js, React, PostgreSQL)',
      'E-Procurement System Design & Implementation',
      'Workflow Automation & Process Improvement',
      'ERP System Knowledge (SAP, Oracle, Odoo)',
      'Data Analysis & MS Excel (Pivot, VLOOKUP, Power Query)',
      'REST API Design & Database Architecture'
    ];
    
    technicalSkills.forEach(skill => {
      yPosition = addBulletPoint(skill, 9);
    });
    
    yPosition += 4;
    
    addHorizontalLine();
    
    // PROFESSIONAL EXPERIENCE
    addSectionHeader('PROFESSIONAL EXPERIENCE');
    
    // Section Head of Procurement
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('SECTION HEAD OF PROCUREMENT', margin, yPosition);
    yPosition += 5;
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.text('PT Televisi Transformasi Indonesia (Trans TV) | Jakarta | 2021 – Present', margin, yPosition);
    yPosition += 5;
    
    const headAchievements = [
      'Memimpin tim dan bertanggung jawab atas strategi pengadaan untuk kebutuhan tidak langsung perusahaan',
      'Melakukan negosiasi dan review kontrak, berhasil mencapai efisiensi biaya sekitar 8-10% pada beberapa kategori kunci',
      'Mengelola proses tender untuk proyek dan pengadaan jasa bernilai signifikan',
      'Menginisiasi pengembangan sistem E-Procurement internal untuk meningkatkan efisiensi dan transparansi proses',
      'Melakukan evaluasi dan pembinaan hubungan dengan vendor untuk memastikan kualitas layanan dan harga kompetitif',
      'Mengelola portfolio vendor senilai Rp 15-20 miliar per tahun dengan fokus pada efisiensi dan kepatuhan'
    ];
    
    headAchievements.forEach(achievement => {
      yPosition = addBulletPoint(achievement, 9);
    });
    
    yPosition += 3;
    
    // Procurement Supervisor
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('PROCUREMENT SUPERVISOR', margin, yPosition);
    yPosition += 5;
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.text('PT Televisi Transformasi Indonesia (Trans TV) | Jakarta | 2017 – 2021', margin, yPosition);
    yPosition += 5;
    
    yPosition = addBulletPoint('Mengelola proses pengadaan untuk kebutuhan operasional harian (OPEX) dan proyek produksi', 9);
    yPosition += 3;
    
    // Management Trainee
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('MANAGEMENT TRAINEE', margin, yPosition);
    yPosition += 5;
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.text('JCO Donut & Coffee | Jakarta | 2014 – 2016', margin, yPosition);
    yPosition += 5;
    
    const mtAchievements = [
      'Menjalani pelatihan manajemen di industri F&B, mencakup operasional outlet, kontrol inventaris, dan dasar-dasar rantai pasok',
      'Terlibat dalam proses pemesanan bahan baku di tingkat toko'
    ];
    
    mtAchievements.forEach(achievement => {
      yPosition = addBulletPoint(achievement, 9);
    });
    
    yPosition += 3;
    
    // Supervisor Area
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('SUPERVISOR AREA', margin, yPosition);
    yPosition += 5;
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.text('PT Matahari Department Store Tbk | Jakarta | 2012 – 2014', margin, yPosition);
    yPosition += 5;
    
    const supervisorAchievements = [
      'Bertanggung jawab atas manajemen inventaris dan display produk',
      'Berkoordinasi dengan pemasok untuk memastikan ketersediaan stok barang'
    ];
    
    supervisorAchievements.forEach(achievement => {
      yPosition = addBulletPoint(achievement, 9);
    });
    
    yPosition += 4;
    
    addHorizontalLine();
    
    // EDUCATION
    addSectionHeader('EDUCATION');
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('SARJANA TEKNIK INFORMATIKA (S.Kom)', margin, yPosition);
    yPosition += 5;
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.text('Universitas Teknologi Yogyakarta | Graduated 2011', margin, yPosition);
    yPosition += 5;
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text('GPA: 3.00 / 4.00', margin, yPosition);
    yPosition += 8;
    
    addHorizontalLine();
    
    // KEY ACHIEVEMENTS & RESULTS
    addSectionHeader('KEY ACHIEVEMENTS & RESULTS');
    
    // E-Procurement System Development
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('E-Procurement System Development (Trans TV)', margin, yPosition);
    yPosition += 5;
    
    const eprocAchievements = [
      'Mengembangkan platform e-Procurement berbasis web untuk mensentralisasi dan mengotomatisasi alur kerja pengadaan tidak langsung',
      'Fitur utama: Vendor Management, E-Tendering, Contract Management, Approval Workflow, Analytics & Reporting, API Integration',
      'Hasil: 8-10% efisiensi biaya, >40% pengurangan waktu siklus PR-PO, 100% transparansi audit digital'
    ];
    
    eprocAchievements.forEach(achievement => {
      yPosition = addBulletPoint(achievement, 9);
    });
    
    yPosition += 3;
    
    // Vendor Portfolio Management
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Vendor Portfolio Management', margin, yPosition);
    yPosition += 5;
    
    const vendorAchievements = [
      'Mengelola 50+ vendor dengan fokus pada performance evaluation dan cost optimization',
      'Portfolio value: Rp 15-20 miliar per tahun',
      'Mencapai efisiensi biaya melalui strategic sourcing dan contract negotiation'
    ];
    
    vendorAchievements.forEach(achievement => {
      yPosition = addBulletPoint(achievement, 9);
    });
    
    yPosition += 4;
    
    addHorizontalLine();
    
    // LANGUAGES
    addSectionHeader('LANGUAGES');
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('Indonesian (Native)', margin, yPosition);
    yPosition += 4;
    doc.text('English (Professional Working Proficiency)', margin, yPosition);
    
    // Save PDF
    doc.save('CV_M_Wahyu_Heriyanto.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Terjadi kesalahan saat mengunduh CV. Silakan coba lagi.');
    } finally {
      setIsDownloadingCV(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-xl font-bold text-blue-900">M. Wahyu Heriyanto</div>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'portfolio', 'skills', 'experience', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors hover:text-blue-600 ${activeSection === section ? 'text-blue-600 font-semibold' : 'text-gray-700'}`}
                >
                  {section === 'home' ? 'Beranda' : section === 'about' ? 'Tentang' : section === 'portfolio' ? 'Portfolio' : section === 'skills' ? 'Keahlian' : section === 'experience' ? 'Pengalaman' : 'Kontak'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <Avatar className="w-32 h-32 mx-auto mb-6 border-4 border-blue-200">
              <AvatarImage src="/profile.jpg" alt="M. Wahyu Heriyanto" />
              <AvatarFallback className="text-2xl bg-blue-600 text-white">WH</AvatarFallback>
            </Avatar>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              M. Wahyu Heriyanto
            </h1>
            <h2 className="text-2xl md:text-3xl text-blue-600 mb-6">
              Procurement & E-Procurement Specialist
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
              Transformasi proses pengadaan melalui strategi sourcing, otomasi sistem, dan manajemen vendor yang efisien. 
              7+ tahun pengalaman dalam mengoptimalkan procurement operations.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => scrollToSection('contact')}
            >
              <Phone className="mr-2 h-4 w-4" />
              Hubungi Saya Sekarang
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={downloadCV}
              disabled={isDownloadingCV}
            >
              {isDownloadingCV ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                  Generating PDF...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Download CV (PDF)
                </>
              )}
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: TrendingUp, label: 'Efisiensi Biaya', value: '8-10%' },
              { icon: Briefcase, label: 'Pengalaman', value: '7+ Tahun' },
              { icon: Users, label: 'Vendor Dikelola', value: '50+' },
              { icon: Award, label: 'Portfolio Value', value: 'Rp 15-20M' }
            ].map((stat, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm border-blue-100">
                <CardContent className="p-4 text-center">
                  <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Tentang Saya</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Card className="p-8">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-600">Ringkasan Profesional</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    Seorang praktisi procurement dengan pengalaman lebih dari 7 tahun di bidang pengadaan barang dan jasa tidak langsung (Indirect Procurement). 
                    Memiliki kemampuan dalam mengelola berbagai kategori seperti OPEX, Services, dan CAPEX.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Dengan latar belakang pendidikan Teknik Informatika (IPK: 3.00), saya memiliki minat dan kemampuan dalam melakukan perbaikan proses melalui otomasi, 
                    yang terbukti dengan inisiatif pengembangan sistem e-Procurement internal di Trans TV.
                  </p>
                  <div className="pt-4">
                    <Badge variant="secondary" className="mr-2 mb-2">Strategic Sourcing</Badge>
                    <Badge variant="secondary" className="mr-2 mb-2">Digital Transformation</Badge>
                    <Badge variant="secondary" className="mr-2 mb-2">Vendor Management</Badge>
                    <Badge variant="secondary" className="mr-2 mb-2">Process Automation</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-6">
              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-blue-600" />
                    Fokus Utama
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      'Mengoptimalkan proses procurement melalui digitalisasi',
                      'Mencapai efisiensi biaya melalui strategic sourcing',
                      'Meningkatkan transparansi dan compliance',
                      'Membangun hubungan vendor yang strategis'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="p-6">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-blue-600" />
                    Keunggulan Kompetitif
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">
                    Kombinasi unik antara keahlian procurement dan background teknologi informasi 
                    memungkinkan saya untuk menjadi bridge antara business requirements dan technical solutions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Portfolio</h2>
          
          <Card className="mb-8 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <CardTitle className="text-2xl">E-Procurement System Development</CardTitle>
              <CardDescription className="text-blue-100">
                PT Televisi Transformasi Indonesia (Trans TV) | 2021 - Present
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-red-600 mb-4">Tantangan Bisnis</h3>
                  <ul className="space-y-2">
                    {[
                      'Proses pengadaan manual yang lambat dan rentan human error',
                      'Data vendor dan kontrak tersebar, menyulitkan evaluasi',
                      'Kurangnya visibilitas dan transparansi atas total pengeluaran',
                      'Risiko kepatuhan (compliance) dan audit yang tinggi'
                    ].map((challenge, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-700">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-green-600 mb-4">Solusi yang Diimplementasikan</h3>
                  <p className="text-gray-700 mb-4">
                    Menginisiasi, merancang, dan mengembangkan platform e-Procurement berbasis web untuk 
                    mensentralisasi dan mengotomatisasi seluruh alur kerja pengadaan tidak langsung.
                  </p>
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <p className="text-sm text-green-800">
                      <strong>Tech Stack:</strong> Node.js, React, Database Management, REST API
                    </p>
                  </div>
                </div>
              </div>

              <Separator className="my-8" />

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-blue-600 mb-4">Fitur-Fitur Kunci Sistem</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { title: 'Manajemen Vendor', desc: 'Database terpusat untuk informasi vendor dan kinerja' },
                    { title: 'E-Tendering & RFQ', desc: 'Modul untuk membuat dan membandingkan penawaran online' },
                    { title: 'Manajemen Kontrak', desc: 'Repositori digital dengan notifikasi perpanjangan' },
                    { title: 'Workflow Automation', desc: 'Otomatisasi alur persetujuan PR/PO berjenjang' },
                    { title: 'Analitik & Pelaporan', desc: 'Dashboard visual untuk analisis pengeluaran real-time' },
                    { title: 'Integrasi API', desc: 'Validasi administrasi dan integrasi ERP/Akuntansi' }
                  ].map((feature, index) => (
                    <Card key={index} className="p-4 border-l-4 border-l-blue-500">
                      <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.desc}</p>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-blue-600 mb-4">Hasil Nyata & Dampak Bisnis</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { value: '8-10%', desc: 'Rata-rata Efisiensi Biaya per Tahun', icon: DollarSign },
                    { value: '>40%', desc: 'Pengurangan Waktu Siklus Proses', icon: Clock },
                    { value: '100%', desc: 'Transparansi & Jejak Audit Digital', icon: BarChart }
                  ].map((result, index) => (
                    <Card key={index} className="text-center p-6 bg-blue-50 border-blue-200">
                      <result.icon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-3xl font-bold text-blue-600 mb-2">{result.value}</div>
                      <div className="text-sm text-gray-700">{result.desc}</div>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Keahlian</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Procurement & Sourcing</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { skill: 'Indirect Procurement', level: 90 },
                    { skill: 'Strategic Sourcing', level: 85 },
                    { skill: 'Manajemen Kategori', level: 80 },
                    { skill: 'Negosiasi', level: 88 },
                    { skill: 'Manajemen Vendor', level: 85 },
                    { skill: 'Spend Analysis', level: 82 }
                  ].map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{item.skill}</span>
                        <span className="text-sm text-gray-500">{item.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Technical & Systems</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { skill: 'Node.js', level: 75 },
                    { skill: 'React', level: 70 },
                    { skill: 'E-Procurement Systems', level: 85 },
                    { skill: 'ERP Integration', level: 65 },
                    { skill: 'MS Excel (Advanced)', level: 90 },
                    { skill: 'Data Analysis', level: 78 }
                  ].map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">{item.skill}</span>
                        <span className="text-sm text-gray-500">{item.level}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${item.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Pengalaman Kerja</h2>
          <div className="space-y-8">
            {[
              {
                title: 'Sect. Head of Procurement',
                company: 'PT Televisi Transformasi Indonesia (Trans TV)',
                period: '2021 – Saat Ini',
                location: 'Jakarta',
                achievements: [
                  'Memimpin tim dan bertanggung jawab atas strategi pengadaan untuk kebutuhan tidak langsung perusahaan',
                  'Melakukan negosiasi dan review kontrak, berhasil mencapai efisiensi biaya sekitar 8-10% pada beberapa kategori kunci',
                  'Mengelola proses tender untuk proyek dan pengadaan jasa bernilai signifikan',
                  'Menginisiasi pengembangan sistem E-Procurement internal untuk meningkatkan efisiensi dan transparansi proses',
                  'Melakukan evaluasi dan pembinaan hubungan dengan vendor untuk memastikan kualitas layanan dan harga kompetitif',
                  'Mengelola portfolio vendor senilai Rp 15-20 miliar per tahun dengan fokus pada efisiensi dan kepatuhan'
                ]
              },
              {
                title: 'Procurement Supervisor',
                company: 'PT Televisi Transformasi Indonesia (Trans TV)',
                period: '2017 – 2021',
                location: 'Jakarta',
                achievements: [
                  'Mengelola proses pengadaan untuk kebutuhan operasional harian (OPEX) dan proyek produksi'
                ]
              },
              {
                title: 'Management Trainee',
                company: 'JCO Donut & Coffee',
                period: '2014 – 2016',
                location: 'Jakarta',
                achievements: [
                  'Menjalani pelatihan manajemen di industri F&B, mencakup operasional outlet, kontrol inventaris, dan dasar-dasar rantai pasok',
                  'Terlibat dalam proses pemesanan bahan baku di tingkat toko'
                ]
              },
              {
                title: 'Supervisor Area',
                company: 'PT Matahari Department Store Tbk',
                period: '2012 – 2014',
                location: 'Jakarta',
                achievements: [
                  'Bertanggung jawab atas manajemen inventaris dan display produk',
                  'Berkoordinasi dengan pemasok untuk memastikan ketersediaan stok barang'
                ]
              }
            ].map((job, index) => (
              <Card key={index} className="p-8 border-l-4 border-l-blue-500">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                    <p className="text-lg text-blue-600">{job.company}</p>
                    <p className="text-sm text-gray-500">{job.location} • {job.period}</p>
                  </div>
                  <Badge variant="outline" className="mt-2 md:mt-0">
                    {job.period.includes('Saat Ini') ? 'Current' : 'Previous'}
                  </Badge>
                </div>
                <ul className="space-y-2">
                  {job.achievements.map((achievement, achIndex) => (
                    <li key={achIndex} className="flex items-start gap-2">
                      <ChevronRight className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <Separator className="my-12" />

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Pendidikan</h3>
            <Card className="p-6 border-l-4 border-l-green-500">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start">
                <div>
                  <h4 className="text-xl font-semibold text-gray-900">Sarjana Teknik Informatika (S.Kom)</h4>
                  <p className="text-lg text-green-600">Universitas Teknologi Yogyakarta</p>
                  <p className="text-sm text-gray-500">Lulus 2011</p>
                </div>
                <div className="mt-2 md:mt-0">
                  <Badge variant="secondary" className="bg-green-100 text-green-800">
                    IPK: 3.00 dari 4.00
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">Kontak</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Mari Berkolaborasi</CardTitle>
                <CardDescription>
                  Saya siap membantu organisasi Anda dalam transformasi proses procurement dan implementasi solusi digital.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700">pandanca7@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700">+62 896-7200-3771</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700">linkedin.com/in/wahyuheriyanto</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Layanan Konsultasi:</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">Strategic Sourcing & Category Management</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">E-Procurement System Implementation</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700">Process Optimization & Automation</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-600">Hubungi Saya</CardTitle>
                <CardDescription>
                  Saya responsif dan siap untuk diskusi lebih lanjut mengenai kebutuhan procurement Anda.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  className="w-full bg-green-600 hover:bg-green-700"
                  onClick={() => window.open('https://wa.me/6289672003771', '_blank')}
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Chat via WhatsApp
                </Button>
                <Button 
                  className="w-full"
                  variant="outline"
                  onClick={() => window.open('mailto:pandanca7@gmail.com', '_blank')}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Kirim Email
                </Button>
                <Button 
                  className="w-full"
                  variant="outline"
                  onClick={downloadCV}
                  disabled={isDownloadingCV}
                >
                  {isDownloadingCV ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Download CV (PDF)
                    </>
                  )}
                </Button>
                
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800">
                    <strong>Response Time:</strong> Saya berkomitmen untuk merespons dalam waktu 24 jam pada hari kerja.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">M. Wahyu Heriyanto</h3>
          <p className="text-gray-400 mb-6">Procurement & E-Procurement Specialist</p>
          <div className="flex justify-center space-x-6 mb-8">
            <Button variant="ghost" size="sm" onClick={() => window.open('mailto:pandanca7@gmail.com', '_blank')}>
              <Mail className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => window.open('https://wa.me/6289672003771', '_blank')}>
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => window.open('https://linkedin.com/in/wahyuheriyanto', '_blank')}>
              <Linkedin className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-gray-500 text-sm">
            © 2024 M. Wahyu Heriyanto. All rights reserved. Built with Next.js & shadcn/ui.
          </p>
        </div>
      </footer>
    </div>
  );
}