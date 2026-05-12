import { useState } from 'react';
import { contactDetails, socialLinks, site } from '@/data/portfolio';
import { contactIcons, socialIcons } from '@/components/icons';
import { Reveal } from '@/components/common/Reveal';
import { RiArrowRightUpLine, RiSendPlaneFill, RiCheckboxCircleFill, RiErrorWarningFill } from 'react-icons/ri';
import { FaSpinner } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: "4834ec51-e544-4218-b52c-348c5463bf70", // User will replace this
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: `Portfolio Inquiry from ${formData.name}`,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus('success');
        setFormData(initialForm);
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Side: Contact Info */}
          <div className="space-y-12">
            <Reveal>
              <h2 className="text-4xl lg:text-6xl font-black mb-6">Let&apos;s <span className="text-gradient">Connect.</span></h2>
              <p className="text-text-muted text-lg max-w-md">
                Have a project in mind? Looking for a dedicated full-stack developer? Feel free to reach out.
              </p>
            </Reveal>

            <div className="grid gap-6">
              {contactDetails.map((detail, i) => {
                const Icon = contactIcons[detail.icon];
                return (
                  <Reveal key={detail.label} delay={i * 0.1}>
                    <motion.a
                      href={detail.href}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-6 premium-glass p-6 rounded-3xl border border-white/10 group"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-2xl group-hover:bg-primary group-hover:text-bg-main transition-colors duration-500">
                        <Icon />
                      </div>
                      <div>
                        <p className="text-xs font-mono text-text-muted uppercase tracking-widest mb-1">{detail.label}</p>
                        <p className="text-lg font-bold">{detail.value}</p>
                      </div>
                    </motion.a>
                  </Reveal>
                );
              })}
            </div>

            <div className="flex gap-4">
              {socialLinks.map((link, i) => {
                const Icon = socialIcons[link.icon];
                return (
                  <Reveal key={link.label} delay={0.3 + i * 0.1}>
                    <motion.a
                      href={link.href}
                      target="_blank"
                      whileHover={{ y: -5, scale: 1.1 }}
                      className="w-12 h-12 rounded-2xl premium-glass flex items-center justify-center text-xl text-text-muted hover:text-primary transition-colors border border-white/10"
                    >
                      <Icon />
                    </motion.a>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <Reveal delay={0.2} direction="right">
            <div className="premium-glass p-8 lg:p-12 rounded-[3rem] border border-white/10 relative">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-bg-main/80 backdrop-blur-md rounded-[3rem] z-20"
                  >
                    <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center text-5xl mb-6">
                      <RiCheckboxCircleFill />
                    </div>
                    <h3 className="text-2xl font-black mb-2">Message Sent!</h3>
                    <p className="text-text-muted">Thanks for reaching out. I'll get back to you soon.</p>
                    <button 
                      onClick={() => setStatus('idle')}
                      className="mt-8 text-sm font-bold text-primary hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-text-muted uppercase tracking-widest pl-2">Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          disabled={status === 'loading'}
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className="w-full bg-bg-main/50 border border-border focus:border-primary outline-none p-4 rounded-2xl transition-all disabled:opacity-50"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-text-muted uppercase tracking-widest pl-2">Email</label>
                        <input
                          type="email"
                          name="email"
                          required
                          disabled={status === 'loading'}
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Email Address"
                          className="w-full bg-bg-main/50 border border-border focus:border-primary outline-none p-4 rounded-2xl transition-all disabled:opacity-50"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-text-muted uppercase tracking-widest pl-2">Message</label>
                      <textarea
                        name="message"
                        required
                        disabled={status === 'loading'}
                        rows="5"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project..."
                        className="w-full bg-bg-main/50 border border-border focus:border-primary outline-none p-4 rounded-2xl transition-all resize-none disabled:opacity-50"
                      />
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-5 bg-primary text-bg-main font-black rounded-2xl shadow-neon flex items-center justify-center gap-3 text-lg disabled:opacity-70"
                    >
                      {status === 'loading' ? (
                        <>Sending... <FaSpinner className="animate-spin" /></>
                      ) : (
                        <>Send Message <RiSendPlaneFill /></>
                      )}
                    </motion.button>

                    {status === 'error' && (
                      <motion.p 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="text-rose-500 text-sm flex items-center gap-2 justify-center"
                      >
                        <RiErrorWarningFill /> Something went wrong. Please try again.
                      </motion.p>
                    )}
                  </form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}



