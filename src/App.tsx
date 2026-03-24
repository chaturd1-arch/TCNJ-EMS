import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, 
  ShieldAlert, 
  HeartPulse, 
  Users, 
  GraduationCap, 
  Clock, 
  MapPin, 
  Mail, 
  Menu,
  X,
  ChevronRight,
  Ambulance,
  Stethoscope,
  CalendarDays
} from 'lucide-react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';

const StarOfLife = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M14 2H10V6.31L6.26 4.15L4.26 7.61L8 9.77L4.26 11.93L6.26 15.39L10 13.23V17.54H14V13.23L17.74 15.39L19.74 11.93L16 9.77L19.74 7.61L17.74 4.15L14 6.31V2Z" />
  </svg>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Join Us', id: 'join' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-tcnj-gold selection:text-tcnj-blue-dark">
      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-2 px-4 text-center text-sm font-medium flex items-center justify-center gap-2 z-50 relative">
        <ShieldAlert className="w-4 h-4" />
        <span>For Medical Emergencies on Campus, Call Campus Police: <a href="tel:911" className="font-bold underline">911</a> or <a href="tel:6097712345" className="font-bold underline">(609) 771-2345</a></span>
      </div>

      {/* Navigation */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white shadow-md py-3' : 'bg-white/95 backdrop-blur-sm py-5'
        } mt-[36px]`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
            <div className="relative flex items-center justify-center w-10 h-10 bg-tcnj-blue rounded-full border-2 border-tcnj-gold shadow-sm">
              <StarOfLife className="w-6 h-6 text-tcnj-gold" />
            </div>
            <div>
              <h1 className="font-bold text-xl leading-none text-tcnj-blue">TCNJ EMS</h1>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">Emergency Medical Services</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-sm font-medium text-foreground/80 hover:text-tcnj-blue transition-colors"
              >
                {link.name}
              </button>
            ))}
            <Button className="bg-tcnj-gold text-tcnj-blue-dark hover:bg-tcnj-gold-light font-semibold">
              Support Us
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-white border-t shadow-lg py-4 px-4 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-left text-lg font-medium py-2 border-b border-muted"
              >
                {link.name}
              </button>
            ))}
            <Button className="bg-tcnj-gold text-tcnj-blue-dark hover:bg-tcnj-gold-light font-semibold w-full mt-2">
              Support Us
            </Button>
          </motion.div>
        )}
      </header>

      <main className="pt-[100px]">
        {/* Hero Section */}
        <section id="home" className="relative pt-20 pb-32 md:pt-32 md:pb-48 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-tcnj-blue/90 mix-blend-multiply z-10" />
            <img 
              src="https://picsum.photos/seed/medical-team/1920/1080" 
              alt="TCNJ EMS Quick Response Team" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-20 text-white">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-tcnj-gold animate-pulse" />
                Students Serving Students Since 1993
              </div>
              <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                TCNJ Emergency <br/><span className="text-tcnj-gold">Medical Services</span>
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl leading-relaxed">
                A student-run, volunteer organization providing emergency medical care to The College of New Jersey community, Monday-Saturday from 7PM to 7AM.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-tcnj-gold text-tcnj-blue-dark hover:bg-tcnj-gold-light font-bold text-lg h-14 px-8" onClick={() => scrollToSection('join')}>
                  Join Our Team
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 hover:text-white font-semibold text-lg h-14 px-8" onClick={() => scrollToSection('services')}>
                  Our Services
                </Button>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative bottom wave */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent z-20" />
        </section>

        {/* About Section */}
        <section id="about" className="py-20 md:py-32 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-tcnj-blue font-bold tracking-wider uppercase text-sm mb-2">About Us</h3>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Dedicated to the Health and Safety of Our Campus</h2>
                <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                  TCNJ EMS is a fully student-run, volunteer organization that provides emergency medical services exclusively to The College of New Jersey campus. 
                </p>
                <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                  Our members are certified Emergency Medical Technicians (EMTs) and CPR-certified first responders who balance rigorous academic schedules with their commitment to serving the community. We operate as a Quick Response Team (QRT), arriving on scene before the ambulance to provide immediate care for 911 calls on campus.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-tcnj-blue/10 p-3 rounded-lg text-tcnj-blue">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Nightly Coverage</h4>
                      <p className="text-sm text-muted-foreground">Mon-Sat, 7PM - 7AM</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-tcnj-gold/20 p-3 rounded-lg text-tcnj-gold-light">
                      <Users className="w-6 h-6 text-tcnj-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Student Run</h4>
                      <p className="text-sm text-muted-foreground">100% volunteer members</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://picsum.photos/seed/tcnjems/800/600" 
                    alt="TCNJ EMS Team" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-muted max-w-xs">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="bg-tcnj-gold p-2 rounded-full text-tcnj-blue-dark">
                      <ShieldAlert className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-xl">Quick Response Team</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">State-licensed Basic Life Support QRT serving the TCNJ campus.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 md:py-32 bg-muted/50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h3 className="text-tcnj-blue font-bold tracking-wider uppercase text-sm mb-2">Our Services</h3>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">What We Do</h2>
              <p className="text-muted-foreground text-lg">
                Beyond emergency response, we provide a variety of services to ensure the safety and preparedness of the TCNJ community.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white">
                <CardHeader>
                  <div className="bg-tcnj-blue/10 w-14 h-14 rounded-xl flex items-center justify-center text-tcnj-blue mb-4">
                    <HeartPulse className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl">Emergency Response</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    We provide emergency medical response to all 911 medical calls on the TCNJ campus Monday-Saturday from 7PM to 7AM, operating as a Quick Response Team (QRT) to provide immediate care before the ambulance arrives.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white">
                <CardHeader>
                  <div className="bg-tcnj-gold/20 w-14 h-14 rounded-xl flex items-center justify-center text-tcnj-gold mb-4">
                    <CalendarDays className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl">Event Standbys</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    Our crews provide dedicated medical standby coverage for campus events, including concerts, athletic games, club sports, and large gatherings.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white">
                <CardHeader>
                  <div className="bg-tcnj-blue/10 w-14 h-14 rounded-xl flex items-center justify-center text-tcnj-blue mb-4">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <CardTitle className="text-2xl">CPR & First Aid</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    We offer regular American Heart Association CPR/AED and First Aid certification classes for students, faculty, and staff throughout the semester.
                  </p>
                  <Button variant="link" className="px-0 mt-4 text-tcnj-blue font-semibold group">
                    View Upcoming Classes <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Join Us Section */}
        <section id="join" className="py-20 md:py-32 bg-tcnj-blue text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-tcnj-gold font-bold tracking-wider uppercase text-sm mb-2">Join The Team</h3>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">Become a Member or Shadow</h2>
                <p className="text-white/80 text-lg mb-8 leading-relaxed">
                  Whether you're already a certified EMT or just interested in learning more about emergency medicine, there's a place for you at TCNJ EMS.
                </p>
                
                <div className="space-y-6 mb-10">
                  <div className="flex gap-4">
                    <div className="mt-1 bg-white/20 p-2 rounded-full h-fit">
                      <Stethoscope className="w-5 h-5 text-tcnj-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">Full Members</h4>
                      <p className="text-white/70">For current NJ EMTs or those with reciprocity. Respond to emergencies, treat patients, and become a vital part of campus safety.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="mt-1 bg-white/20 p-2 rounded-full h-fit">
                      <Users className="w-5 h-5 text-tcnj-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">Shadow Program</h4>
                      <p className="text-white/70">Not an EMT yet? Our shadow program lets you respond alongside our crews to observe, learn, and see if EMS is right for you.</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-tcnj-gold text-tcnj-blue-dark hover:bg-tcnj-gold-light font-bold">
                    Apply Now
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white">
                    Learn More
                  </Button>
                </div>
              </div>
              
              <div className="hidden md:block relative">
                <div className="absolute inset-0 bg-tcnj-gold rounded-2xl transform rotate-3 scale-105 opacity-20" />
                <img 
                  src="https://picsum.photos/seed/medical/600/800" 
                  alt="EMS Training" 
                  className="rounded-2xl relative z-10 shadow-2xl object-cover w-full h-[600px]"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 md:py-32 bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h3 className="text-tcnj-blue font-bold tracking-wider uppercase text-sm mb-2">Get In Touch</h3>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Contact Us</h2>
              <p className="text-muted-foreground text-lg">
                Have questions about our services, joining the squad, or CPR classes? Reach out to us.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="text-center hover:border-tcnj-blue transition-colors">
                <CardContent className="pt-8">
                  <div className="mx-auto bg-tcnj-blue/10 w-16 h-16 rounded-full flex items-center justify-center text-tcnj-blue mb-6">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">Location</h3>
                  <p className="text-muted-foreground">
                    The College of New Jersey<br />
                    2000 Pennington Road<br />
                    Ewing, NJ 08628
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:border-tcnj-blue transition-colors">
                <CardContent className="pt-8">
                  <div className="mx-auto bg-tcnj-blue/10 w-16 h-16 rounded-full flex items-center justify-center text-tcnj-blue mb-6">
                    <Mail className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">Email</h3>
                  <p className="text-muted-foreground mb-2">
                    General Inquiries:
                  </p>
                  <a href="mailto:tcnjems@tcnj.edu" className="text-tcnj-blue font-semibold hover:underline">
                    tcnjems@tcnj.edu
                  </a>
                </CardContent>
              </Card>

              <Card className="text-center hover:border-tcnj-blue transition-colors">
                <CardContent className="pt-8">
                  <div className="mx-auto bg-tcnj-blue/10 w-16 h-16 rounded-full flex items-center justify-center text-tcnj-blue mb-6">
                    <Phone className="w-8 h-8" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">Emergency</h3>
                  <p className="text-muted-foreground mb-2">
                    Campus Police (24/7):
                  </p>
                  <a href="tel:6097712345" className="text-tcnj-blue font-semibold hover:underline text-lg">
                    (609) 771-2345
                  </a>
                  <p className="text-sm text-red-600 font-bold mt-2">Or Dial 911</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-tcnj-blue-dark text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <StarOfLife className="w-6 h-6 text-tcnj-gold" />
                <h2 className="font-bold text-xl">TCNJ EMS</h2>
              </div>
              <p className="text-white/70 max-w-md mb-6">
                A student-run, volunteer organization providing nightly emergency medical care to The College of New Jersey community since 1993.
              </p>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4 text-tcnj-gold">Quick Links</h3>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToSection('home')} className="text-white/70 hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => scrollToSection('about')} className="text-white/70 hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => scrollToSection('services')} className="text-white/70 hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => scrollToSection('join')} className="text-white/70 hover:text-white transition-colors">Join Us</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4 text-tcnj-gold">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">CPR Classes</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">Member Login</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">Campus Police</a></li>
                <li><a href="#" className="text-white/70 hover:text-white transition-colors">Student Health Services</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-white/50 text-sm">
            <p>&copy; {new Date().getFullYear()} TCNJ Emergency Medical Services. All rights reserved.</p>
            <p className="mt-2 md:mt-0">The College of New Jersey</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

