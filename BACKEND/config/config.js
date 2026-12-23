import mongoose from "mongoose"

export default async function connectDB(){
    if(!process.env.MONGODB_URL){
        throw new Error("MONGO DB connection string not found")   
    }

    const connect = await(mongoose.connect(process.env.MONGODB_URL))
    console.log("mongo db connected successfully")
}
