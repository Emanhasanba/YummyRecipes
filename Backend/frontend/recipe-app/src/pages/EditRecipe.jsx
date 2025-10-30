import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

function EditRecipe() {
  const [recipe, setRecipe] = useState({
    title: "",
    ingredients: "",
    instruction: "",
    coverImage: null
  });
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getRecipe = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/recipe/${id}`);
        const res = response.data;
        setRecipe({
          title: res.title || "",
          ingredients: Array.isArray(res.ingredients) ? res.ingredients.join(",") : res.ingredients || "",
          instruction: res.instruction || "",
          coverImage: null
        });
      } catch (error) {
        console.error("حدث خطأ أثناء جلب الوصفة:", error);
      }
    };
    getRecipe();
  }, [id]);

  const onHandleChange = (e) => {
    let val;
    if (e.target.name === "ingredients") {
      val = e.target.value;
    } else if (e.target.name === "coverImage") {
      val = e.target.files[0];
    } else {
      val = e.target.value;
    }
    setRecipe(prev => ({ ...prev, [e.target.name]: val }));
  };

  const onHandleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("title", recipe.title);
      formData.append("ingredients", recipe.ingredients);
      formData.append("instruction", recipe.instruction);
      if (recipe.coverImage) {
        formData.append("coverImage", recipe.coverImage);
      }

      await axios.put(`http://localhost:5000/recipe/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      navigate("/");
    } catch (error) {
      console.error("حدث خطأ أثناء تعديل الوصفة:", error);
    }
  };

  return (
    <div>
      <form onSubmit={onHandleSubmit} className="input-form w-50 m-auto">
        <input
          value={recipe.title}
          onChange={onHandleChange}
          name='title'
          className='form-control mt-3'
          type="text"
          placeholder="العنوان"
        />
        <textarea
          value={recipe.ingredients}
          onChange={onHandleChange}
          rows="4"
          name='ingredients'
          className='form-control mt-3'
          placeholder="المكونات"
        />
        <textarea
          value={recipe.instruction}
          onChange={onHandleChange}
          rows="4"
          name='instruction'
          className='form-control mt-3'
          placeholder="الطريقة"
        />
        <label className='mt-4'>أضف صورة</label>
        <input
          onChange={onHandleChange}
          name='coverImage'
          className='form-control mt-3'
          type="file"
        />
        <button type="submit" className='button mt-5 w-100'>
          تعديل وصفة
        </button>
      </form>
    </div>
  );
}

export default EditRecipe;
