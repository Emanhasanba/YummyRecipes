import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { HiHeart } from 'react-icons/hi';
import { HiMiniPencilSquare } from "react-icons/hi2";
import { MdDeleteOutline } from "react-icons/md";


function MyRecipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchMyRecipes = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) return;

      const { data } = await axios.get("http://localhost:5000/recipe");
      const myRecipes = data.filter(recipe => recipe.createdBy === user.id);
      setRecipes(myRecipes);
    };
    fetchMyRecipes();
  }, []);
const onDeleteRecipe = async (id) => {
  const confirmDelete = window.confirm("هل أنت متأكد أنك تريد حذف هذه الوصفة؟");
  if (!confirmDelete) return; // إذا ضغط المستخدم "إلغاء" نتوقف

  try {
    const resp = await axios.delete(`http://localhost:5000/recipe/${id}`);
    console.log(resp);
    // تحديث القائمة بعد الحذف
    setRecipes(prev => prev.filter(r => r._id !== id));
  } catch (err) {
    console.error("خطأ في حذف الوصفة:", err);
  }
};


  return (
    <div className='recipes_container'>
      <h2>كل الوصفات</h2>
      {recipes.length === 0 ? (
        <p>لا يوجد أي وصفة</p>
      ) : (
        <div className='cards_wrapper'>
          {recipes.map((recipe, index) => (
            <div className='recipe-card' key={index}>
              <img
                className='w-100'
                src={`http://localhost:5000/public/images/${recipe.coverImage}`}
                alt={recipe.title}
              />
              <div className='card-header'>
                <h4>{recipe?.title}</h4>
       <div className='icons'>
  <HiHeart className='heart-icon' />
  <a href={`/EditRecipe/${recipe._id}`}> 
    <HiMiniPencilSquare className='action-icon' />
  </a>
  <MdDeleteOutline onClick={()=>onDeleteRecipe(recipe._id)}  className='action-icon' />
</div>

              </div>
              <p><strong>المكونات:</strong> {Array.isArray(recipe?.ingredients) ? recipe.ingredients.join(", ") : recipe?.ingredients}</p>
              <p><strong>طريقة التحضير:</strong> {recipe?.instruction}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRecipes;
