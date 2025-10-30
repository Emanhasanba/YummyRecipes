import React from 'react';
import image_2 from '../assets/image_3.jpg';
import "../App.css";
import AllRecipes from "../components/AllRecipes";
import { useNavigate } from 'react-router-dom';
import Model from "../components/Modal";  // تأكدي من المسار
import InputForm from "../components/InputForm"; // تأكدي من المسار
import { useState } from 'react';

function Home() {
  const [isOpen, setIsOpen] = useState(false); // ✅ هذا هو loginOpen
  const navigate = useNavigate();

  const addRecipies = () => {
    let token = localStorage.getItem("token");
    if(token){
      navigate("/addRecipe");
    } else {
      setIsOpen(true);
    }
  };

  const closeLogin = () => setIsOpen(false); // ✅ الدالة لإغلاق المودال

  return (
    <div>
      <section className='home'>
        <div className="left">
          <h1>شارك وصفتك المفضلة مع العالم</h1>
          <p>هل لديك وصفة مميزة ...</p>
          <button onClick={addRecipies}>شارك وصفتك</button>
        </div>

        <div className="right"> 
          <img src={image_2} width="350px" height="350px"/>
        </div>
      </section>

      <div className='bg'>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path fill="#ffa451" fillOpacity="1" d="M0,160 C360,320 1080,0 1440,160 L1440,320 L0,320 Z"></path>
        </svg>
      </div>

      {isOpen && (
        <Model onClose={closeLogin}>
          <InputForm />
        </Model>
      )}

      <AllRecipes />
    </div>
  );
}

export default Home;
