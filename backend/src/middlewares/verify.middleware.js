import jwt from 'jsonwebtoken';

const verify = (req ,res, next)=>{
    try{
        // 1. access token from cookie
        const {token} = req.cookies;
        if(!token){
            return res.status(401).json({
                message : "Token not found"
            })
        }

        // 2. verify token
        const payload = jwt.verify(token, process.env.JWT_SECRET_KEY);
        

        // 3. attach user id
        req.user = payload;


        // 4. next()
        next();
    }
    catch(err){
        return res.status(401).json({
            message : "Invalid Token"
        })
    }
}

export default verify;