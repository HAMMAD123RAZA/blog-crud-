export const adminOnly=(req,res,next)=>{
          console.log("Decoded user in middleware:", req.user);

if(req.user.role==="admin"){
    next()
}else{
    res.status(401).json({success:false,message:"Unauthorized"})
}
}
