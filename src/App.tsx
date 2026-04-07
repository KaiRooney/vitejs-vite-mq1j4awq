import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Star,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

export default function KCNailsWebsite() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');

  const services = [
    {
      name: 'Signature Manicure',
      price: '$35+',
      desc: 'Classic cuticle care, shaping, massage, and polish.',
    },
    {
      name: 'Luxury Spa Pedicure',
      price: '$55+',
      desc: 'Exfoliation, mask, hot towel wrap, and flawless polish.',
    },
    {
      name: 'Gel Enhancements',
      price: '$65+',
      desc: 'Durable, high-shine gel polish built for longevity.',
    },
    {
      name: 'Acrylic Full Set',
      price: '$75+',
      desc: 'Custom length and shape with premium acrylic powder.',
    },
    {
      name: 'Custom Nail Art',
      price: '$15+',
      desc: 'Hand-painted designs, chrome, or crystal accents.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      text: '"The most relaxing experience. My gel manicure lasted 3 weeks without a single chip!"',
      rating: 5,
    },
    {
      name: 'Jessica T.',
      text: '"Absolutely stunning nail art. The studio is incredibly clean, beautiful, and the staff is so sweet."',
      rating: 5,
    },
    {
      name: 'Emily R.',
      text: '"I finally found my forever nail salon. The attention to detail here is unmatched."',
      rating: 5,
    },
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      setTimeout(() => setFormStatus('idle'), 4000);
    }, 1000);
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-gray-800 font-sans selection:bg-pink-200 selection:text-pink-900">
      {/* Navigation */}
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-serif text-2xl tracking-widest text-[#D4AF37]">
                KC <span className="text-pink-300">NAILS</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {['Services', 'Gallery', 'About', 'Testimonials'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm uppercase tracking-widest text-gray-500 hover:text-pink-400 transition-colors"
                >
                  {item}
                </a>
              ))}
              <a
                href="#book"
                className="bg-pink-100 text-pink-700 px-6 py-2 rounded-full text-sm uppercase tracking-wider font-medium hover:bg-pink-200 transition-all"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-pink-100 overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col items-center">
                {['Services', 'Gallery', 'About', 'Testimonials'].map(
                  (item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-pink-400"
                    >
                      {item}
                    </a>
                  )
                )}
                <a
                  href="#book"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mt-4 w-full text-center bg-pink-100 text-pink-700 px-6 py-3 rounded-full font-medium"
                >
                  Book Appointment
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex items-center justify-center min-h-[90vh]">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-[#FFF8F0] to-white -z-10" />

        {/* Decorative background shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-pink-100/50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-100/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="text-pink-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4"
          >
            Welcome to luxury
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif text-gray-900 mb-6 leading-tight"
          >
            Elevate Your <br />
            <span className="italic text-pink-300">Nail Experience</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 max-w-2xl mx-auto text-lg text-gray-500 font-light mb-10"
          >
            Where impeccable hygiene meets modern artistry. Indulge in premium
            treatments designed for the modern muse.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <a
              href="#book"
              className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-gray-800 transition-all shadow-xl shadow-gray-200"
            >
              Book Appointment <ChevronRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-gray-900">
              Curated Services
            </h2>
            <div className="w-16 h-1 bg-pink-200 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: index * 0.1 },
                  },
                }}
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2rem] border border-pink-50 bg-[#FAFAFA] hover:shadow-xl hover:shadow-pink-100/50 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-serif text-gray-900 group-hover:text-pink-400 transition-colors">
                    {service.name}
                  </h3>
                  <span className="text-[#D4AF37] font-medium bg-yellow-50 px-3 py-1 rounded-full text-sm">
                    {service.price}
                  </span>
                </div>
                <p className="text-gray-500 font-light leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-[#FFF8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif mb-4 text-gray-900">
                The Gallery
              </h2>
              <div className="w-16 h-1 bg-pink-200 rounded-full" />
            </div>
            <a
              href="#"
              className="hidden md:flex items-center gap-2 text-pink-500 hover:text-pink-600"
            >
              Follow @KCNails <Instagram size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.03 }}
                className="aspect-square bg-gray-200 rounded-2xl overflow-hidden relative group"
              >
                <div className="absolute inset-0 bg-gray-900/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <Instagram className="text-white drop-shadow-md" size={32} />
                </div>
                {/* Placeholders for actual nail images */}
                <img
                  src={`https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=400&h=400&sig=${item}`}
                  alt="Nail Art Design"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-[3rem] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=800"
                  alt="KC Nails Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-xl border border-pink-50 hidden md:block">
                <p className="font-serif text-3xl text-pink-400 mb-1">100%</p>
                <p className="text-xs uppercase tracking-widest text-gray-500">
                  Hospital Grade
                  <br />
                  Sanitation
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-serif mb-6 text-gray-900">
                More than just a manicure.
              </h2>
              <p className="text-gray-500 font-light text-lg mb-8 leading-relaxed">
                At KC Nails, we believe self-care should be uncompromised. Our
                studio is designed as a sanctuary of relaxation, utilizing only
                premium, non-toxic products.
              </p>
              <ul className="space-y-4">
                {[
                  'Single-use files & buffers',
                  'Medical-grade autoclave sterilization',
                  'Vegan & Cruelty-free polish options',
                  'Personalized color consultations',
                ].map((point, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2
                      className="text-pink-300 shrink-0"
                      size={20}
                    />
                    <span className="font-light">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-pink-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-gray-900">
              Client Love
            </h2>
            <div className="w-16 h-1 bg-pink-200 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((test, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-10 rounded-[2rem] shadow-sm border border-pink-50"
              >
                <div className="flex gap-1 mb-6 text-[#D4AF37]">
                  {[...Array(test.rating)].map((_, index) => (
                    <Star key={index} size={16} className="fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 italic font-light leading-relaxed mb-6">
                  {test.text}
                </p>
                <p className="font-medium text-gray-900 text-sm uppercase tracking-wider">
                  — {test.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Booking */}
      <section id="book" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#FFF8F0] rounded-[3rem] overflow-hidden shadow-sm border border-pink-50 grid lg:grid-cols-2">
            {/* Contact Info */}
            <div className="p-12 lg:p-16 bg-pink-100/50">
              <h2 className="text-3xl font-serif mb-8 text-gray-900">
                Visit the Studio
              </h2>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4 text-gray-600">
                  <MapPin className="text-pink-400 shrink-0 mt-1" />
                  <p className="font-light">
                    123 Beauty Blvd, Suite 200
                    <br />
                    Los Angeles, CA 90001
                  </p>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <Phone className="text-pink-400 shrink-0" />
                  <p className="font-light">(310) 555-0198</p>
                </div>
                <div className="flex items-center gap-4 text-gray-600">
                  <Mail className="text-pink-400 shrink-0" />
                  <p className="font-light">hello@kcnails.com</p>
                </div>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-widest text-gray-900 font-medium mb-4">
                  Hours
                </h3>
                <div className="space-y-2 text-gray-500 font-light text-sm">
                  <p className="flex justify-between">
                    <span>Mon - Fri</span> <span>9:00 AM - 7:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Saturday</span> <span>10:00 AM - 6:00 PM</span>
                  </p>
                  <p className="flex justify-between">
                    <span>Sunday</span> <span>Closed</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="p-12 lg:p-16 bg-white relative">
              <h2 className="text-3xl font-serif mb-8 text-gray-900">
                Request Appointment
              </h2>

              {formStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 p-12 text-center rounded-[3rem]"
                >
                  <CheckCircle2 size={60} className="text-green-400 mb-4" />
                  <h3 className="text-2xl font-serif text-gray-900 mb-2">
                    Request Received!
                  </h3>
                  <p className="text-gray-500 font-light">
                    We will contact you shortly to confirm your booking.
                  </p>
                </motion.div>
              ) : null}

              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                      First Name
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-[#FAFAFA] border-transparent focus:border-pink-200 focus:bg-white focus:ring-0 rounded-xl px-4 py-3 text-gray-700 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                      Last Name
                    </label>
                    <input
                      required
                      type="text"
                      className="w-full bg-[#FAFAFA] border-transparent focus:border-pink-200 focus:bg-white focus:ring-0 rounded-xl px-4 py-3 text-gray-700 transition-all outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                    Email or Phone
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full bg-[#FAFAFA] border-transparent focus:border-pink-200 focus:bg-white focus:ring-0 rounded-xl px-4 py-3 text-gray-700 transition-all outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                    Service Needed
                  </label>
                  <select
                    required
                    className="w-full bg-[#FAFAFA] border-transparent focus:border-pink-200 focus:bg-white focus:ring-0 rounded-xl px-4 py-3 text-gray-700 transition-all outline-none appearance-none cursor-pointer"
                  >
                    <option value="" disabled selected>
                      Select a service
                    </option>
                    {services.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Preferred date, nail condition, or art ideas..."
                    className="w-full bg-[#FAFAFA] border-transparent focus:border-pink-200 focus:bg-white focus:ring-0 rounded-xl px-4 py-3 text-gray-700 transition-all outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formStatus === 'submitting'}
                  className="w-full bg-gray-900 text-white py-4 rounded-xl text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition-all disabled:opacity-70"
                >
                  {formStatus === 'submitting'
                    ? 'Sending...'
                    : 'Submit Request'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-pink-50 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="font-serif text-3xl tracking-widest text-[#D4AF37] mb-8">
            KC <span className="text-pink-300">NAILS</span>
          </div>

          <div className="flex gap-6 mb-12">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 hover:bg-pink-100 transition-colors"
            >
              <Instagram size={18} />
            </a>
            {/* Add more social icons as needed */}
          </div>

          <p className="text-sm text-gray-400 font-light tracking-wide">
            &copy; {new Date().getFullYear()} KC Nails Studio. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
