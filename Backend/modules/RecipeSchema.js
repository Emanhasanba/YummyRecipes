const mongoose = require('mongoose');

// تعريف schema
const RecipeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true   // لازم يكون موجود
  },

  ingredients: {
    type: Array,
    required: true   // لازم يكون موجود
  },

  instruction: {
    type: String,
    required: true   // لازم يكون موجود
  },

  coverImage: {
    type: String,
    // required: true   // لازم يكون موجود
  },

  createdAt: {
    type: Date,
    default: Date.now // تاريخ الإنشاء تلقائي
  },
   createdBY: {
    type: mongoose.Schema.Types.ObjectId,
    ref:"User"
    
  }
});

// تصدير الموديل (Model)
module.exports = mongoose.model('Recipe', RecipeSchema);




