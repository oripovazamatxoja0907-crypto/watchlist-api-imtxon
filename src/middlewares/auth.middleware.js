import jwt from "jsonwebtoken";
export const authMiddleware = (req, res, next) => {
const header = req.headers.authorization;
if (!header || !header.startsWith("Bearer ")) {
return res.status(401).json({ message: "Token yoq" });
}
const token = header.split(" ")[1];
try {
    const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.userId = payload.id;
    next();
} catch (error) {
res.status(401).json({ message: "Token mudati tugagan" });
}
};