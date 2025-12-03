import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';

export default function Footer() {
  return (
    <footer className="bg-custom-brown text-black py-4 px-6 lg:px-32 text-sm">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center justify-center lg:justify-start w-full lg:w-1/3">
          <img
            src="../assets/images/logo.png"
            alt="Logo"
            className="h-10 object-contain"
          />
        </div>

        {/* Centre Link */}
        <div className="w-full lg:w-1/3 text-center">
          <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
        </div>

        {/* Social Icons */}
        <div className="w-full lg:w-1/3 flex justify-center lg:justify-end space-x-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebookF className="text-lg hover:text-primary transition" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="text-lg hover:text-primary transition" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn className="text-lg hover:text-primary transition" />
          </a>
          <a href="https://x.com" target="_blank" rel="noopener noreferrer">
            <FaXTwitter className="text-lg hover:text-primary transition" />
          </a>
        </div>
      </div>
    </footer>
  );
}
