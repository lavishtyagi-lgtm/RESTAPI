import { NextFunction,Request,Response } from "express";

export function authGuard(req:Request,res:Response,next:NextFunction){
    const token = req.headers['authorization'];
    console.log("Token Received:", token);
    if(token === "RESTAPI"){
        next();
    }else{
        res.status(401).json({
            message:"Unauthorized Access"
        })
    }
}