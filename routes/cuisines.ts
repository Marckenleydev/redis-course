import express from "express";
import type { Request } from "express";
import { initializeRedisClient } from "../utils/client.js";
import { cuisineKey, cuisinesKey, restaurantkeyById } from "../utils/keys.js";
import { successResponse } from "../utils/response.js";
const router = express.Router();

router.get("/",async(req, res, next)=>{

    try {
        const client = await initializeRedisClient();
        const cuisines = await client.sMembers(cuisinesKey());
        return successResponse(res, cuisines);
    } catch (error) {
        next(error)
    }
})


router.get("/:cuisine", async(req:Request<{cuisine: string}>, res, next)=>{

    const {cuisine} = req.params;

    try {
        const client = await initializeRedisClient();
        const restaurantIds = await client.sMembers(cuisineKey(cuisine.toLowerCase()));
        const restaurants = await Promise.all(restaurantIds.map(restaurantId=>{
            return client.hGet(restaurantkeyById(restaurantId), "name")
        }))

        return successResponse(res, restaurants);
    } catch (error) {
        next(error)
    }
})

export default router