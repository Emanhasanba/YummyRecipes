const jwt = require("jsonwebtoken");

const verifyToken = async (req, res, next) => {
  let token = req.headers['authorization']; // ✅ جمع headers

  if (!token) {
    return res.status(401).json({ message: "لا يوجد توكن، الوصول مرفوض" });
  }

  // إزالة كلمة "Bearer " للحصول على التوكن فقط
  token = token.split(" ")[1];

  jwt.verify(token, process.env.SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(400).json({ message: "توكن غير صالح" });
    } else {
      console.log(decoded);
      req.user = decoded;
      next();
    }
  });
};

module.exports = verifyToken;
