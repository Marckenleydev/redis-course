import { type Request, type Response, type NextFunction} from "express";
import { errorResponse } from "../utils/response.js";

export const errorHandler =(error:any, req:Request, res:Response)=>{
    console.log(error);
    errorResponse(res, 500,error)

}