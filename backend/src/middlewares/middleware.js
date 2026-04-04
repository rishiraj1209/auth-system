import jwt from 'jsonwebtoken';

export const protect = (req,res,next)=>{
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({msg:"Not authorised"});
    }

    try {
        const decoded = jwt.verify(token,"SECRET_KEY");
        req.user = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({msg:"Invalid token"});
    }
}