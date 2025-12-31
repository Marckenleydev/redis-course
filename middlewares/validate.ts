import type { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod/v3";

export const validate =<T>(schema:ZodSchema<T>)=>(req:Request, res:Response, next: NextFunction)=>{
    const result = schema.safeParse(req.body);
    if(!result.success){
        return res.status(400).json({success:false, errors:result.error.errors})
    }

    next();


}