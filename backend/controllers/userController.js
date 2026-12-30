module.exports.getProfile = (req,res)=>{
    const user = req.user;

    return res.status(200).json({
        success:true,
        user:{
            _id:user._id,
            name:user.name,
            email:user.email,
            bio:user.bio,
            createdAt:user.createdAt
        }
    });
};

module.exports.updateProfile = async(req,res)=>{
    try{
        const {name,bio} = req.body;
        const user = req.user;

        // Check if any field is provided
        if(name===undefined && bio===undefined){
            return res.status(400).json({
                success:false,
                message:"Please provide at least one field"
            });
        }

        // Validate and update name
        if(name != undefined){
            if(typeof name !== "string" || !name.trim()){
                return res.status(400).json({
                    success:false,
                    message:"Invalid name"
                });
            }

            user.name = name.trim();
        }

        // Validate and update bio
        if (bio !== undefined) {
            if (typeof bio !== "string" || bio.trim().length > 200) {
                return res.status(400).json({
                    success: false,
                    message: "Bio must be a string of at most 200 characters"
                });
            }

            user.bio = bio.trim();
        }

         // Save updated user
        const updatedUser = await user.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: {
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                bio: updatedUser.bio
            }
        });


    }catch(error){
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid profile details"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}