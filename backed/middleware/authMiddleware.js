const jwt = require("jsonwebtoken");
exports.authMiddleware =async(req,res,next)=>{
    try {
        const AuthHeader = req.header("Authorization");
        if(!AuthHeader){
            return res.status(401).json({
                message:"No authorization provided"
            });
        }

        const parts = AuthHeader.split(" ");

        if(parts.length!==2 || parts[0]!=="Bearer"){
            return res.status(401).json({
                message:"Invalid Authorization format"});
        }

        const token =parts[1];

        const decoded=await jwt.verify(token,process.env.JWT_SECRET);

        req.user=decoded.id;

        next();        

    } catch (error) {
        return res.status(401).json({
            message:"Invalid or expired token"
        });
    }
};