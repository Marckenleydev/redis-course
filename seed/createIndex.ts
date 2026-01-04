import { SCHEMA_FIELD_TYPE } from "redis";
import { initializeRedisClient } from "../utils/client.js"
import { getKeyName, indexKey } from "../utils/keys.js";



 export const createIndex =async()=>{
    const client = await initializeRedisClient();

    try {
        await client.ft.dropIndex(indexKey());

        
    } catch (error) {
        console.log("No existing index to Delete");
        
    }

    await client.ft.create(indexKey(),
    {
        id: {
            type:SCHEMA_FIELD_TYPE.TEXT,
            AS: "id"
        },
        name:{
            type: SCHEMA_FIELD_TYPE.TEXT,
            AS: "name"
        },
        avgStars:{
            type: SCHEMA_FIELD_TYPE.NUMERIC,
            AS: "avgStars",
            SORTABLE: true
        }
    },
    {
        ON: "HASH",
        PREFIX: getKeyName("restaurants")
    }
)
}

await createIndex();

process.exit();