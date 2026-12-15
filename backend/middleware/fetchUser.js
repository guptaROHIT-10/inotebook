const jwt = require('jsonwebtoken');

const fetchUser = (req, res, next) => {
   const token = req.cookies.token;
   if (!token) {
      return res.status(401).send({ error: "Please Enter Correct Token" });
   }
   try {
      const data = jwt.verify(token, process.env.MY_JWT_TOKEN);
      req.user = data.user;
      next();
   } catch (error) {
      return res.status(401).send({ error: "Please Enter Correct Token" });
   }
};

module.exports = fetchUser;