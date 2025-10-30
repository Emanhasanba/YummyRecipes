import React, { useState, useEffect } from 'react';
import logo from '../assets/image_4.png';
import { FaBars, FaTimes } from 'react-icons/fa';
import Model from './Modal';
import InputForm from './InputForm';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const token = localStorage.getItem('token');
  const [isLogin, setIsLogin] = useState(!!token);

  useEffect(() => {
    setIsLogin(!!localStorage.getItem('token'));
  }, [token]);

  const checkLogin = () => {
    if (token) {
      // تسجيل الخروج بدون أي رسالة
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsLogin(false);
    } else {
      setLoginOpen(true);
    }
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeLogin = () => setLoginOpen(false);

 const handleProtectedRoute = (e) => {
  if (!isLogin) {
    e.preventDefault();   // لإيقاف الانتقال للرابط
    setLoginOpen(true);   // فتح مودال تسجيل الدخول
  }
};


  return (
    <>
      <header>
        <nav className="navbar">
          <div className="logo">
            <img src={logo} alt="logo" />
          </div>

          <div className="menu-icon" onClick={toggleMenu}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>

          <ul className={menuOpen ? 'nav-links active' : 'nav-links'}>
            <li>
              <button className="login-btn" onClick={checkLogin}>
                {isLogin ? 'تسجيل خروج' : 'تسجيل دخول'}
              </button>
            </li>
            <li><a href="/">الرئيسية</a></li>
<li onClick={handleProtectedRoute}>
  <a href={isLogin ? "/myRecipes" : "/"}>وصفاتي</a>
</li>
<li onClick={handleProtectedRoute}>
  <a href={isLogin ? "/myFavoriate" : "/"}>المفضلة</a>
</li>

            <li><a href="/contact">اتصل بنا</a></li>
          </ul>
        </nav>
      </header>

      {loginOpen && (
        <Model onClose={closeLogin}>
          <InputForm />
        </Model>
      )}
    </>
  );
}

export default Navbar;
