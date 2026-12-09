const jwt = require("jsonwebtoken");


const getTokenFrom = req => {
  const authorization = req.get('authorization')
  if (authorization && authorization.startsWith('Bearer ')) {
    return authorization.replace('Bearer ', '')
  }
  return null
}
const authMiddleware = (req, res, next) => {
  const token = getTokenFrom(req);

  if (!token) {
    return res.status(401).json({
      error: "token missing",
    });
  }

  try {
    const decodedToken = jwt.verify(
      token,
      process.env.SECRET
    );

    req.user = decodedToken;

    next();
  } catch (error) {
    console.error("JWT ERROR:", error.name, error.message)
    return res.status(401).json({
      error: "token invalid",
    });
  }
};

module.exports = authMiddleware;