export const getKeyName =(...args: string[])=>{
    return `bites:${args.join(":")}` ;

}

export const restaurantkeyById =(id: string)=>{
   return getKeyName("restaurants", id);

}

export const reviewKeyById =(id: string)=>{
    return getKeyName("reviews", id);
}

export const reviewDetailsKeyById =(id: string )=>{
    return getKeyName("review_details", id);
}

export const cuisinesKey =()=>{
    return getKeyName("cuisines");

}

export const cuisineKey =(name:string)=>{
    return getKeyName("cuisine", name);
}

export const restaurantCuisinesKeyId =(id:string)=>{
    return getKeyName("restaurant_cuisines", id);
}

export const restaurantsByRatingKey = ()=>{
    return getKeyName("restaurant_by_rating");

}

export const weatherKeyById =(id: string)=>{
    return getKeyName("weather", id);

}

export const restaurantDetailsKeyById =(restaurantId: string)=>{
    return getKeyName("restaurant_details", restaurantId);
}

export const indexKey =()=>{
    return getKeyName("idx", "restaurants");

}

export const bloomKey =()=>{
    return getKeyName("bloom_restaurant");
}