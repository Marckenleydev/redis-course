import express from "express";
import restaurantRouter from "./routes/restaurants.js"
import cuisineRouter from "./routes/cuisines.js"
import { errorHandler } from "./middlewares/errorHandler.js";

const PORT =process.env.PORT;
const app = express();
app.use(express.json());
app.use("/restaurants", restaurantRouter);
app.use("/cuisines", cuisineRouter)

app.use(errorHandler);
app.listen(PORT, ()=>{
    console.log(`Application is running on Port ${PORT}`)
}).on("error",(error)=>{
    throw new Error(error.message)

})