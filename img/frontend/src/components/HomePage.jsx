import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Mail, Github, Linkedin, Gamepad2, Sword, Shield, Zap, Star } from "lucide-react";
import { mockData } from "../data/mock";
import AnimatedBackground from "./AnimatedBackground";

const HomePage = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [data, setData] = useState(mockData);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Simulate data loading
    setTimeout(() => {
      setData(mockData);
    }, 500);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  const handleSkillClick = (skill) => {
    if (skill === "Gaming") {
      window.open("https://drive.google.com/drive/my-drive?hl=tr", "_blank");
    } else if (skill === "Teknoloji") {
      setIsModalOpen(true);
    }
    // Eğlence için henüz bir işlem yok
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden">
      <AnimatedBackground />
      
      {/* Header/Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-blue-800/30">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <nav className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Yavuz Kurt
            </div>
            <div className="flex space-x-6">
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection("home")}
                className={`hover:text-blue-400 transition-colors ${activeSection === "home" ? "text-blue-400" : "text-white"}`}
              >
                Ana Sayfa
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection("about")}
                className={`hover:text-blue-400 transition-colors ${activeSection === "about" ? "text-blue-400" : "text-white"}`}
              >
                Hakkımda
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection("games")}
                className={`hover:text-blue-400 transition-colors ${activeSection === "games" ? "text-blue-400" : "text-white"}`}
              >
                Oyunlar
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection("contact")}
                className={`hover:text-blue-400 transition-colors ${activeSection === "contact" ? "text-blue-400" : "text-white"}`}
              >
                İletişim
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
        <div className="text-center z-10 max-w-4xl mx-auto px-6">
          <div className="animate-fade-in-up">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Yavuz Kurt
            </h1>
            <p className="text-xl md:text-2xl text-blue-200 mb-8 max-w-2xl mx-auto leading-relaxed">
              {data.hero.subtitle}
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {data.hero.skills.map((skill, index) => (
                <Badge 
                  key={index}
                  variant="secondary" 
                  className={`bg-blue-800/30 text-blue-200 border-blue-600/50 px-4 py-2 text-sm hover:bg-blue-700/40 transition-colors ${
                    skill === "Gaming" || skill === "Teknoloji" ? "cursor-pointer" : "cursor-default"
                  }`}
                  onClick={() => handleSkillClick(skill)}
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <Button 
              size="lg" 
              onClick={() => scrollToSection("about")}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Beni Keşfet
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center py-20 relative">
        <div className="max-w-4xl mx-auto px-6 z-10">
          <Card className="bg-slate-800/50 backdrop-blur-md border-blue-800/30 shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl font-bold text-white mb-4">
                Hakkımda
              </CardTitle>
              <Separator className="bg-blue-600/50 my-6" />
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-8">
                <div className="text-2xl text-blue-200 font-light leading-relaxed">
                  {data.about.greeting}
                </div>
                <div className="text-lg text-slate-300 leading-relaxed max-w-3xl mx-auto">
                  {data.about.description}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                  {data.about.highlights.map((highlight, index) => (
                    <Card key={index} className="bg-blue-900/20 border-blue-700/30 hover:bg-blue-800/30 transition-colors">
                      <CardContent className="p-6 text-center">
                        <div className="text-blue-400 mb-3">
                          {highlight.icon === "gamepad" && <Gamepad2 className="w-8 h-8 mx-auto" />}
                          {highlight.icon === "sword" && <Sword className="w-8 h-8 mx-auto" />}
                          {highlight.icon === "zap" && <Zap className="w-8 h-8 mx-auto" />}
                        </div>
                        <h3 className="text-white font-semibold mb-2">{highlight.title}</h3>
                        <p className="text-slate-400 text-sm">{highlight.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Games Section */}
      <section id="games" className="min-h-screen flex items-center justify-center py-20 relative">
        <div className="max-w-4xl mx-auto px-6 z-10">
          <Card className="bg-slate-800/50 backdrop-blur-md border-blue-800/30 shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl font-bold text-white mb-4">
                Oyunlar
              </CardTitle>
              <Separator className="bg-blue-600/50 my-6" />
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {data.games.map((game, index) => (
                  <Card key={index} className="bg-blue-900/20 border-blue-700/30 hover:bg-blue-800/30 transition-all duration-200 hover:scale-105">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-4">
                        <div className="text-blue-400 mr-3">
                          {game.icon === "gamepad" && <Gamepad2 className="w-6 h-6" />}
                          {game.icon === "sword" && <Sword className="w-6 h-6" />}
                          {game.icon === "shield" && <Shield className="w-6 h-6" />}
                          {game.icon === "star" && <Star className="w-6 h-6" />}
                        </div>
                        <h3 className="text-white font-bold text-xl">{game.name}</h3>
                      </div>
                      <p className="text-slate-300 mb-4">{game.description}</p>
                      <Button 
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        onClick={() => {
                          // Will be replaced with actual link later
                          alert(`${game.name} linkini ekleyeceğiz!`);
                        }}
                      >
                        Oyna
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <div className="text-center mt-8">
                <p className="text-slate-400 mb-4">Daha fazla oyun için bağlantını paylaş!</p>
                <Button 
                  variant="outline"
                  className="border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white"
                  onClick={() => {
                    window.open("https://www.instagram.com/yavuz.krt06?igsh=MW5vdXQyaW5laDE0eQ%3D%3D", "_blank");
                  }}
                >
                  Link Ekle
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center py-20 relative">
        <div className="max-w-4xl mx-auto px-6 z-10">
          <Card className="bg-slate-800/50 backdrop-blur-md border-blue-800/30 shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-4xl font-bold text-white mb-4">
                İletişim
              </CardTitle>
              <Separator className="bg-blue-600/50 my-6" />
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-8">
                <p className="text-xl text-blue-200">
                  Benimle iletişime geçmek ister misin?
                </p>
                <div className="flex justify-center space-x-6">
                  {data.contact.social.map((social, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="lg"
                      className="border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white transition-all duration-200 hover:scale-110"
                      onClick={() => {
                        // Will be replaced with actual links later
                        alert(`${social.name} profilini açacağız!`);
                      }}
                    >
                      {social.icon === "mail" && <Mail className="w-5 h-5 mr-2" />}
                      {social.icon === "github" && <Github className="w-5 h-5 mr-2" />}
                      {social.icon === "linkedin" && <Linkedin className="w-5 h-5 mr-2" />}
                      {social.name}
                    </Button>
                  ))}
                </div>
                <div className="text-slate-400">
                  <p>Email: {data.contact.email}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Technology Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-slate-800 border border-blue-800/50 rounded-lg p-8 max-w-md w-full mx-4 relative shadow-2xl">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="text-2xl font-bold text-blue-400 text-center mb-8">Teknoloji Bağlantıları</h2>
            <div className="flex flex-col gap-4">
              <Button 
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 text-lg font-semibold"
                onClick={() => {
                  window.open("https://discord.gg/pxygVF7R", "_blank");
                  setIsModalOpen(false);
                }}
              >
                Discord
              </Button>
              <Button 
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white py-3 text-lg font-semibold"
                onClick={() => {
                  window.open("https://www.instagram.com/yavuz.krt06?igsh=MW5vdXQyaW5laDE0eQ%3D%3D", "_blank");
                  setIsModalOpen(false);
                }}
              >
                Instagram
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;