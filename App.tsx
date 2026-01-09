
import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Stethoscope, 
  UserPlus, 
  Phone, 
  Clock, 
  MapPin, 
  Mail, 
  ChevronRight, 
  Activity, 
  Users, 
  ShieldCheck,
  Star,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
interface Service {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface Testimonial {
  id: number;
  name: string;
  feedback: string;
  location: string;
}

// --- Components ---

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="bg-medical-blue p-2 rounded-lg">
              <Heart className="text-white w-6 h-6" />
            </div>
            <span className={`font-bold text-xl tracking-tight hidden sm:block ${scrolled ? 'text-medical-darkBlue' : 'text-slate-800'}`}>
              SHRILAKSHMI <span className="text-medical-green font-normal">CLINIC</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium transition-colors hover:text-medical-blue ${scrolled ? 'text-slate-600' : 'text-slate-800'}`}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="#contact" 
                className="bg-medical-blue text-white px-5 py-2 rounded-full text-sm font-bold hover:bg-medical-darkBlue transition-all transform hover:scale-105"
              >
                Book Now
              </a>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-800 hover:text-medical-blue p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden absolute w-full bg-white shadow-xl transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-medical-lightGreen hover:text-medical-blue"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-medical-lightGreen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:flex lg:items-center">
          <div className="lg:w-1/2 space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm text-medical-darkBlue font-medium text-sm animate-bounce">
              <ShieldCheck className="w-4 h-4 text-medical-green" />
              <span>Compassionate Care in Pondicherry</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              SHRILAKSHMI CLINIC <br />
              <span className="text-medical-blue">& Home Health Care</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-lg">
              Providing professional medical assistance, nursing care, and doctor consultations in the comfort of your own home. Your health is our priority.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:+919876543210" className="flex items-center justify-center gap-2 bg-medical-blue text-white px-8 py-4 rounded-xl font-bold hover:bg-medical-darkBlue transition-all shadow-lg hover:shadow-xl">
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a href="#contact" className="flex items-center justify-center gap-2 bg-white text-medical-darkBlue border-2 border-medical-blue px-8 py-4 rounded-xl font-bold hover:bg-medical-lightGreen transition-all">
                Book Appointment
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1576765608524-0a672901e8d4?auto=format&fit=crop&q=80&w=800" 
                alt="Healthcare Professional"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 hidden sm:flex">
              <div className="bg-medical-green/10 p-3 rounded-full">
                <Activity className="text-medical-green w-8 h-8" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Active Support</p>
                <p className="text-lg font-bold text-slate-900">24/7 Care Services</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-medical-blue font-bold uppercase tracking-wider mb-2">About Us</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900">Your Trusted Healthcare Partner</h3>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img 
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" 
              alt="Medical Team"
              className="rounded-3xl shadow-lg"
            />
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <p className="text-lg text-slate-600">
              Shrilakshmi Clinic and Home Health Care Services has been a beacon of hope and healing in Pondicherry for years. We specialize in bridging the gap between clinical excellence and home comfort.
            </p>
            <div className="space-y-4">
              <div className="flex gap-4 p-4 rounded-2xl bg-medical-lightGreen">
                <div className="bg-white p-2 rounded-lg shadow-sm h-fit">
                  <Star className="text-yellow-500 w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Our Mission</h4>
                  <p className="text-slate-600">To provide accessible, high-quality medical care that respects the dignity and independence of every patient.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-2xl bg-medical-lightGreen">
                <div className="bg-white p-2 rounded-lg shadow-sm h-fit">
                  <Heart className="text-medical-blue w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Our Vision</h4>
                  <p className="text-slate-600">To be the leading provider of personalized home health services recognized for our compassionate and professional team.</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-3xl font-extrabold text-medical-blue">10+</p>
                <p className="text-sm font-medium text-slate-500 uppercase">Years Exp</p>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-3xl font-extrabold text-medical-green">2k+</p>
                <p className="text-sm font-medium text-slate-500 uppercase">Patients Served</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: 'Home Nursing Care',
      description: 'Professional nursing services including wound dressing, medication, and IV administration.',
      icon: <Stethoscope className="w-8 h-8" />
    },
    {
      id: 2,
      title: 'Elderly Care',
      description: 'Dedicated support for senior citizens to ensure they live a healthy and dignified life.',
      icon: <Users className="w-8 h-8" />
    },
    {
      id: 3,
      title: 'Doctor Home Visit',
      description: 'Avoid the queue. Our qualified doctors will visit your home for consultation.',
      icon: <UserPlus className="w-8 h-8" />
    },
    {
      id: 4,
      title: 'Physiotherapy',
      description: 'Rehabilitation and physical therapy sessions conducted by experts at your home.',
      icon: <Activity className="w-8 h-8" />
    },
    {
      id: 5,
      title: 'Medical Assistance',
      description: 'Assistance with daily activities, hygiene, and monitoring vital signs.',
      icon: <Heart className="w-8 h-8" />
    },
    {
      id: 6,
      title: '24/7 Care Support',
      description: 'Round-the-clock emergency medical support and care for critical patients.',
      icon: <Clock className="w-8 h-8" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-medical-blue font-bold uppercase tracking-wider mb-2">Our Services</h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-slate-900">Specialized Home Health Care</h3>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-medical-blue/30 transition-all group"
            >
              <div className="bg-medical-lightGreen text-medical-blue w-16 h-16 flex items-center justify-center rounded-2xl mb-6 group-hover:bg-medical-blue group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#contact" className="inline-flex items-center text-medical-blue font-bold group-hover:gap-2 transition-all">
                Learn More <ChevronRight className="w-4 h-4 ml-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      id: 1,
      name: "Rajesh Kumar",
      feedback: "The home nursing care provided for my mother was exceptional. The staff is professional and very empathetic.",
      location: "Lawspet, Pondicherry"
    },
    {
      id: 2,
      name: "Meena Swaminathan",
      feedback: "Doctor home visits are a lifesaver. Shrilakshmi Clinic makes healthcare so accessible and stress-free.",
      location: "Heritage Town"
    },
    {
      id: 3,
      name: "Anita V.",
      feedback: "Best elderly care service in Pondicherry. They truly treat the patients like their own family members.",
      location: "Auroville area"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-medical-blue font-bold uppercase tracking-wider mb-2">Testimonials</h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-16">What Our Patients Say</h3>
        
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div key={rev.id} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col items-center">
              <div className="flex text-yellow-500 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="text-slate-600 italic mb-6">"{rev.feedback}"</p>
              <div className="mt-auto">
                <h4 className="font-bold text-slate-900">{rev.name}</h4>
                <p className="text-sm text-slate-500">{rev.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent. We will contact you shortly.");
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-medical-lightGreen/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <h2 className="text-medical-blue font-bold uppercase tracking-wider mb-2">Contact Us</h2>
              <h3 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">Get In Touch</h3>
              <p className="text-slate-600">Have questions about our services or want to book an appointment? Fill out the form or call us directly.</p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <MapPin className="text-medical-blue w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Address</h4>
                  <p className="text-slate-600 text-sm">Main Road, Pondicherry, India - 605001</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Phone className="text-medical-blue w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Phone</h4>
                  <p className="text-slate-600 text-sm">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Mail className="text-medical-blue w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email</h4>
                  <p className="text-slate-600 text-sm">info@shrilakshmiclinic.com</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-lg border-4 border-white h-64 sm:h-80">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124933.39955745238!2d79.73489377484554!3d11.93388965934526!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5361ab8e49cf3f%3A0x6c323c4f0b79366!2sPuducherry%2C%20India!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
              ></iframe>
            </div>
          </div>

          <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl">
            <h4 className="text-2xl font-bold text-slate-900 mb-8 text-center">Book an Appointment</h4>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-medical-blue outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 00000 00000"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-medical-blue outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-medical-blue outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea 
                  rows={4} 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-medical-blue outline-none transition-all resize-none"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-medical-blue text-white py-4 rounded-xl font-bold text-lg hover:bg-medical-darkBlue transition-all shadow-lg hover:shadow-xl active:scale-95"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-medical-blue p-2 rounded-lg">
                <Heart className="text-white w-6 h-6" />
              </div>
              <span className="font-bold text-2xl tracking-tight">
                SHRILAKSHMI <span className="text-medical-blue font-normal">CLINIC</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Professional home health care services in Pondicherry. Bringing medical excellence to your doorstep with compassion and care.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-lg mb-6">Quick Links</h5>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-medical-blue transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-medical-blue transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-medical-blue transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-medical-blue transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-lg mb-6">Support</h5>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-medical-blue transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">24/7 Helpline</a></li>
              <li><a href="#" className="hover:text-medical-blue transition-colors">FAQs</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Shrilakshmi Clinic and Home Health Care Services. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="hover:text-white"><i className="fab fa-twitter"></i></a>
            <a href="#" className="hover:text-white"><i className="fab fa-instagram"></i></a>
            <a href="#" className="hover:text-white"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
