"use client";

import RevealText from "../../components/RevealText";
import { Mail, Send } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const isFormValid = formData.name && formData.email && formData.phone && formData.message;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isFormValid) {
      window.location.href = `mailto:contact@jasgfx.com?subject=New Project from ${formData.name}&body=${formData.message} %0D%0A%0D%0AContact: ${formData.phone} | ${formData.email}`;
    }
  };

  return (
    <div className="min-h-screen pt-32 px-6 max-w-7xl mx-auto flex flex-col gap-24 pb-32">
      {/* Main Heading */}
      <div className="text-center">
        <RevealText 
          text="Let's make something." 
          type="word" 
          className="font-display text-5xl md:text-7xl font-bold text-[var(--text-color)] justify-center" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Direct Contact Section */}
        <div className="flex flex-col gap-12">
          <h2 className="font-display text-4xl text-[var(--accent)] font-bold">Slide Into Our Inbox</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col items-start gap-4 p-8 bg-[var(--secondary)] rounded-2xl">
              <Mail className="w-8 h-8 text-[var(--primary)]" />
              <div>
                <h3 className="font-sans text-xl font-bold text-white mb-2">Email Us</h3>
                <a href="mailto:contact@jasgfx.com" className="text-[var(--accent)] hover:underline">contact@jasgfx.com</a>
              </div>
            </div>
            
            <div className="flex flex-col items-start gap-4 p-8 bg-[var(--secondary)] rounded-2xl">
              <div className="w-8 h-8 rounded-full border-2 border-[var(--primary)] flex items-center justify-center font-bold text-[var(--primary)] text-xs">
                IG
              </div>
              <div>
                <h3 className="font-sans text-xl font-bold text-white mb-2">DM Me</h3>
                <a href="https://instagram.com/jasgfx" target="_blank" rel="noreferrer" className="text-[var(--accent)] hover:underline">@jasgfx</a>
              </div>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-[#110d0f] p-10 rounded-3xl border border-white/10 shadow-2xl">
          <h2 className="font-display text-3xl text-white font-bold mb-8">GOT A PROJECT!</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <input 
              type="text" 
              placeholder="Enter your full name." 
              className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-[var(--accent)] transition-colors font-sans text-white"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
            <input 
              type="email" 
              placeholder="Enter your email address." 
              className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-[var(--accent)] transition-colors font-sans text-white"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
            <input 
              type="tel" 
              placeholder="Enter your phone number." 
              className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-[var(--accent)] transition-colors font-sans text-white"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
            <textarea 
              placeholder="Your message!!" 
              rows={4}
              className="bg-transparent border-b border-white/20 py-3 outline-none focus:border-[var(--accent)] transition-colors font-sans text-white resize-none"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
            
            <button 
              type="submit" 
              disabled={!isFormValid}
              className={`flex items-center justify-center gap-2 py-4 rounded-full font-bold text-lg transition-all duration-300 ${isFormValid ? 'bg-[var(--accent)] text-black hover:scale-105 cursor-pointer hoverable' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}
            >
              Contact Us <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
