const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const User = require('../modules/UserSchema');

router.post('/register', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "يرجى إدخال البريد الإلكتروني وكلمة المرور" });

  }

  // التحقق إذا المستخدم موجود مسبقًا
  let user = await User.findOne({ email });
  if (user) {
    return res.status(400).json({ 
      message: "المستخدم موجود بالفعل. يرجى تسجيل الدخول أو استخدام بريد إلكتروني آخر."

    });
  }

  // تشفير الباسورد
  const hashedPassword = await bcrypt.hash(password, 10);

  // إنشاء مستخدم جديد
  const newUser = new User({ email, password: hashedPassword });
  await newUser.save();

  // توليد Token
  let token = jwt.sign(
    { email: newUser.email, id: newUser._id },
    process.env.SECRET_KEY,
    { expiresIn: "1w" }
  );

  // الرد على العميل
  return res.status(201).json({
    message: "تم تسجيل المستخدم بنجاح",

    token,
  user:  newUser
  });
});

router.post('/signin', async (req, res) => {
  const { email, password } = req.body;

  // التحقق من وجود القيم
  if (!email || !password) {
    return res.status(400).json({ message: "يرجى إدخال البريد وكلمة المرور" });

  }

  // البحث عن المستخدم
  let user = await User.findOne({ email });

  // إذا وجد المستخدم وتطابق الباسورد
  if (user && await bcrypt.compare(password, user.password)) {
    // توليد Token
    let token = jwt.sign(
      { email: user.email, id: user._id },
      process.env.SECRET_KEY,
      { expiresIn: "1w" }
    );

    // الرد الناجح
    return res.status(200).json({
      message: "تم تسجيل الدخول بنجاح",
      token,
      user
    });

  } else {
    // الخطأ في الإيميل أو الباسورد
    return res.status(401).json({ message: "البريد الإلكتروني أو كلمة المرور غير صحيحة" });

  }
});

router.get('/:id', async (req, res) => {
const user= await User.findById(req.params.id)
if(!user){
return res.status(401).json({message:"User not find"})
}
return res.status(200).json({user})


})



module.exports = router;
