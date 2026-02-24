import { useState, FormEvent } from "react";
import SectionHeading from "./SectionHeading";
import { Github, Linkedin, Mail, Send } from "lucide-react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading title="Contact" subtitle="Let's connect and build something together" />
        <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-10">
          {/* Info */}
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              I'm always open to new opportunities, collaborations, and conversations. Feel free to reach out!
            </p>
            <div className="space-y-4">
              <a href="mailto:priyadharshini.p0210@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Mail size={18} /> priyadharshini.p0210@gmail.com
              </a>
              <a href="https://github.com/priya-perumal05" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Github size={18} /> github.com/priya-perumal05
              </a>
              <a href="https://www.linkedin.com/in/priyadharshini-p-b453842b2" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                <Linkedin size={18} /> LinkedIn Profile
              </a>
            </div>
          </div>

          {/* Form */}
          {submitted ? (
            <div className="flex items-center justify-center glass-card glow-border rounded-xl p-6">
              <p className="text-accent-foreground font-medium text-center">Thank you for reaching out! I'll get back to you soon. 🎉</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition"
              />
              <textarea
                required
                rows={4}
                placeholder="Your Message"
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition resize-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-medium shadow-neon hover:opacity-90 transition-opacity w-full justify-center"
              >
                <Send size={16} /> Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
