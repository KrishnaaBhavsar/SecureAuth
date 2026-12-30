const User = require("../models/user");
const jwt = require("jsonwebtoken");
const argon2 = require("argon2");


module.exports.registerUser = async(req,res)=>{
    try{
        const{name,email,password} = req.body || {};

        if(
            typeof name !== "string" || !name.trim() ||
            typeof email !== "string" || !email.trim() ||
            typeof password !== "string" || !password
        ){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Invalid email address"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters long"
            });
        }

        const existingUser = await User.findOne({
            email: normalizedEmail
        });


        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        // 6. Hash password
        const hashedPassword = await argon2.hash(password);

        // 7. Create new user
        const newUser = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            passwordHash: hashedPassword
        });

        // 8. Send success response
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                _id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    }catch(error){
         if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
    }

    return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

module.exports.loginUser = async(req,res)=>{
    try{
        const{email,password} = req.body || {};

        //validate required fields
        if(
            typeof email !== "string" || !email.trim() ||
            typeof password !== "string" || !password
        ){
            return res.status(400).json({
                success:false,
                message:"Email and Password are required"
            });
        }

        // email normalize 
        const normalizedEmail = email.trim().toLowerCase();

        //find registered email
        const user = await User.findOne({
            email:normalizedEmail
        }).select("+passwordHash");

        if(!user){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        //verify password
        const isPasswordValid = await argon2.verify(user.passwordHash,password);

        if(!isPasswordValid){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            })
        }

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
        );

        // Store JWT in HTTP-only cookie
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        });

        // Send success response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email
            }
        });

    }catch(error){
        return res.status(500).json({
            success:false,
            message:"Internal server error"
        });
        console.log(error.message);
    }
}

module.exports.logoutUser = async(req,res)=>{
    res.clearCookie("token",{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite: "lax"
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully"
    })
}