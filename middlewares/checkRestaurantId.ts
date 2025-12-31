import type { Request, Response, NextFunction } from "express";
import { errorResponse } from "../utils/response.js";
import { initializeRedisClient } from "../utils/client.js";
import { restaurantkeyById } from "../utils/keys.js";

export const checkRestaurantExists =async(req:Request, res:Response, next: NextFunction)=>{
    const {restaurantId} = req.params;
    if(!restaurantId){
       return errorResponse(res, 400, "Restaurant ID Not Found");
    }
    const client = await initializeRedisClient();
    const restaurantKey = restaurantkeyById(restaurantId);
    const exists = await client.exists(restaurantKey);

    if(!exists){
        return errorResponse(res, 404, "Restaurant Not Found");
    }
    next()
}