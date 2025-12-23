import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-teal-900 text-teal-100 mt-20">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-white mb-3">VedicCare</h2>
          <p className="text-sm leading-relaxed">
            VedicCare is an Ayurvedic telemedicine platform connecting patients
            with licensed doctors through secure video, voice, and chat
            consultations.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:underline">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/doctors" className="hover:underline">
                Find Doctors
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:underline">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:underline">
                Health Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact Support
              </Link>
            </li>
          </ul>
        </div>

        {/* For Doctors */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            For Doctors
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/signup" className="hover:underline">
                Join as Doctor
              </Link>
            </li>
            <li>
              <Link to="/login" className="hover:underline">
                Doctor Login
              </Link>
            </li>
            <li>
              <span className="text-teal-200">
                License verification required
              </span>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">
            Contact Us
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Email: support@vediccare.in</li>
            <li>Phone: +91 9XXXX XXXXX</li>
            <li>Hours: Mon – Sat (9AM – 7PM)</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-teal-700">
        <div className="container py-4 flex flex-col md:flex-row justify-between text-sm">
          <p>
            © {new Date().getFullYear()} VedicCare. All rights reserved.
          </p>
          <p className="text-teal-300">
            Medical information is not a substitute for professional advice.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
