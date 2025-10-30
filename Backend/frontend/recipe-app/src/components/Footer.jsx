import React from 'react';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <p className="shiny-text">© {new Date().getFullYear()} موقعك المميز</p>
      </div>
      <div className="footer-center">
        <p className="shiny-text">جميع الحقوق محفوظة</p>
      </div>
      <div className="footer-right">
        <div className="social">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaTwitter /></a>
          <a href="#"><FaInstagram /></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
