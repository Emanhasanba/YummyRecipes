import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import axios from 'axios'; // ✅ استيراد axios
import { HiHeart } from "react-icons/hi";




function AllRecipes() {
      const [recipes, setRecipes] = useState([]); // ✅ قبل return
      useEffect(()=>{
        axios.get("http://localhost:5000/recipe")
        .then(response=>{
            setRecipes(response.data)
        })
         .catch(err => console.error(err));

      },[])

      

  return (
     <div className='recipes_container'>
      <h2>كل الوصفات</h2>
      <div className='cards_wrapper'>
        {recipes?.map((recipe, index) => (
          <div className='recipe-card' key={index}>
            <img className='w-100' src={`http://localhost:5000/public/images/${recipe.coverImage}`} alt="" />
            <div className='card-header'>
              <h4>{recipe?.title}</h4>
              <div className='icons'>
                <HiHeart className='heart-icon' />
              </div>
            </div>
            <p><strong>المكونات:</strong> {recipe?.ingredients}</p>
            <p><strong>طريقة التحضير:</strong> {recipe?.instruction}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


export default AllRecipes