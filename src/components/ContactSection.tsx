import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSubmitted(false);

    try {
      const backendUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const response = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000); // Hide success after 5s
      } else {
        setError(data.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      setError("Network error. Please make sure the backend is running.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Let's Work <span className="text-gradient">Together.</span>
        </motion.h2>
        <p className="text-center text-muted-foreground max-w-xl mx-auto mb-16">
          I'm currently available for freelance projects and open to full-time opportunities. If you have a project or creative brief, I'd love to hear about it.
        </p>

        <div className="grid lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
            {[
              { icon: Mail, label: "ss2776579@gmail.com", href: "mailto:ss2776579@gmail.com" },
              { icon: Phone, label: "+91-6202719761", href: "tel:+916202719761" },
              { icon: MapPin, label: " Rajrappa project CCl Ramgarh, Jharkhand, India", href: "#" },
            ].map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition group">
                <span className="p-3 rounded-lg border border-border group-hover:border-primary group-hover:text-primary transition-colors">
                  <Icon size={20} />
                </span>
                {label}
              </a>
            ))}

            <div className="flex gap-4 pt-4">
              {[
                { icon: Github, href: "https://github.com/Rj1127" },
                { icon: Linkedin, href: "https://linkedin.com/in/sumit-sahu-3a0477339" },
                { icon: Mail, href: "mailto:ss2776579@gmail.com" },
              ].map(({ icon: Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg border border-border hover:border-primary hover:text-primary text-muted-foreground transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 space-y-5"
          >
            {(["name", "email"] as const).map((f) => (
              <input
                key={f}
                type={f === "email" ? "email" : "text"}
                required
                disabled={submitting}
                placeholder={f === "name" ? "Your Name" : "Your Email"}
                value={form[f]}
                onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition disabled:opacity-50"
              />
            ))}
            <textarea
              required
              disabled={submitting}
              placeholder="Your Message"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition resize-none disabled:opacity-50"
            />

            {error && (
              <div className="text-red-400 text-sm flex items-center justify-center gap-2">
                <AlertCircle size={16} /> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || submitted}
              className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition teal-glow disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <><Loader2 className="animate-spin" size={18} /> Sending...</>
              ) : submitted ? (
                <><CheckCircle size={18} /> Message Sent!</>
              ) : (
                <><Send size={18} /> Send Message</>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
