import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="py-10 border-t border-border">
    <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <p>© 2025 Sumit Kumar. All rights reserved.</p>
      <div className="flex gap-4">
        {[
          { icon: Github, href: "https://github.com/Rj1127" },
          { icon: Linkedin, href: "https://linkedin.com/in/sumit-sahu-3a0477339" },
          { icon: Mail, href: "mailto:ss2776579@gmail.com" },
        ].map(({ icon: Icon, href }) => (
          <a key={href} href={href} target="_blank" rel="noreferrer" className="hover:text-primary transition">
            <Icon size={18} />
          </a>
        ))}
      </div>
      <p>Built with React + Framer Motion</p>
    </div>
  </footer>
);

export default Footer;
