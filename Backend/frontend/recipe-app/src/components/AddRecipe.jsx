import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddRecipe() {
  const [recipe, setRecipe] = useState({});
  const navigate = useNavigate();

  const onHandelChange = (e) => {
    let val;
    if (e.target.name === "ingredients") {
      val = e.target.value.split(",");
    } else if (e.target.name === "coverImage") {
      val = e.target.files[0];
    } else {
      val = e.target.value;
    }
    setRecipe(prev => ({ ...prev, [e.target.name]: val }));
  };

  const onHandelSubmit = async (e) => {
    e.preventDefault();
    console.log(recipe);

    try {
      const formData = new FormData();
      formData.append("title", recipe.title);
      formData.append("ingredients", recipe.ingredients);
      formData.append("instruction", recipe.instruction);
      if (recipe.coverImage) {
        formData.append("coverImage", recipe.coverImage);
      }

      console.log("جاري إرسال بيانات الوصفة");

      await axios.post("http://localhost:5000/recipe/", formData, {
        headers: { "Content-Type": "multipart/form-data",
       Authorization: `Bearer ${localStorage.getItem("token")}`

         }
      });

      navigate("/"); // الآن سيتم الانتقال بعد النجاح
    } catch (error) {
      console.error("حدث خطأ أثناء إضافة الوصفة:", error);
    }
  };

  return (
    <div>
      <form onSubmit={onHandelSubmit} className="input-form w-50 m-auto">
        <input
          onChange={onHandelChange}
          name='title'
          className='form-control mt-3'
          type="text"
          placeholder="العنوان"
        />
        <textarea
          onChange={onHandelChange}
          rows="4"
          name='ingredients'
          className='form-control mt-3'
          placeholder="المكونات"
        />
        <textarea
          onChange={onHandelChange}
          rows="4"
          name='instruction'
          className='form-control mt-3'
          placeholder="الطريقة"
        />
        <label className='mt-4'>أضف صورة</label>
        <input
          onChange={onHandelChange}
          name='coverImage'
          className='form-control mt-3'
          type="file"
        />
        <button type="submit" className='button mt-5 w-100'>
          إضافة وصفة
        </button>
      </form>
    </div>
  );
}

export default AddRecipe;
