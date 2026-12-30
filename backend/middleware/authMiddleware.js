const jwt = require("jsonwebtoken");
const User  = require("../models/user");

const protect = async(req,res,next)=>{
    try{
        //extract token

        const token = req.cookies.token;

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Please login first"
            });
        }

        //verify token
        const decoded = jwt.verify(token,process.env.JWT_SECRET,{algorithms:["HS256"]});

        //find authenticated user 
        const user =await User.findById(decoded.userId).select("-passwordHash");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User no longer exists"
            });
        }

        // Attach user to request
        req.user = user;

        // Continue to controller
        next();

    }catch(error){
         if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = protect;