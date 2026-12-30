const checkOrigin = (req,res,next)=>{
    //skip read only requests

    console.log("Request Method:", req.method);
    console.log("Request URL:", req.originalUrl);

    if(["GET","HEAD","OPTIONS"].includes(req.method)){
        return next();
    }

    // Get request origin
    const origin = req.get("Origin");

    // Verify trusted origin
    if (!origin || origin === "null" || origin !== process.env.CLIENT_URL) {
        return res.status(403).json({
            success: false,
            message: "Untrusted request origin"
        });
    }

    next();
};

module.exports = checkOrigin;