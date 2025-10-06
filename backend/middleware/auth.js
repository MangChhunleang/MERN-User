import User from "../models/user.js";
import jwt from "jsonwebtoken";

export const protect = async (req, res, next) => {
    let token;

    try {
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1];
    
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
            req.user = await User.findById(decoded.id).select("-password");
    
            return next();
            
        }
    } catch (err) {
        console.error("Token verification failed", err.message);
        return res.status(401).json({ message: "Unauthorized" });
    }
    return res.status(401).json({ message: "Unauthorized" });
}

// Authorization: [Bearer, token]
   