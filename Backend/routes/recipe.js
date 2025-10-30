const express = require('express');
const Recipe = require('../modules/RecipeSchema');
const router = express.Router();
const multer = require('multer');
const verifyToken = require("../middelware/auth");
const path = require('path');

// إعداد التخزين للصور
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images'); // مجلد تخزين الصور
  },
  filename: function (req, file, cb) {
    const filename = Date.now() + '-' + file.fieldname + path.extname(file.originalname);
    cb(null, filename);
  }
});

const upload = multer({ storage: storage });

// جلب كل الوصفات
router.get('/', async (req, res) => {
  try {
    const recipes = await Recipe.find();
    res.status(200).json(recipes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// إنشاء وصفة جديدة
router.post('/', upload.single('coverImage'), verifyToken, async (req, res) => {
  const { title, ingredients, instruction } = req.body;

  if (!title || !ingredients || !instruction) {
    return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
  }

  try {
    const ingredientsArray = Array.isArray(ingredients) ? ingredients : ingredients.split(',').map(i => i.trim());

    const newRecipe = await Recipe.create({
      title,
      ingredients: ingredientsArray,
      instruction,
      coverImage: req.file ? req.file.filename : null,
      createdBY: req.user.id
    });

    res.status(201).json(newRecipe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// جلب وصفة واحدة حسب id
router.get('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const recipe = await Recipe.findById(id);
    if (!recipe) return res.status(404).json({ error: 'الوصفة غير موجودة' });

    res.status(200).json(recipe);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// تعديل وصفة
router.put('/:id', upload.single('coverImage'), async (req, res) => {
  const { id } = req.params;
  const { title, ingredients, instruction } = req.body;

  try {
    const ingredientsArray = ingredients ? ingredients.split(',').map(i => i.trim()) : [];

    const updateData = {
      title,
      ingredients: ingredientsArray,
      instruction
    };

    if (req.file) {
      updateData.coverImage = req.file.filename;
    }

    const updateRecipe = await Recipe.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });

    if (!updateRecipe) return res.status(404).json({ error: 'الوصفة غير موجودة' });

    res.status(200).json(updateRecipe);
  } catch (err) {
    console.error('خطأ في تعديل الوصفة:', err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// حذف وصفة
router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedRecipe = await Recipe.findByIdAndDelete(id);
    if (!deletedRecipe) return res.status(404).json({ error: 'الوصفة غير موجودة' });

    res.status(200).json({ message: 'تم حذف الوصفة بنجاح' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

module.exports = router;
