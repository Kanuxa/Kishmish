import React, { useState, useEffect } from "react";
import {
  Briefcase,
  Users,
  Search,
  Star,
  ArrowRight,
  CheckCircle,
  Play,
  Menu,
  X,
  MapPin,
  Clock,
  TrendingUp,
  Shield,
  Zap,
  Globe,
  MessageSquare,
  Award,
  Target,
  Heart,
  Eye,
  ChevronDown,
  Send,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const stats = [
    { number: "50,000+", label: "Aktiv İşçi", icon: Users },
    { number: "15,000+", label: "Şirkət", icon: Briefcase },
    { number: "100,000+", label: "Tamamlanmış İş", icon: CheckCircle },
    { number: "4.9/5", label: "Müştəri Məmnunluğu", icon: Star },
  ];

  const features = [
    {
      icon: Search,
      title: "Ağıllı Axtarış",
      description:
        "AI ilə təkmilləşdirilmiş axtarış sistemi sayəsində ən uyğun işləri və işçiləri tapın.",
      color: "from-emerald-400 to-green-600",
    },
    {
      icon: Shield,
      title: "Təhlükəsiz Ödənişlər",
      description:
        "Escrow sistemi ilə təhlükəsiz ödəniş prosesi və 100% zəmanətli əməliyyatlar.",
      color: "from-blue-400 to-cyan-600",
    },
    {
      icon: Zap,
      title: "Sürətli Başlama",
      description:
        "5 dəqiqə ərzində profil yaradın və işə başlayın. Sadə və sürətli qeydiyyat prosesi.",
      color: "from-purple-400 to-indigo-600",
    },
    {
      icon: Globe,
      title: "Qlobal Şəbəkə",
      description:
        "Dünya üzrə müxtəlif ölkələrdən işçilər və şirkətlərlə əlaqə qurun.",
      color: "from-orange-400 to-red-600",
    },
    {
      icon: MessageSquare,
      title: "Real-time Ünsiyyət",
      description:
        "Daxili mesajlaşma sistemi ilə müştərilərinizle rahat və təhlükəsiz ünsiyyət.",
      color: "from-teal-400 to-green-600",
    },
    {
      icon: Award,
      title: "Keyfiyyət Təminatı",
      description:
        "Reytinq və rəy sistemi ilə yalnız keyfiyyətli işçi və müştərilər.",
      color: "from-pink-400 to-rose-600",
    },
  ];

  const testimonials = [
    {
      name: "Əli Məmmədov",
      role: "IT Direktor",
      company: "TechCorp",
      image: "👨‍💼",
      rating: 5,
      text: "Kishmish sayəsində ən yaxşı developerleri tapdım. Platformanın keyfiyyəti və xidməti əladır!",
    },
    {
      name: "Leyla Həsənova",
      role: "Freelance Designer",
      image: "👩‍🎨",
      rating: 5,
      text: "Bu platforma həyatımı dəyişdi. Artıq sabit gəlirim var və sevdiyim işi edirəm.",
    },
    {
      name: "Rəşad Quliyev",
      role: "Startup Founder",
      image: "👨‍💻",
      rating: 5,
      text: "Startup-ım üçün mükəmməl komanda topladım. Kishmish-in AI axtarışı çox güclüdür.",
    },
  ];

  const pricing = [
    {
      name: "Başlanğıc",
      price: "Pulsuz",
      description: "Yeni başlayanlar üçün",
      features: [
        "5 layihə müraciəti",
        "Əsas profil",
        "Əsas dəstək",
        "Əsas analitika",
      ],
      color: "border-gray-200",
      textColor: "text-gray-900",
      popular: false,
    },
    {
      name: "Pro",
      price: "₼49",
      period: "/ay",
      description: "Peşəkar işçilər üçün",
      features: [
        "Limitsiz müraciət",
        "Premium profil",
        "Prioritet dəstək",
        "Detallı analitika",
        "Video müsahibə",
        "Portfolio showcase",
      ],
      color: "border-green-500 ring-2 ring-green-500",
      textColor: "text-green-700",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Fərdi",
      description: "Böyük şirkətlər üçün",
      features: [
        "Bütün Pro xüsusiyyətlər",
        "Komanda idarəetməsi",
        "API giriş",
        "Fərdi dəstək",
        "SLA zəmanəti",
        "Whitelabel həll",
      ],
      color: "border-blue-500",
      textColor: "text-blue-700",
      popular: false,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/90 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center font-bold text-xl text-white shadow-lg">
                K
              </div>
              <span
                className={`ml-3 text-2xl font-bold transition-colors ${
                  isScrolled ? "text-gray-900" : "text-white"
                }`}
              >
                Kishmish
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className={`transition-colors hover:text-green-600 ${
                  isScrolled ? "text-gray-700" : "text-gray-100"
                }`}
              >
                Xüsusiyyətlər
              </a>
              <a
                href="#how-it-works"
                className={`transition-colors hover:text-green-600 ${
                  isScrolled ? "text-gray-700" : "text-gray-100"
                }`}
              >
                Necə işləyir
              </a>
              <a
                href="#pricing"
                className={`transition-colors hover:text-green-600 ${
                  isScrolled ? "text-gray-700" : "text-gray-100"
                }`}
              >
                Qiymətlər
              </a>
              <a
                href="#contact"
                className={`transition-colors hover:text-green-600 ${
                  isScrolled ? "text-gray-700" : "text-gray-100"
                }`}
              >
                Əlaqə
              </a>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => navigate("/login")}
                className={`transition-colors hover:text-green-600 ${
                  isScrolled ? "text-gray-700" : "text-gray-100"
                }`}
              >
                Daxil ol
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Qeydiyyat
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? "text-gray-900" : "text-white"
              }`}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-white shadow-xl border-t">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="px-4 py-6 space-y-4">
            <a
              href="#features"
              className="block text-gray-700 hover:text-green-600"
            >
              Xüsusiyyətlər
            </a>
            <a
              href="#how-it-works"
              className="block text-gray-700 hover:text-green-600"
            >
              Necə işləyir
            </a>
            <a
              href="#pricing"
              className="block text-gray-700 hover:text-green-600"
            >
              Qiymətlər
            </a>
            <a
              href="#contact"
              className="block text-gray-700 hover:text-green-600"
            >
              Əlaqə
            </a>
            <div className="border-t pt-4 space-y-3">
              <button
                onClick={() => navigate("/login")}
                className="block w-full text-left text-gray-700"
              >
                Daxil ol
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="w-full bg-green-600 text-white py-2 rounded-lg"
              >
                Qeydiyyat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-pulse"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Azərbaycanın
              <span className="block bg-gradient-to-r from-green-400 via-emerald-500 to-cyan-600 bg-clip-text text-transparent">
                İş Platforması
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              İstədiyiniz işi tapın və ya mükəmməl işçi axtarın. Minglərlə
              peşəkar və şirkət artıq Kishmish-də! AI-powered matching və
              real-time collaboration.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <button className="group bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all transform hover:scale-105 shadow-2xl hover:shadow-green-500/25 flex items-center gap-3">
                <Briefcase className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                İş axtarıram
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="group border-2 border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all transform hover:scale-105 flex items-center gap-3">
                <Users className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                İşçi axtarıram
              </button>
            </div>

            {/* Hero Video/Demo */}
            <div className="relative max-w-4xl mx-auto">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <button className="group w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all transform hover:scale-110">
                    <Play className="w-8 h-8 ml-1 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Niyə <span className="text-green-600">Kishmish</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ən müasir texnologiyalar və istifadəçi təcrübəsi ilə işinizi daha
              asan edin
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
                >
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 group-hover:scale-110 transition-transform shadow-lg`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Necə <span className="text-blue-600">İşləyir</span>?
            </h2>
            <p className="text-xl text-gray-600">3 sadə addımda işə başlayın</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connection Lines */}
            <div className="hidden md:block absolute top-23 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 rounded-full"></div>

            {[
              {
                step: "01",
                title: "Profil Yaradın",
                description:
                  "Bir neçə dəqiqə ərzində profesional profil yaradın və bacarıqlarınızı əlavə edin.",
                icon: Target,
                color: "from-green-400 to-emerald-600",
              },
              {
                step: "02",
                title: "İş Tapın / Elan verin",
                description:
                  "AI-powered axtarış ilə uyğun işləri tapın və ya öz işinizi elan edin.",
                icon: Search,
                color: "from-blue-400 to-cyan-600",
              },
              {
                step: "03",
                title: "İşbirliyi Edin",
                description:
                  "Təhlükəsiz platforma üzərində işbirliyi edin və ödənişlərinizi alın.",
                icon: Heart,
                color: "from-purple-400 to-pink-600",
              },
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative text-center">
                  <div
                    className={`inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} mb-6 shadow-2xl`}
                  >
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Müştəri <span className="text-green-600">Rəyləri</span>
            </h2>
            <p className="text-xl text-gray-600">
              Minlərlə məmnun istifadəçimizin səsi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 text-3xl rounded-full bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center mr-4">
                    {testimonial.image}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600">{testimonial.role}</p>
                    <p className="text-green-600 font-medium">
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.text}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sadə <span className="text-blue-600">Qiymətlər</span>
            </h2>
            <p className="text-xl text-gray-600">
              Ehtiyacınıza uyğun planı seçin
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-2 ${
                  plan.color
                } ${plan.popular ? "transform scale-105" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      Ən Populyar
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className={`text-2xl font-bold mb-2 ${plan.textColor}`}>
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-5xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-gray-600 ml-1">{plan.period}</span>
                    )}
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-2xl font-semibold transition-all transform hover:scale-105 ${
                    plan.popular
                      ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 shadow-lg"
                      : "border-2 border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {plan.name === "Enterprise" ? "Əlaqə saxlayın" : "Başlayın"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            İndiyə <span className="text-yellow-300">Qoşulun</span>!
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Minlərlə peşəkar Kishmish ailəsinin bir parçası olun və karyeranızı
            növbəti səviyyəyə aparın.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <div className="flex items-center text-lg">
              <CheckCircle className="w-6 h-6 mr-2 text-yellow-300" />
              Pulsuz qeydiyyat
            </div>
            <div className="flex items-center text-lg">
              <CheckCircle className="w-6 h-6 mr-2 text-yellow-300" />
              Kredit kartı lazım deyil
            </div>
            <div className="flex items-center text-lg">
              <CheckCircle className="w-6 h-6 mr-2 text-yellow-300" />
              Dərhal başlayın
            </div>
          </div>

          <button className="group bg-white text-green-600 px-12 py-4 rounded-2xl text-xl font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-2xl flex items-center gap-3 mx-auto">
            İndiyə qoşulun
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center font-bold text-xl text-white">
                  K
                </div>
                <span className="ml-3 text-3xl font-bold text-white">
                  Kishmish
                </span>
              </div>
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Azərbaycanın ən böyük iş platforması. Minglərlə peşəkar və
                şirkət arasında körpü rolunu oynayırıq.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                >
                  🐦
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                >
                  💼
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6">
                Sürətli Keçidlər
              </h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    İş axtarın
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    İşçi axtarın
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Kategoriyalar
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Freelancer ol
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-white font-bold text-lg mb-6">Dəstək</h3>
              <ul className="space-y-4">
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Yardım Mərkəzi
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Əlaqə
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Qaydalar
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    Gizlilik
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-green-400 transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="border-t border-gray-800 pt-12 mt-12">
            <div className="flex flex-col lg:flex-row items-center justify-between">
              <div className="mb-6 lg:mb-0">
                <h3 className="text-white font-bold text-xl mb-2">
                  Xəbər bülleteni
                </h3>
                <p className="text-gray-400">
                  Ən son iş imkanları və xəbərlərdən xəbərdar olun
                </p>
              </div>
              <div className="flex w-full lg:w-auto">
                <input
                  type="email"
                  placeholder="Email ünvanınız"
                  className="flex-1 lg:w-80 px-6 py-3 rounded-l-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-r-xl hover:from-green-600 hover:to-emerald-700 transition-all flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Abunə ol
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 mt-12 flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2024 Kishmish. Bütün hüquqlar qorunur.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <span className="text-gray-400">🇦🇿 Azərbaycan</span>
              <span className="text-gray-400">•</span>
              <a href="#" className="hover:text-green-400 transition-colors">
                Şərtlər
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                Gizlilik
              </a>
              <a href="#" className="hover:text-green-400 transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-40">
        <button className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-full shadow-2xl hover:shadow-green-500/25 hover:scale-110 transition-all flex items-center justify-center group">
          <MessageSquare className="w-8 h-8 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      {/* Scroll to Top Button */}
      <div className="fixed bottom-8 left-8 z-40">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-12 h-12 bg-gray-900/80 backdrop-blur-sm text-white rounded-full shadow-xl hover:bg-gray-800 transition-all flex items-center justify-center opacity-75 hover:opacity-100"
        >
          <ChevronDown className="w-6 h-6 transform rotate-180" />
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
