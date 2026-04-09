import ReCAPTCHA from "react-google-recaptcha";
import { useRef } from "react";
import { motion } from 'framer-motion';
import { Github, Globe, Linkedin, LucideIcon, Mail, MapPin, Phone, Send } from 'lucide-react';
import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../constants';
export const Contact: React.FC = () => {

  const secret = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

  const { personal_info } = PORTFOLIO_DATA;

  const recaptchaRef = useRef<ReCAPTCHA>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [responseMessage, setResponseMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponseMessage('');

    if (!captchaToken) {
      setResponseMessage("Please verify the captcha.");
      return;
    }


    try {
      const fakeToken = "test-token";

      const response = await fetch('https://api.pixnzip.com/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          token: captchaToken,
        }),
      });

      const result = await response.text();
      setResponseMessage(result);

      if (response.ok) {
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      }
    } catch (error) {
      setResponseMessage('Failed to send message.');
    } finally {
      setLoading(false);
    }

  };


  type SocialItem = {
    name: string;
    url: string;
    Icon: LucideIcon;
  };

  const iconMap = {
    github: Github,
    linkedin: Linkedin,
    portfolio: Globe,
  };

  const socialArray: SocialItem[] = Object.entries(
    PORTFOLIO_DATA.social_links
  ).map(([key, url]) => ({
    name: key,
    url,
    Icon: iconMap[key as keyof typeof iconMap],
  }));

  return (
    <section id="contact" className="py-24 px-6 md:px-24 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Get in <span className="text-gradient">Touch</span></h2>
            <p className="text-lg text-gray-400 mb-12 leading-relaxed">
              Have a project in mind or just want to say hi? Feel free to reach out. I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-blue-400">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">Email Me</p>
                  <a href={`mailto:${personal_info.email}`} className="text-xl font-medium hover:text-blue-400 transition-colors">
                    {personal_info.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-purple-400">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">Call Me</p>
                  <a href={`tel:${personal_info.phone}`} className="text-xl font-medium hover:text-purple-400 transition-colors">
                    {personal_info.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center text-green-400">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-widest">Location</p>
                  <p className="text-xl font-medium">{personal_info.location}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              {socialArray.map(({ name, url, Icon }) => (
                <motion.a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5 }}
                  className="w-12 h-12 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[2rem]"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <textarea
                rows={5}
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-blue-500 focus:outline-none resize-none"
              />

              <span style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                <ReCAPTCHA sitekey={secret} onChange={(token) => setCaptchaToken(token)}
                  ref={recaptchaRef}
                />
              </span>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
              >
                {loading ? 'Sending...' : 'Send Message'}
                <Send size={18} />
              </button>

              {responseMessage && (
                <p className="text-center text-sm text-green-400 mt-4">
                  {responseMessage}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
