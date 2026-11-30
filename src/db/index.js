import mongoose from "mongoose";
import {DB_NAME} from "../constant.js"

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing from environment variables");
        }
        
        const connectionInstance=await mongoose.connect(
            process.env.MONGODB_URI,
            {dbName : DB_NAME,}
        );
        if(connectionInstance.ConnectionStates.connected === 1)
        {
            console.log(`Mongo DB connected ${connectionInstance.connection.host}`);
        };
    }catch(error)
    {
       console.error(error);
       process.exit(); 
    }
}
export default connectDB